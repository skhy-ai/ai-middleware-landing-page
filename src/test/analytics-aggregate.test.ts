import { describe, expect, it } from "vitest";

import {
  applyDownload,
  applyEvent,
  applyEventToTotals,
  applyView,
  emptyDay,
  emptyTotals,
  MAX_RECENT_EVENTS,
  MAX_TRACKED_PATHS,
  summarize,
  toDayKey,
} from "@/lib/analytics/aggregate";
import {
  detectDevice,
  hashVisitor,
  isBot,
  isOptedOut,
  normalizePath,
} from "@/lib/analytics/privacy";
import type { DayStats, DownloadEvent, Totals, ViewEvent } from "@/lib/analytics/types";

const GEO_MY = {
  countryCode: "MY",
  countryName: "Malaysia",
  city: "Kuala Lumpur",
  latitude: 3.1,
  longitude: 101.7,
} as const;

const GEO_US = {
  countryCode: "US",
  countryName: "United States",
  city: "Ashburn",
  latitude: 39.0,
  longitude: -77.5,
} as const;

const NO_GEO = {
  countryCode: null,
  countryName: null,
  city: null,
  latitude: null,
  longitude: null,
} as const;

function viewEvent(overrides: Partial<ViewEvent> = {}): ViewEvent {
  return {
    kind: "view",
    path: "/",
    timestamp: Date.UTC(2026, 11, 13, 10),
    visitorId: "visitor-a",
    device: "desktop",
    geo: GEO_MY,
    ...overrides,
  };
}

function downloadEvent(overrides: Partial<DownloadEvent> = {}): DownloadEvent {
  return {
    kind: "download",
    artifactId: "core.windows.exe",
    timestamp: Date.UTC(2026, 11, 13, 11),
    visitorId: "visitor-a",
    device: "desktop",
    geo: GEO_MY,
    ...overrides,
  };
}

describe("day aggregation", () => {
  it("increments only the counters that belong to the event kind", () => {
    const day = applyView(emptyDay("2026-12-13"), viewEvent(), { uniqueVisitor: true });

    expect(day.views).toBe(1);
    expect(day.downloads).toBe(0);
    expect(day.uniqueVisitors).toBe(1);
    expect(day.paths["/"]).toBe(1);
    expect(day.countries["MY"]?.views).toBe(1);
    expect(day.recent).toHaveLength(1);

    const withDownload = applyDownload(day, downloadEvent());
    expect(withDownload.downloads).toBe(1);
    expect(withDownload.artifacts["core.windows.exe"]).toBe(1);
    expect(withDownload.countries["MY"]?.downloads).toBe(1);
    expect(withDownload.paths["/"]).toBe(1);
    expect(withDownload.recent[0]?.k).toBe("download");
  });

  it("does not mutate the input day and keeps the newest recent events", () => {
    const original = emptyDay("2026-12-13");
    let day = applyView(original, viewEvent());

    expect(original.views).toBe(0);

    for (let index = 0; index < MAX_RECENT_EVENTS + 5; index += 1) {
      day = applyView(day, viewEvent({ timestamp: 1000 + index, path: `/p/${index}` }));
    }

    expect(day.recent).toHaveLength(MAX_RECENT_EVENTS);
    expect(day.recent[0]?.p).toBe(`/p/${MAX_RECENT_EVENTS + 4}`);
  });

  it("caps distinct paths and funnels overflow into an other bucket", () => {
    let day = emptyDay("2026-12-13");
    for (let index = 0; index < MAX_TRACKED_PATHS + 10; index += 1) {
      day = applyView(day, viewEvent({ path: `/page-${index}` }));
    }

    expect(Object.keys(day.paths)).toHaveLength(MAX_TRACKED_PATHS + 1);
    expect(day.paths["__other__"]).toBe(10);
  });

  it("keeps the first known coordinates for a country and ignores missing geo", () => {
    let day = applyView(emptyDay("2026-12-13"), viewEvent());
    day = applyView(day, viewEvent({ geo: { ...GEO_MY, latitude: 9, longitude: 9 } }), {
      uniqueVisitor: true,
    });
    day = applyView(day, viewEvent({ geo: NO_GEO }));

    expect(day.countries["MY"]?.latitude).toBe(3.1);
    expect(day.countries["MY"]?.views).toBe(2);
    expect(day.views).toBe(3);
    expect(day.uniqueVisitors).toBe(1);
  });

  it("tracks all-time totals and timestamps", () => {
    const totals = applyEventToTotals(emptyTotals(), viewEvent({ timestamp: 5000 }));
    const afterDownload = applyEventToTotals(totals, downloadEvent({ timestamp: 9000 }));

    expect(afterDownload.views).toBe(1);
    expect(afterDownload.downloads).toBe(1);
    expect(afterDownload.artifacts["core.windows.exe"]).toBe(1);
    expect(afterDownload.firstSeenAt).toBe(new Date(5000).toISOString());
    expect(afterDownload.lastEventAt).toBe(new Date(9000).toISOString());
  });
});

describe("summarize", () => {
  const now = Date.UTC(2026, 11, 14, 12);

  const dateA = "2026-12-13";
  const dateB = "2026-12-14";

  let dayA = emptyDay(dateA);
  dayA = applyView(dayA, viewEvent({ geo: GEO_MY }), { uniqueVisitor: true });
  dayA = applyView(dayA, viewEvent({ geo: GEO_MY }), { uniqueVisitor: true });
  dayA = applyView(dayA, viewEvent({ geo: GEO_US }));
  dayA = applyView(dayA, viewEvent({ geo: NO_GEO }));
  for (let index = 0; index < 6; index += 1) {
    dayA = applyView(dayA, viewEvent({ geo: GEO_MY }));
  }
  dayA = applyDownload(dayA, downloadEvent({ geo: GEO_MY }));
  dayA = applyDownload(dayA, downloadEvent({ geo: GEO_US, artifactId: "wheel" }));
  dayA = applyView(dayA, viewEvent({ path: "/tutorials", geo: GEO_MY }));
  dayA = applyView(dayA, viewEvent({ path: "/tutorials", geo: GEO_MY }));

  let dayB = emptyDay(dateB);
  dayB = applyView(dayB, viewEvent({ geo: GEO_MY, timestamp: now - 1000 }), {
    uniqueVisitor: true,
  });
  dayB = applyView(dayB, viewEvent({ geo: GEO_MY, timestamp: now - 2000 }));
  dayB = applyView(dayB, viewEvent({ geo: GEO_MY, timestamp: now - 3000 }));
  dayB = applyView(dayB, viewEvent({ geo: GEO_MY, timestamp: now - 4000 }));
  dayB = applyDownload(dayB, downloadEvent({ geo: GEO_MY, timestamp: now - 5000 }));

  const stale = applyView(emptyDay("2026-12-01"), viewEvent({ path: "/stale" }));

  const totals: Totals = {
    views: 100,
    downloads: 20,
    uniqueVisitors: 50,
    artifacts: { "core.windows.exe": 12, "tier4-apple-mlx.macos.pkg": 3 },
    firstSeenAt: "2026-12-01T00:00:00.000Z",
    lastEventAt: "2026-12-14T11:00:00.000Z",
  };

  const summary = summarize([dayA, dayB, stale], totals, {
    mode: "memory",
    seeded: false,
    rangeDays: 3,
    now,
  });

  it("zero-fills an ascending series and excludes out-of-range days", () => {
    expect(summary.series.map((point) => point.date)).toEqual([
      "2026-12-12",
      "2026-12-13",
      "2026-12-14",
    ]);
    expect(summary.series[0]?.views).toBe(0);
    expect(summary.rangeDays).toBe(3);
    expect(summary.kpis.views).toBe(dayA.views + dayB.views);
    expect(summary.kpis.downloads).toBe(3);
  });

  it("sorts countries, computes shares and reports unmapped views", () => {
    expect(summary.countries.map((country) => country.code)).toEqual(["MY", "US"]);
    expect(summary.countries[0]?.views).toBe(
      dayA.countries["MY"]!.views + dayB.countries["MY"]!.views,
    );
    expect(summary.countries[0]?.share).toBeCloseTo(
      summary.countries[0]!.views / summary.kpis.views,
      3,
    );
    expect(summary.unmappedViews).toBe(1);
    expect(summary.kpis.countries).toBe(2);
  });

  it("ranks paths and slices the long tail", () => {
    expect(summary.paths[0]).toMatchObject({ path: "/", views: 14 });
    expect(summary.paths[1]).toMatchObject({ path: "/tutorials", views: 2 });
    expect(summary.paths.every((point) => point.views > 0)).toBe(true);
    expect(summary.paths.length).toBeLessThanOrEqual(12);
  });

  it("reports all-time artifact counts with tier roll-ups", () => {
    const core = summary.artifacts.find((artifact) => artifact.id === "core.windows.exe");
    expect(core?.count).toBe(12);

    const coreTier = summary.tiers.find((tier) => tier.tierId === "core");
    expect(coreTier?.total).toBe(12);
    expect(coreTier?.artifacts[0]?.id).toBe("core.windows.exe");

    const wheel = summary.tiers.find((tier) => tier.tierId === "wheel");
    expect(wheel?.total).toBe(0);
    expect(summary.tiers).toHaveLength(7);
    expect(summary.allTime).toMatchObject({
      views: 100,
      downloads: 20,
      uniqueVisitors: 50,
      since: "2026-12-01T00:00:00.000Z",
    });
    expect(summary.mode).toBe("memory");
    expect(summary.seeded).toBe(false);
  });

  it("merges recent activity newest-first and drops the out-of-range day", () => {
    expect(summary.recent[0]?.t).toBe(now - 1000);
    expect(summary.recent.some((entry) => entry.p === "/stale")).toBe(false);
    const timestamps = summary.recent.map((entry) => entry.t);
    expect([...timestamps].sort((a, b) => b - a)).toEqual(timestamps);
  });
});

describe("privacy helpers", () => {
  it("detects bots, prefetches and missing user agents", () => {
    expect(isBot("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0")).toBe(false);
    expect(isBot("Googlebot/2.1 (+http://www.google.com/bot.html)")).toBe(true);
    expect(isBot(null)).toBe(true);
    expect(isBot("Mozilla/5.0 Chrome/131.0", "prefetch")).toBe(true);
    expect(isBot("Mozilla/5.0 Chrome/131.0", "same-origin")).toBe(false);
  });

  it("normalizes only safe same-origin paths", () => {
    expect(normalizePath("/tutorials?tab=2#top")).toBe("/tutorials");
    expect(normalizePath("/a//b")).toBe("/a/b");
    expect(normalizePath("/")).toBe("/");
    expect(normalizePath("https://evil.example/x")).toBeNull();
    expect(normalizePath("//evil.example/x")).toBeNull();
    expect(normalizePath("/a\\b")).toBeNull();
    expect(normalizePath(`/${"a".repeat(250)}`)).toBeNull();
    expect(normalizePath("/a\u0000b")).toBeNull();
    expect(normalizePath(42)).toBeNull();
    expect(normalizePath("")).toBeNull();
  });

  it("classifies devices without storing the user agent", () => {
    expect(detectDevice("Mozilla/5.0 (Windows NT 10.0; Win64; x64)")).toBe("desktop");
    expect(detectDevice("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile")).toBe(
      "mobile",
    );
    expect(detectDevice("Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)")).toBe("tablet");
    expect(detectDevice(null)).toBe("unknown");
  });

  it("hashes visitors per day and never returns the input", () => {
    const input = {
      ip: "203.0.113.9",
      userAgent: "Mozilla/5.0 Chrome/131.0",
      salt: "test-salt",
    };

    expect(hashVisitor({ ...input, dateKey: "2026-12-13" })).resolves.toHaveLength(32);
  });

  it("rotates the visitor hash across days and stays deterministic within a day", async () => {
    const base = {
      ip: "203.0.113.9",
      userAgent: "Mozilla/5.0 Chrome/131.0",
      salt: "test-salt",
    };

    const first = await hashVisitor({ ...base, dateKey: "2026-12-13" });
    const again = await hashVisitor({ ...base, dateKey: "2026-12-13" });
    const nextDay = await hashVisitor({ ...base, dateKey: "2026-12-14" });

    expect(first).toBe(again);
    expect(nextDay).not.toBe(first);
    expect(first).not.toContain("203.0.113.9");
  });

  it("honours DNT and Global Privacy Control headers", () => {
    expect(isOptedOut(new Headers({ dnt: "1" }))).toBe(true);
    expect(isOptedOut(new Headers({ "sec-gpc": "1" }))).toBe(true);
    expect(isOptedOut(new Headers())).toBe(false);
  });

  it("keeps UTC day keys stable around midnight", () => {
    expect(toDayKey(Date.UTC(2026, 11, 14, 23, 59, 59))).toBe("2026-12-14");
    expect(toDayKey(Date.UTC(2026, 11, 15, 0, 0, 1))).toBe("2026-12-15");
  });
});
