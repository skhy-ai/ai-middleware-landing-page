import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getDownloadArtifact } from "@/data/download-artifacts";
import { geoFromHeader, normalizeGeo, resolveClientIp } from "@/lib/analytics/request";

const CHROME =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

function encodeGeo(payload: Record<string, unknown>): string {
  return Buffer.from(JSON.stringify(payload)).toString("base64");
}

const GEO_HEADER = encodeGeo({
  city: "Kuala Lumpur",
  country: { code: "MY", name: "Malaysia" },
  latitude: 3.139,
  longitude: 101.6869,
});

async function loadModules(options: { reset?: boolean } = {}) {
  vi.resetModules();
  const service = await import("@/lib/analytics/server");
  const handlers = await import("@/lib/analytics/handlers");
  const store = await service.getAnalyticsStore();
  if (options.reset !== false) await store.reset();
  service.invalidateSummaryCache();
  handlers.clearHandlerCaches();
  return { service, handlers, store };
}

function visitRequest(
  options: {
    body?: unknown;
    headers?: Record<string, string>;
    method?: string;
    url?: string;
  } = {},
): Request {
  const method = options.method ?? "POST";
  const withBody = method !== "GET" && method !== "HEAD";

  return new Request(options.url ?? "http://localhost/api/analytics/visit", {
    method,
    headers: {
      "content-type": "application/json",
      origin: "http://localhost",
      "user-agent": CHROME,
      "x-nf-geo": GEO_HEADER,
      ...options.headers,
    },
    body: withBody
      ? JSON.stringify(options.body === undefined ? { path: "/" } : options.body)
      : null,
  });
}

beforeEach(() => {
  vi.spyOn(console, "warn").mockImplementation(() => undefined);
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

describe("request helpers", () => {
  it("decodes the base64 Netlify geo header", () => {
    const geo = geoFromHeader(GEO_HEADER);

    expect(geo).toEqual({
      countryCode: "MY",
      countryName: "Malaysia",
      city: "Kuala Lumpur",
      latitude: 3.139,
      longitude: 101.6869,
    });
  });

  it("ignores malformed geo headers instead of throwing", () => {
    expect(geoFromHeader("not-base64!!")).toBeNull();
    expect(geoFromHeader(Buffer.from("{}").toString("base64"))).toBeNull();
    expect(geoFromHeader(null)).toBeNull();
  });

  it("drops half-populated coordinates and out-of-range values", () => {
    expect(normalizeGeo({ country: { code: "US" }, latitude: 39 })).toEqual({
      countryCode: "US",
      countryName: null,
      city: null,
      latitude: null,
      longitude: null,
    });

    expect(normalizeGeo({ latitude: 999, longitude: 999 })).toBeNull();
    expect(normalizeGeo({ country: { code: "USA" } })).toBeNull();
    expect(normalizeGeo("nope")).toBeNull();
  });

  it("prefers Netlify headers for the client IP", () => {
    const request = new Request("http://localhost/", {
      headers: {
        "x-nf-client-connection-ip": "203.0.113.9",
        "x-forwarded-for": "198.51.100.7, 10.0.0.1",
      },
    });

    expect(resolveClientIp(request)).toBe("203.0.113.9");
    expect(resolveClientIp(request, { ip: "192.0.2.1" })).toBe("192.0.2.1");
  });
});

describe("POST /api/analytics/visit", () => {
  it("records a view and returns 204", async () => {
    const { service, handlers } = await loadModules();

    const response = await handlers.handleVisitRequest(
      visitRequest({ body: { path: "/tutorials" } }),
    );

    expect(response.status).toBe(204);
    expect(response.headers.get("cache-control")).toContain("no-store");

    const summary = await service.getSummary(7);
    expect(summary.kpis.views).toBe(1);
    expect(summary.paths[0]).toMatchObject({ path: "/tutorials", views: 1 });
    expect(summary.countries[0]).toMatchObject({ code: "MY", latitude: 3.139 });
  });

  it("counts a repeat visitor once per day", async () => {
    const { service, handlers } = await loadModules();

    await handlers.handleVisitRequest(visitRequest());
    await handlers.handleVisitRequest(visitRequest());

    const summary = await service.getSummary(7);
    expect(summary.kpis.views).toBe(2);
    expect(summary.kpis.uniqueVisitors).toBe(1);
  });

  it("rejects cross-origin beacons and bad payloads", async () => {
    const { handlers } = await loadModules();

    const crossOrigin = await handlers.handleVisitRequest(
      visitRequest({ headers: { origin: "https://evil.example", "sec-fetch-site": "cross-site" } }),
    );
    expect(crossOrigin.status).toBe(403);

    const absolutePath = await handlers.handleVisitRequest(
      visitRequest({ body: { path: "https://evil.example/x" } }),
    );
    expect(absolutePath.status).toBe(400);

    const wrongMethod = await handlers.handleVisitRequest(visitRequest({ method: "GET" }));
    expect(wrongMethod.status).toBe(405);

    const oversized = await handlers.handleVisitRequest(
      visitRequest({ body: { path: `/${"a".repeat(2000)}` } }),
    );
    expect(oversized.status).toBe(413);
  });

  it("silently ignores bots and privacy opt-outs", async () => {
    const { service, handlers } = await loadModules();

    const bot = await handlers.handleVisitRequest(
      visitRequest({
        headers: { "user-agent": "Googlebot/2.1 (+http://www.google.com/bot.html)" },
      }),
    );
    expect(bot.status).toBe(204);

    const dnt = await handlers.handleVisitRequest(visitRequest({ headers: { dnt: "1" } }));
    expect(dnt.status).toBe(204);

    const gpc = await handlers.handleVisitRequest(visitRequest({ headers: { "sec-gpc": "1" } }));
    expect(gpc.status).toBe(204);

    const prefetch = await handlers.handleVisitRequest(
      visitRequest({ headers: { "sec-purpose": "prefetch" } }),
    );
    expect(prefetch.status).toBe(204);

    expect((await service.getSummary(7)).kpis.views).toBe(0);
  });

  it("stops recording when the kill switch is set", async () => {
    vi.stubEnv("ANALYTICS_DISABLED", "1");
    const { service, handlers } = await loadModules();

    const response = await handlers.handleVisitRequest(visitRequest());
    expect(response.status).toBe(204);
    expect((await service.getSummary(7)).kpis.views).toBe(0);
  });
});

describe("GET /api/download/:artifactId", () => {
  const artifact = getDownloadArtifact("core.windows.exe")!;

  it("redirects to the catalog URL and counts the download", async () => {
    const { service, handlers } = await loadModules();

    const response = await handlers.handleDownloadRedirect(
      new Request(`http://localhost/api/download/${artifact.id}`, {
        headers: { "user-agent": CHROME, "x-nf-geo": GEO_HEADER },
      }),
      artifact.id,
    );

    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toBe(artifact.url);
    expect(response.headers.get("x-analytics-artifact")).toBe(artifact.id);

    const counts = await service.getDownloadCounts();
    expect(counts.total).toBe(1);
    expect(counts.byArtifact[artifact.id]).toBe(1);
    expect(counts.byTier["core"]).toBe(1);
  });

  it("answers HEAD with the same redirect but does not count it", async () => {
    const { service, handlers } = await loadModules();

    const response = await handlers.handleDownloadRedirect(
      new Request(`http://localhost/api/download/${artifact.id}`, {
        method: "HEAD",
        headers: { "user-agent": CHROME },
      }),
      artifact.id,
    );

    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toBe(artifact.url);
    expect((await service.getDownloadCounts()).total).toBe(0);
  });

  it("never redirects to unknown, unavailable or external IDs", async () => {
    const { handlers } = await loadModules();

    for (const id of ["https://evil.example/payload.exe", "core.nope.exe", "../secrets"]) {
      const response = await handlers.handleDownloadRedirect(
        new Request(`http://localhost/api/download/${encodeURIComponent(id)}`),
        id,
      );
      expect(response.status).toBe(404);
      expect(response.headers.get("location")).toBeNull();
    }

    // A real artifact whose build is still publishing must stay uncounted.
    const pending = await handlers.handleDownloadRedirect(
      new Request("http://localhost/api/download/tier1-edge-gpu.linux.deb", {
        headers: { "user-agent": CHROME },
      }),
      "tier1-edge-gpu.linux.deb",
    );
    expect(pending.status).toBe(404);
  });

  it("does not count bot downloads", async () => {
    const { service, handlers } = await loadModules();

    const response = await handlers.handleDownloadRedirect(
      new Request(`http://localhost/api/download/${artifact.id}`, {
        headers: { "user-agent": "curl/8.7.1" },
      }),
      artifact.id,
    );

    expect(response.status).toBe(302);
    expect((await service.getDownloadCounts()).total).toBe(0);
  });
});

describe("analytics JSON endpoints", () => {
  it("serves download counts with CDN caching", async () => {
    const { service, handlers } = await loadModules();

    await service.recordDownloadEvent({
      kind: "download",
      artifactId: "wheel",
      timestamp: Date.now(),
      visitorId: null,
      device: "desktop",
      geo: { countryCode: null, countryName: null, city: null, latitude: null, longitude: null },
    });

    const response = await handlers.handleDownloadsRequest();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toContain("stale-while-revalidate");
    expect(body.total).toBe(1);
    expect(body.byArtifact.wheel).toBe(1);
    expect(body.byTier.wheel).toBe(1);
    expect(body.mode).toBe("memory");

    // Second call is served from the per-isolate response cache.
    const cached = await handlers.handleDownloadsRequest();
    expect(await cached.json()).toEqual(body);
  });

  it("drops cached reads as soon as a new event is recorded in this isolate", async () => {
    const { handlers } = await loadModules();

    const first = await handlers.handleDownloadsRequest();
    expect((await first.json()).total).toBe(0);

    await handlers.handleDownloadRedirect(
      new Request("http://localhost/api/download/wheel", { headers: { "user-agent": CHROME } }),
      "wheel",
    );

    const second = await handlers.handleDownloadsRequest();
    expect((await second.json()).total).toBe(1);
  });

  it("clamps the summary range to 7, 30 or 90 days", async () => {
    const { handlers } = await loadModules();

    const cases: [string, number][] = [
      ["?days=7", 7],
      ["?days=45", 30],
      ["?days=abc", 30],
      ["", 30],
      ["?days=90", 90],
    ];

    for (const [query, expected] of cases) {
      const response = await handlers.handleSummaryRequest(
        new Request(`http://localhost/api/analytics/summary${query}`),
      );
      expect(response.status).toBe(200);
      const body = await response.json();
      expect(body.rangeDays).toBe(expected);
      expect(body.series).toHaveLength(expected);
      expect(body.artifacts.length).toBe(40);
    }
  });

  it("marks memory-mode payloads as sample data and never leaks PII", async () => {
    vi.stubEnv("NODE_ENV", "development");
    // Keep the dev seed in place: this test is about the labelled sample state.
    const { handlers } = await loadModules({ reset: false });

    const response = await handlers.handleSummaryRequest(
      new Request("http://localhost/api/analytics/summary?days=7"),
    );
    const body = await response.json();

    expect(body.mode).toBe("memory");
    expect(body.seeded).toBe(true);
    expect(body.kpis.views).toBeGreaterThan(0);

    const serialized = JSON.stringify(body);
    expect(serialized).not.toMatch(/203\.0\.113\./);
    expect(serialized).not.toMatch(/"userAgent"/);
    expect(serialized).not.toMatch(/visitorId/);
  });
});
