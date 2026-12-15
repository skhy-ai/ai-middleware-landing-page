import type { DeviceClass } from "./types";

const BOT_PATTERN =
  /bot|crawler|spider|slurp|headless|phantom|puppeteer|playwright|lighthouse|pagespeed|pingdom|uptime|statuscake|monitor|curl|wget|python-requests|go-http-client|httpclient|scrapy|facebookexternalhit|whatsapp|telegrambot|slackbot|discordbot|linkedinbot|twitterbot|bingpreview|yandex|baiduspider|semrush|ahrefs|mj12|dotbot|petalbot|dataprovider|seznam|sogou/i;

const MOBILE_PATTERN = /mobi|iphone|ipod|android.*mobile|windows phone|blackberry|opera mini/i;
const TABLET_PATTERN = /ipad|tablet|kindle|silk|android(?!.*mobile)/i;
const DESKTOP_PATTERN = /windows|macintosh|linux|x11|cros/i;

/**
 * Crawlers, link previews, uptime probes and privacy prefetches must never
 * inflate visitor or download counters. Requests without a user agent are
 * treated as bots because no real browser omits it.
 */
export function isBot(userAgent: string | null, secPurpose?: string | null): boolean {
  if (secPurpose && /prefetch|prerender|preview/i.test(secPurpose)) return true;
  if (!userAgent || userAgent.trim().length === 0) return true;
  return BOT_PATTERN.test(userAgent);
}

/** Do Not Track / Global Privacy Control opt-outs. */
export function isOptedOut(headers: Headers): boolean {
  return headers.get("dnt") === "1" || headers.get("sec-gpc") === "1";
}

/**
 * Rejects control characters, which have no place in a URL path and have been
 * used to smuggle header/log injection payloads.
 */
function hasControlCharacters(value: string): boolean {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code < 0x20 || code === 0x7f) return true;
  }
  return false;
}

/**
 * Accepts only same-origin, absolute paths. Query strings, fragments, protocol
 * relative URLs and control characters are rejected or stripped before storage.
 */
export function normalizePath(input: unknown): string | null {
  if (typeof input !== "string") return null;

  const raw = input.trim();
  if (raw.length === 0 || raw.length > 200) return null;
  if (raw.startsWith("//") || raw.includes("\\")) return null;
  if (!raw.startsWith("/")) return null;
  if (hasControlCharacters(raw)) return null;

  const withoutSearch = raw.split(/[?#]/, 1)[0] ?? "";
  const collapsed = withoutSearch.replace(/\/{2,}/g, "/").slice(0, 200);
  return collapsed.length > 0 ? collapsed : "/";
}

export function detectDevice(userAgent: string | null): DeviceClass {
  if (!userAgent) return "unknown";
  if (TABLET_PATTERN.test(userAgent)) return "tablet";
  if (MOBILE_PATTERN.test(userAgent)) return "mobile";
  if (DESKTOP_PATTERN.test(userAgent)) return "desktop";
  return "unknown";
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function fnv1aHex(value: string): string {
  let hash = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const subtle = globalThis.crypto?.subtle;

  if (subtle) {
    const digest = await subtle.digest("SHA-256", bytes);
    return toHex(new Uint8Array(digest));
  }

  try {
    const { createHash } = await import("node:crypto");
    return createHash("sha256").update(value).digest("hex");
  } catch {
    // Last resort for non-Node, non-WebCrypto runtimes. Salted and truncated,
    // never reversible to the original IP/UA pair in practice.
    return (fnv1aHex(value) + fnv1aHex(`${value}|2`)).slice(0, 32);
  }
}

export interface VisitorHashInput {
  ip: string | null;
  userAgent: string | null;
  /** UTC day key (YYYY-MM-DD). Rotating salt bounds linkability to one day. */
  dateKey: string;
  salt?: string;
}

/** One-way, daily-rotating visitor pseudonym. The raw IP is never stored. */
export async function hashVisitor({
  ip,
  userAgent,
  dateKey,
  salt = "",
}: VisitorHashInput): Promise<string> {
  const material = `${dateKey}|${salt}|${ip ?? ""}|${userAgent ?? ""}`;
  const digest = await sha256Hex(material);
  return digest.slice(0, 32);
}
