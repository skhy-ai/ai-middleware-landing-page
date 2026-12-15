/**
 * Presentation helpers for counters, timestamps and country codes. Pure and
 * deterministic (anything that needs "now" takes it as an argument) so the
 * dashboard panels can be unit tested without fake timers.
 */

const numberFormatter = new Intl.NumberFormat("en-US");

export const formatCount = (value: number | null | undefined): string =>
  value === null || value === undefined || !Number.isFinite(value)
    ? "—"
    : numberFormatter.format(value);

/** 0.342 -> "34.2%"; avoids "0.0%" for tiny but non-zero shares. */
export function formatPercent(share: number | null | undefined): string {
  if (share === null || share === undefined || !Number.isFinite(share)) return "—";
  if (share <= 0) return "0%";
  const value = share * 100;
  if (value < 0.1) return "<0.1%";
  return `${value.toFixed(value < 10 ? 1 : 0)}%`;
}

/** "MY" -> "🇲🇾". Falls back to "" for non-ISO input. */
export function countryFlag(code: string | null | undefined): string {
  if (!code || !/^[A-Za-z]{2}$/.test(code)) return "";
  return String.fromCodePoint(
    ...[...code.toUpperCase()].map((char) => 0x1f1e6 + char.charCodeAt(0) - 65),
  );
}

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Short relative time, e.g. "just now", "7 min ago", "3 h ago", "2 d ago". */
export function relativeTime(timestamp: number, now: number = Date.now()): string {
  const delta = now - timestamp;
  if (!Number.isFinite(delta)) return "—";
  if (delta < 45 * SECOND) return "just now";
  if (delta < HOUR) return `${Math.max(1, Math.round(delta / MINUTE))} min ago`;
  if (delta < DAY) return `${Math.round(delta / HOUR)} h ago`;
  if (delta < 30 * DAY) return `${Math.round(delta / DAY)} d ago`;
  return `${Math.round(delta / (30 * DAY))} mo ago`;
}

/** "12 Dec 2026, 14:05" in UTC so server and client agree. */
export function timestampLabel(timestamp: number | string | null | undefined): string {
  if (timestamp === null || timestamp === undefined || timestamp === "") return "—";
  const date = typeof timestamp === "number" ? new Date(timestamp) : new Date(timestamp);
  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(date);
}

/** "2026-12-15" -> "15 Dec". */
export function shortDate(day: string): string {
  const date = new Date(`${day}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return day;

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(date);
}
