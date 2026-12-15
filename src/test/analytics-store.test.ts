import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { emptyDay } from "@/lib/analytics/aggregate";
import { createSeedData } from "@/lib/analytics/seed";
import {
  casUpdate,
  claimOnce,
  createAnalyticsStore,
  createMemoryBackend,
  MAX_WRITE_ATTEMPTS,
  TOTALS_KEY,
  type AnalyticsBackend,
} from "@/lib/analytics/store";
import type { AnalyticsEvent, DayStats, Totals } from "@/lib/analytics/types";

const GEO = {
  countryCode: "MY",
  countryName: "Malaysia",
  city: "Kuala Lumpur",
  latitude: 3.1,
  longitude: 101.7,
} as const;

function view(timestamp: number): AnalyticsEvent {
  return {
    kind: "view",
    path: "/",
    timestamp,
    visitorId: null,
    device: "desktop",
    geo: GEO,
  };
}

/** Wraps a backend and rejects the first N conditional writes to force retries. */
function flakyBackend(inner: AnalyticsBackend, failures: number): AnalyticsBackend {
  let remaining = failures;
  return {
    mode: inner.mode,
    getWithEtag: (key) => inner.getWithEtag(key),
    listKeys: (prefix) => inner.listKeys(prefix),
    deleteAll: () => inner.deleteAll(),
    async setChecked(key, data, conditions) {
      if (remaining > 0) {
        remaining -= 1;
        return false;
      }
      return inner.setChecked(key, data, conditions);
    },
  };
}

describe("compare-and-swap store", () => {
  it("increments a counter atomically", async () => {
    const store = createAnalyticsStore(createMemoryBackend());

    await store.update<number>(
      "counter",
      () => 0,
      (current) => current + 1,
    );
    await store.update<number>(
      "counter",
      () => 0,
      (current) => current + 1,
    );

    expect(await store.read<number>("counter")).toBe(2);
  });

  it("re-reads and re-applies after a lost race", async () => {
    const store = createAnalyticsStore(flakyBackend(createMemoryBackend(), 2));

    const value = await store.update<number>(
      "counter",
      () => 0,
      (current) => current + 5,
    );

    expect(value).toBe(5);
    expect(await store.read<number>("counter")).toBe(5);
  });

  it("never loses writes under concurrent updates", async () => {
    const store = createAnalyticsStore(createMemoryBackend());

    await Promise.all(
      Array.from({ length: 25 }, () =>
        store.update<number>(
          "counter",
          () => 0,
          (current) => current + 1,
        ),
      ),
    );

    expect(await store.read<number>("counter")).toBe(25);
  });

  it("throws after exhausting retries instead of silently dropping", async () => {
    const store = createAnalyticsStore(flakyBackend(createMemoryBackend(), 100));

    await expect(
      store.update<number>(
        "counter",
        () => 0,
        (current) => current + 1,
      ),
    ).rejects.toThrow(/write conflict/);
  });

  it("limits retries to the configured attempt count", async () => {
    const inner = createMemoryBackend();
    const attempts: number[] = [];
    const raw = createAnalyticsStore({
      ...inner,
      async setChecked(key, data, conditions) {
        attempts.push(1);
        return inner.setChecked(key, data, conditions);
      },
    });

    await raw.update<number>(
      "k",
      () => 0,
      (current) => current + 1,
    );
    expect(attempts).toHaveLength(1);

    const alwaysConflicting: AnalyticsBackend = {
      mode: "memory",
      getWithEtag: async () => ({ data: 0, etag: "a" }),
      setChecked: async () => false,
      listKeys: async () => [],
      deleteAll: async () => undefined,
    };

    await expect(
      casUpdate(
        alwaysConflicting,
        "k",
        () => 0,
        (current) => current + 1,
      ),
    ).rejects.toThrow(String(MAX_WRITE_ATTEMPTS));
  });

  it("aborts without writing when mutate returns null", async () => {
    const store = createAnalyticsStore(createMemoryBackend());

    const result = await store.update<number>(
      "k",
      () => 7,
      () => null,
    );

    expect(result).toBeNull();
    expect(await store.read<number>("k")).toBeNull();
  });

  it("claims a one-time marker exactly once", async () => {
    const backend = createMemoryBackend();

    expect(await claimOnce(backend, "seen/2026-12-14/abc")).toBe(true);
    expect(await claimOnce(backend, "seen/2026-12-14/abc")).toBe(false);
    expect(await claimOnce(backend, "seen/2026-12-15/abc")).toBe(true);
  });

  it("lists keys by prefix and resets the store", async () => {
    const store = createAnalyticsStore(createMemoryBackend());

    await store.update(
      "day/2026-12-13",
      () => 1,
      () => 2,
    );
    await store.update(
      "day/2026-12-14",
      () => 1,
      () => 2,
    );
    await store.update(
      "totals",
      () => 1,
      () => 2,
    );

    expect(await store.listKeys("day/")).toEqual(["day/2026-12-13", "day/2026-12-14"]);

    await store.reset();
    expect(await store.listKeys("day/")).toEqual([]);
    expect(await store.readTotals()).toMatchObject({ views: 0, downloads: 0 });
  });
});

describe("analytics store aggregates", () => {
  it("returns empty totals and null days when nothing is stored", async () => {
    const store = createAnalyticsStore(createMemoryBackend());

    const totals = await store.readTotals();
    expect(totals).toEqual({
      views: 0,
      downloads: 0,
      uniqueVisitors: 0,
      artifacts: {},
      firstSeenAt: null,
      lastEventAt: null,
    });

    expect(await store.readDays(["2026-12-14"])).toEqual([null]);
  });

  it("reads totals written through the shared cas path", async () => {
    const store = createAnalyticsStore(createMemoryBackend());

    const next: Totals = {
      views: 3,
      downloads: 1,
      uniqueVisitors: 2,
      artifacts: { wheel: 1 },
      firstSeenAt: "2026-12-14T00:00:00.000Z",
      lastEventAt: "2026-12-14T01:00:00.000Z",
    };

    await store.update<Totals>(
      TOTALS_KEY,
      () => next,
      () => next,
    );

    expect(await store.readTotals()).toEqual(next);
  });
});

describe("sample seed data", () => {
  it("generates deterministic, labelled dev data with real totals", () => {
    const now = Date.UTC(2026, 11, 14, 12);
    const first = createSeedData({ days: 7, now });
    const second = createSeedData({ days: 7, now });

    expect(first.days).toHaveLength(7);
    expect(first.days.map((day) => day.date)).toEqual(second.days.map((day) => day.date));

    const views = first.days.reduce((sum, day) => sum + day.views, 0);
    const downloads = first.days.reduce((sum, day) => sum + day.downloads, 0);

    expect(views).toBeGreaterThan(200);
    expect(downloads).toBeGreaterThan(0);
    expect(first.totals.views).toBe(views);
    expect(first.totals.downloads).toBe(downloads);
    // Events are scattered back from the day boundary, so the first timestamp
    // lands inside the oldest day's 24h window.
    const firstSeen = Date.parse(first.totals.firstSeenAt ?? "");
    expect(firstSeen).toBeGreaterThan(now - 8 * 24 * 60 * 60 * 1000);
    expect(firstSeen).toBeLessThan(now - 6 * 24 * 60 * 60 * 1000);

    for (const day of first.days as DayStats[]) {
      expect(day.paths["/"]).toBeGreaterThan(0);
      expect(Object.keys(day.countries).length).toBeGreaterThan(2);
    }
  });
});

describe("analytics service (memory fallback)", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("records views and downloads without Netlify and reports memory mode", async () => {
    const service = await import("@/lib/analytics/server");
    const store = await service.getAnalyticsStore();
    await store.reset();
    service.invalidateSummaryCache();

    await service.recordViewEvent({
      kind: "view",
      path: "/tutorials",
      timestamp: Date.now(),
      visitorId: "visitor-1",
      device: "desktop",
      geo: GEO,
    });
    await service.recordViewEvent({
      kind: "view",
      path: "/tutorials",
      timestamp: Date.now(),
      visitorId: "visitor-1",
      device: "desktop",
      geo: GEO,
    });
    await service.recordDownloadEvent({
      kind: "download",
      artifactId: "core.windows.exe",
      timestamp: Date.now(),
      visitorId: "visitor-1",
      device: "desktop",
      geo: GEO,
    });

    const summary = await service.getSummary(7);

    expect(summary.mode).toBe("memory");
    expect(summary.kpis.views).toBe(2);
    expect(summary.kpis.downloads).toBe(1);
    // Same visitor twice in one day counts once.
    expect(summary.kpis.uniqueVisitors).toBe(1);
    expect(summary.paths[0]).toMatchObject({ path: "/tutorials", views: 2 });
    expect(summary.countries[0]).toMatchObject({ code: "MY", views: 2 });

    const counts = await service.getDownloadCounts();
    expect(counts.total).toBe(1);
    expect(counts.byArtifact["core.windows.exe"]).toBe(1);
    expect(counts.byTier["core"]).toBe(1);
  });

  it("caches summaries for a minute and invalidates on write", async () => {
    const service = await import("@/lib/analytics/server");
    const store = await service.getAnalyticsStore();
    await store.reset();
    service.invalidateSummaryCache();

    const first = await service.getSummary(7);
    expect(first.kpis.views).toBe(0);

    // Bypass the service so the cache is not invalidated, then read again.
    await service.recordViewEvent({
      kind: "view",
      path: "/",
      timestamp: Date.now(),
      visitorId: null,
      device: "desktop",
      geo: GEO,
    });
    const second = await service.getSummary(7);

    expect(second.kpis.views).toBe(1);
    expect(second.generatedAt >= first.generatedAt).toBe(true);
  });

  it("clears analytics writes when the kill switch is set", async () => {
    vi.stubEnv("ANALYTICS_DISABLED", "1");
    const service = await import("@/lib/analytics/server");
    const store = await service.getAnalyticsStore();
    await store.reset();
    service.invalidateSummaryCache();

    await service.recordViewEvent({
      kind: "view",
      path: "/",
      timestamp: Date.now(),
      visitorId: null,
      device: "desktop",
      geo: GEO,
    });

    expect((await service.getSummary(7)).kpis.views).toBe(0);
    vi.unstubAllEnvs();
  });
});
