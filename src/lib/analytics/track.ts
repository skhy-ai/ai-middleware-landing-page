/**
 * Pure, framework-free view-tracking policy so the rules are unit testable
 * without a browser or router.
 */

export interface OptOutSignals {
  /** `navigator.doNotTrack` / legacy `window.doNotTrack`. */
  doNotTrack?: string | null | undefined;
  /** Global Privacy Control. */
  globalPrivacyControl?: boolean | undefined;
}

export function isTrackingOptedOut(signals: OptOutSignals): boolean {
  if (signals.globalPrivacyControl === true) return true;
  return signals.doNotTrack === "1" || signals.doNotTrack === "yes";
}

/** Detects the local opt-in flag, e.g. `/?analytics=1` or `?a=1&analytics=1`. */
const FORCE_FLAG = /(?:^|[?&])analytics=1(?:&|$)/;

export function hasAnalyticsOptIn(search: string): boolean {
  return FORCE_FLAG.test(search);
}

export interface TrackViewInput {
  pathname: string;
  /** Vite mode: "production", "development", "test". */
  mode: string;
  /** Sticky opt-in: the flag was seen on this document or an earlier view. */
  forced: boolean;
  optedOut: boolean;
}

/**
 * Page views are only recorded in production builds, or anywhere with an
 * explicit `?analytics=1` opt-in (useful for verifying locally). API routes and
 * opt-outs are never tracked.
 */
export function shouldTrackView({ pathname, mode, forced, optedOut }: TrackViewInput): boolean {
  if (optedOut) return false;
  if (!pathname.startsWith("/") || pathname.startsWith("/api/")) return false;
  if (mode === "production") return true;
  return forced;
}

export const VIEW_DEDUPE_MS = 30_000;

/** True when the same path was already recorded inside the dedupe window. */
export function isDuplicateView(previous: number | undefined, now: number): boolean {
  if (previous === undefined) return false;
  return now - previous < VIEW_DEDUPE_MS;
}
