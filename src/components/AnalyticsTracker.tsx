import { usePageViewTracking } from "@/hooks/use-page-view";

/**
 * Invisible page-view tracker. Mounted once in the root route so every
 * navigation (including back/forward) is counted without extra layout cost.
 */
export function AnalyticsTracker(): null {
  usePageViewTracking();
  return null;
}
