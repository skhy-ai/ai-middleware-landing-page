import { getDownloadArtifact } from "@/data/download-artifacts";

import { toDayKey } from "./aggregate";
import { hashVisitor, isBot, isOptedOut, normalizePath } from "./privacy";
import { resolveRequestContext } from "./request";
import {
  getDownloadCounts,
  getSummary,
  isAnalyticsDisabled,
  recordDownloadEvent,
  recordViewEvent,
  runInBackground,
} from "./server";

export const MAX_VISIT_BODY_BYTES = 1024;
export const ALLOWED_RANGE_DAYS = [7, 30, 90] as const;
export const DEFAULT_RANGE_DAYS = 30;

const NO_STORE = "no-store, max-age=0";
// Analytics JSON is never CDN-cached: a cached empty payload once made live
// counters appear to vanish. Freshness comes from the short in-isolate
// caches above, which writes invalidate immediately.
const NOINDEX = "noindex, nofollow";
const RESPONSE_CACHE_MS = 60_000;
const RESPONSE_CACHE_MAX_ENTRIES = 8;

function jsonHeaders(cacheControl: string): Headers {
  const headers = new Headers();
  headers.set("content-type", "application/json; charset=utf-8");
  headers.set("cache-control", cacheControl);
  headers.set("x-robots-tag", NOINDEX);
  return headers;
}

function json(body: unknown, status = 200, cacheControl = NO_STORE): Response {
  return new Response(JSON.stringify(body), { status, headers: jsonHeaders(cacheControl) });
}

function noContent(): Response {
  const headers = new Headers();
  headers.set("cache-control", NO_STORE);
  headers.set("x-robots-tag", NOINDEX);
  return new Response(null, { status: 204, headers });
}

/** Rejects beacons forged by other sites; curl/native clients send no Origin. */
export function isSameOriginRequest(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site && !["same-origin", "same-site", "none"].includes(site)) return false;

  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export function clampRangeDays(raw: string | null): number {
  const parsed = Number.parseInt(raw ?? "", 10);
  if (!Number.isFinite(parsed)) return DEFAULT_RANGE_DAYS;
  return (ALLOWED_RANGE_DAYS as readonly number[]).includes(parsed) ? parsed : DEFAULT_RANGE_DAYS;
}

function readSalt(): string {
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
    ?.env;
  return env?.["ANALYTICS_SALT"] ?? "ai-middleware-landing";
}

/** POST /api/analytics/visit — one page view per navigation. */
export async function handleVisitRequest(request: Request): Promise<Response> {
  if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  if (!isSameOriginRequest(request)) return json({ error: "forbidden_origin" }, 403);

  const raw = await request.text();
  if (raw.length > MAX_VISIT_BODY_BYTES) return json({ error: "payload_too_large" }, 413);

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json({ error: "invalid_json" }, 400);
  }

  const path = normalizePath((payload as { path?: unknown } | null)?.path);
  if (!path) return json({ error: "invalid_path" }, 400);

  // Cheap exits before any crypto or storage work.
  if (isAnalyticsDisabled()) return noContent();
  if (isOptedOut(request.headers)) return noContent();

  const context = await resolveRequestContext(request);
  if (isBot(context.userAgent, context.secPurpose)) return noContent();

  const timestamp = Date.now();
  const visitorId = await hashVisitor({
    ip: context.ip,
    userAgent: context.userAgent,
    dateKey: toDayKey(timestamp),
    salt: readSalt(),
  });

  await runInBackground(() =>
    recordViewEvent({
      kind: "view",
      path,
      timestamp,
      visitorId,
      device: context.device,
      geo: context.geo,
    }),
  );

  // The same isolate may serve the dashboard right after this beacon; drop its
  // cached reads so the new view is visible immediately.
  clearHandlerCaches();

  return noContent();
}

const responseCache = new Map<string, { at: number; value: Response }>();

export function clearHandlerCaches(): void {
  responseCache.clear();
}

function rememberResponse(key: string, response: Response): void {
  responseCache.set(key, { at: Date.now(), value: response });

  if (responseCache.size > RESPONSE_CACHE_MAX_ENTRIES) {
    const oldest = [...responseCache.entries()].sort((a, b) => a[1].at - b[1].at)[0];
    if (oldest) responseCache.delete(oldest[0]);
  }
}

function cachedResponse(key: string): Response | null {
  const entry = responseCache.get(key);
  if (!entry || Date.now() - entry.at >= RESPONSE_CACHE_MS) return null;
  return entry.value.clone();
}

/**
 * GET /api/analytics/downloads — all-time totals per artifact. Cached briefly
 * so the installer badges do not hit the store on every page view.
 */
export async function handleDownloadsRequest(): Promise<Response> {
  const cached = cachedResponse("downloads");
  if (cached) return cached;

  const response = json(await getDownloadCounts(), 200, NO_STORE);
  rememberResponse("downloads", response);
  return response.clone();
}

/** GET /api/analytics/summary?days=7|30|90 — dashboard payload. */
export async function handleSummaryRequest(request: Request): Promise<Response> {
  const rangeDays = clampRangeDays(new URL(request.url).searchParams.get("days"));
  const key = `summary:${rangeDays}`;

  const cached = cachedResponse(key);
  if (cached) return cached;

  const response = json(await getSummary(rangeDays), 200, NO_STORE);
  rememberResponse(key, response);
  return response.clone();
}

/**
 * GET|HEAD /api/download/:artifactId — records the click, then redirects to the
 * real GitHub/LFS file. Only allow-listed artifacts are redirected to, so this
 * can never act as an open redirect, and binaries are never proxied.
 */
export async function handleDownloadRedirect(
  request: Request,
  artifactId: string,
): Promise<Response> {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return json({ error: "method_not_allowed" }, 405);
  }

  const artifact = getDownloadArtifact(artifactId);
  if (!artifact || !artifact.available) {
    return json({ error: "unknown_artifact" }, 404);
  }

  const headers = new Headers();
  headers.set("location", artifact.url);
  headers.set("cache-control", NO_STORE);
  headers.set("x-robots-tag", NOINDEX);
  headers.set("x-analytics-artifact", artifact.id);

  // HEAD probes (link checkers, previews) answer identically but never count.
  if (request.method === "HEAD") return new Response(null, { status: 302, headers });

  const context = await resolveRequestContext(request);
  const countable =
    !isAnalyticsDisabled() &&
    !isOptedOut(request.headers) &&
    !isBot(context.userAgent, context.secPurpose);

  if (countable) {
    const timestamp = Date.now();
    await runInBackground(async () => {
      const visitorId = await hashVisitor({
        ip: context.ip,
        userAgent: context.userAgent,
        dateKey: toDayKey(timestamp),
        salt: readSalt(),
      });
      await recordDownloadEvent({
        kind: "download",
        artifactId: artifact.id,
        timestamp,
        visitorId,
        device: context.device,
        geo: context.geo,
      });
    });

    clearHandlerCaches();
  }

  return new Response(null, { status: 302, headers });
}
