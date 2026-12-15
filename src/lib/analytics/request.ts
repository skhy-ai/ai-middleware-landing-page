import { detectDevice } from "./privacy";
import type { DeviceClass, GeoLocation } from "./types";

const EMPTY_GEO: GeoLocation = {
  countryCode: null,
  countryName: null,
  city: null,
  latitude: null,
  longitude: null,
};

function toFiniteNumber(value: unknown, min: number, max: number): number | null {
  const num = typeof value === "string" ? Number.parseFloat(value) : value;
  if (typeof num !== "number" || !Number.isFinite(num)) return null;
  if (num < min || num > max) return null;
  return num;
}

function toText(value: unknown, maxLength = 80): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (trimmed.length === 0) return null;
  return trimmed.slice(0, maxLength);
}

function countryCodeOf(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const code = value.trim();
  if (!/^[a-z]{2}$/i.test(code)) return null;
  return code.toUpperCase();
}

interface RawGeo {
  country?: { code?: unknown; name?: unknown };
  country_code?: unknown;
  countryCode?: unknown;
  country_name?: unknown;
  countryName?: unknown;
  city?: unknown;
  latitude?: unknown;
  longitude?: unknown;
}

/** Coerces Netlify / Cloudflare geo shapes into our narrow, validated shape. */
export function normalizeGeo(raw: unknown): GeoLocation | null {
  if (!raw || typeof raw !== "object") return null;

  const record = raw as RawGeo;
  const country = record.country;

  const latitude = toFiniteNumber(record.latitude, -90, 90);
  const longitude = toFiniteNumber(record.longitude, -180, 180);
  const hasCoordinates = latitude !== null && longitude !== null;

  const geo: GeoLocation = {
    countryCode:
      countryCodeOf(country?.code) ??
      countryCodeOf(record.country_code) ??
      countryCodeOf(record.countryCode),
    countryName: toText(country?.name) ?? toText(record.country_name) ?? toText(record.countryName),
    city: toText(record.city),
    // Coordinates are only useful as a pair; drop half-populated values.
    latitude: hasCoordinates ? latitude : null,
    longitude: hasCoordinates ? longitude : null,
  };

  if (!geo.countryCode && !geo.city && !hasCoordinates) return null;

  return geo;
}

function decodeBase64(input: string): string | null {
  const normalized = input.replace(/-/g, "+").replace(/_/g, "/");

  try {
    const atobFn = (globalThis as { atob?: (data: string) => string }).atob;
    if (atobFn) {
      const binary = atobFn(normalized);
      const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
      return new TextDecoder().decode(bytes);
    }
  } catch {
    /* fall through to Buffer */
  }

  try {
    const buffer = (
      globalThis as {
        Buffer?: { from: (value: string, encoding: string) => { toString(enc: string): string } };
      }
    ).Buffer;
    if (buffer) return buffer.from(normalized, "base64").toString("utf8");
  } catch {
    /* ignore */
  }

  return null;
}

/** Netlify exposes the geo object base64-encoded in the `x-nf-geo` header. */
export function geoFromHeader(header: string | null): GeoLocation | null {
  if (!header) return null;

  const decoded = decodeBase64(header);
  if (!decoded) return null;

  try {
    return normalizeGeo(JSON.parse(decoded));
  } catch {
    return null;
  }
}

export interface NetlifyContextLike {
  geo?: unknown;
  ip?: string;
  waitUntil?: (promise: Promise<unknown>) => void;
}

/** Returns the Netlify function context, or null outside such a runtime. */
export async function getNetlifyContext(): Promise<NetlifyContextLike | null> {
  try {
    const { getContext } = await import("@netlify/functions");
    return getContext() as NetlifyContextLike;
  } catch {
    return null;
  }
}

function geoFromCf(request: Request): GeoLocation | null {
  const cf = (request as { cf?: Record<string, unknown> }).cf;
  if (!cf) return null;

  return normalizeGeo({
    country: { code: cf["country"], name: cf["country"] },
    city: cf["city"],
    latitude: cf["latitude"],
    longitude: cf["longitude"],
  });
}

export function resolveClientIp(
  request: Request,
  context?: NetlifyContextLike | null,
): string | null {
  const fromContext = toText(context?.ip, 64);
  if (fromContext) return fromContext;

  const headers = request.headers;
  const netlifyIp = toText(headers.get("x-nf-client-connection-ip"), 64);
  if (netlifyIp) return netlifyIp;

  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = toText(forwarded.split(",")[0], 64);
    if (first) return first;
  }

  return toText(headers.get("x-real-ip"), 64);
}

export function resolveUserAgent(request: Request): string | null {
  return toText(request.headers.get("user-agent"), 512);
}

export interface RequestContext {
  geo: GeoLocation;
  ip: string | null;
  userAgent: string | null;
  device: DeviceClass;
  secPurpose: string | null;
}

/**
 * Geo chain: Netlify function context → `x-nf-geo` header → Cloudflare `cf`
 * object → none. A visit without geo is still counted, just not mappable.
 */
export async function resolveRequestContext(request: Request): Promise<RequestContext> {
  const context = await getNetlifyContext();
  const userAgent = resolveUserAgent(request);

  const geo =
    normalizeGeo(context?.geo) ??
    geoFromHeader(request.headers.get("x-nf-geo")) ??
    geoFromCf(request) ??
    EMPTY_GEO;

  return {
    geo,
    ip: resolveClientIp(request, context),
    userAgent,
    device: detectDevice(userAgent),
    secPurpose: request.headers.get("sec-purpose"),
  };
}
