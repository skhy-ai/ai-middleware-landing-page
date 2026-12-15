import { useRouterState } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

import {
  hasAnalyticsOptIn,
  isDuplicateView,
  isTrackingOptedOut,
  shouldTrackView,
} from "@/lib/analytics/track";

const VISIT_ENDPOINT = "/api/analytics/visit";
const OPT_IN_STORAGE_KEY = "aimw:analytics-opt-in";

function readOptOut(): boolean {
  if (typeof navigator === "undefined") return true;

  return isTrackingOptedOut({
    doNotTrack:
      navigator.doNotTrack ??
      (typeof window !== "undefined"
        ? ((window as { doNotTrack?: string }).doNotTrack ?? null)
        : null),
    globalPrivacyControl: (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl,
  });
}

/**
 * The `?analytics=1` opt-in outlives the first navigation, otherwise a single
 * click would silently stop local verification. Storage access can throw in
 * private modes, so every call is guarded.
 */
function hasStickyOptIn(search: string): boolean {
  if (hasAnalyticsOptIn(search)) {
    try {
      window.sessionStorage.setItem(OPT_IN_STORAGE_KEY, "1");
    } catch {
      // Storage unavailable: fall back to the current search string only.
    }
    return true;
  }

  try {
    return window.sessionStorage.getItem(OPT_IN_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Sends one page-view beacon. `sendBeacon` survives page unloads and never
 * blocks navigation; `fetch(keepalive)` is the fallback for older browsers.
 */
export function sendPageView(pathname: string): void {
  const body = JSON.stringify({ path: pathname });

  if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
    try {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon(VISIT_ENDPOINT, blob)) return;
    } catch {
      // Fall through to fetch.
    }
  }

  void fetch(VISIT_ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {
    // Analytics must never surface errors to the visitor.
  });
}

/**
 * Records exactly one view per distinct pathname, deduping repeat visits inside
 * the window. Renders nothing: mounting happens in the root route.
 */
export function usePageViewTracking(): void {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const search = useRouterState({ select: (state) => state.location.searchStr });
  const seen = useRef(new Map<string, number>());

  useEffect(() => {
    const now = Date.now();
    const mode = import.meta.env.MODE;
    // Avoid touching storage at all in production, where the flag is irrelevant.
    const forced = mode === "production" ? false : hasStickyOptIn(search);

    if (
      !shouldTrackView({
        pathname,
        mode,
        forced,
        optedOut: readOptOut(),
      })
    ) {
      return;
    }

    if (isDuplicateView(seen.current.get(pathname), now)) return;
    seen.current.set(pathname, now);

    sendPageView(pathname);
  }, [pathname, search]);
}
