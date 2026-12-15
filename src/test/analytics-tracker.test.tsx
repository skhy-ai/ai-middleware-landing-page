import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import {
  hasAnalyticsOptIn,
  isDuplicateView,
  isTrackingOptedOut,
  shouldTrackView,
  VIEW_DEDUPE_MS,
} from "@/lib/analytics/track";

// Router state is a module-level mutable so tests can drive navigations.
const routerState = { pathname: "/", searchStr: "" };

vi.mock("@tanstack/react-router", () => ({
  useRouterState: <T,>({
    select,
  }: {
    select: (state: { location: { pathname: string; searchStr: string } }) => T;
  }): T =>
    select({
      location: { pathname: routerState.pathname, searchStr: routerState.searchStr },
    }),
}));

let sendBeacon: ReturnType<typeof vi.fn>;
let fetchMock: ReturnType<typeof vi.fn>;

function mountTracker() {
  return render(<AnalyticsTracker />);
}

beforeEach(() => {
  routerState.pathname = "/";
  routerState.searchStr = "";
  window.sessionStorage.clear();

  sendBeacon = vi.fn(() => true);
  fetchMock = vi.fn(async () => new Response(null, { status: 204 }));

  Object.defineProperty(navigator, "sendBeacon", {
    configurable: true,
    writable: true,
    value: sendBeacon,
  });
  Object.defineProperty(navigator, "doNotTrack", {
    configurable: true,
    writable: true,
    value: null,
  });
  Object.defineProperty(navigator, "globalPrivacyControl", {
    configurable: true,
    writable: true,
    value: false,
  });
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("view tracking policy", () => {
  it("respects Do Not Track and Global Privacy Control", () => {
    expect(isTrackingOptedOut({})).toBe(false);
    expect(isTrackingOptedOut({ doNotTrack: "0" })).toBe(false);
    expect(isTrackingOptedOut({ doNotTrack: "1" })).toBe(true);
    expect(isTrackingOptedOut({ doNotTrack: "yes" })).toBe(true);
    expect(isTrackingOptedOut({ globalPrivacyControl: true })).toBe(true);
  });

  it("only tracks production builds or explicit local opt-in", () => {
    const base = { pathname: "/tutorials", mode: "development", forced: false, optedOut: false };

    expect(shouldTrackView(base)).toBe(false);
    expect(shouldTrackView({ ...base, forced: true })).toBe(true);
    expect(shouldTrackView({ ...base, mode: "production" })).toBe(true);
    expect(shouldTrackView({ ...base, mode: "production", optedOut: true })).toBe(false);
    expect(
      shouldTrackView({ ...base, pathname: "/api/analytics/summary", mode: "production" }),
    ).toBe(false);
    expect(shouldTrackView({ ...base, pathname: "relative", mode: "production" })).toBe(false);
  });

  it("recognises the local opt-in flag anywhere in the query string", () => {
    expect(hasAnalyticsOptIn("?analytics=1")).toBe(true);
    expect(hasAnalyticsOptIn("?foo=1&analytics=1")).toBe(true);
    expect(hasAnalyticsOptIn("?analytics=10")).toBe(false);
    expect(hasAnalyticsOptIn("?notanalytics=1")).toBe(false);
    expect(hasAnalyticsOptIn("")).toBe(false);
  });

  it("dedupes repeat views inside the window only", () => {
    expect(isDuplicateView(undefined, 1000)).toBe(false);
    expect(isDuplicateView(1000, 1000 + VIEW_DEDUPE_MS - 1)).toBe(true);
    expect(isDuplicateView(1000, 1000 + VIEW_DEDUPE_MS)).toBe(false);
  });
});

describe("AnalyticsTracker", () => {
  it("fires exactly one beacon per pathname when opted in", () => {
    routerState.searchStr = "?analytics=1";

    const { rerender } = mountTracker();

    expect(sendBeacon).toHaveBeenCalledTimes(1);
    const [endpoint, blob] = sendBeacon.mock.calls[0]!;
    expect(endpoint).toBe("/api/analytics/visit");
    expect(blob).toBeInstanceOf(Blob);
    expect((blob as Blob).type).toBe("application/json");

    // Same path again: deduped.
    rerender(<AnalyticsTracker />);
    expect(sendBeacon).toHaveBeenCalledTimes(1);

    // New path: counted.
    routerState.pathname = "/tools";
    rerender(<AnalyticsTracker />);
    expect(sendBeacon).toHaveBeenCalledTimes(2);
  });

  it("keeps counting after navigation drops the ?analytics=1 flag", () => {
    routerState.searchStr = "?analytics=1";
    const { rerender } = mountTracker();
    expect(sendBeacon).toHaveBeenCalledTimes(1);

    // The router navigates to a clean URL; only the sticky opt-in remains.
    routerState.pathname = "/tutorials";
    routerState.searchStr = "";
    rerender(<AnalyticsTracker />);

    expect(sendBeacon).toHaveBeenCalledTimes(2);
  });

  it("renders nothing at all", () => {
    routerState.searchStr = "?analytics=1";
    const { container } = mountTracker();

    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("does not fire without production mode or the opt-in flag", () => {
    mountTracker();

    expect(sendBeacon).not.toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("honours Do Not Track even with the opt-in flag", () => {
    routerState.searchStr = "?analytics=1";
    Object.defineProperty(navigator, "doNotTrack", {
      configurable: true,
      writable: true,
      value: "1",
    });

    mountTracker();

    expect(sendBeacon).not.toHaveBeenCalled();
  });

  it("falls back to fetch(keepalive) when sendBeacon refuses the payload", () => {
    routerState.searchStr = "?analytics=1";
    sendBeacon.mockReturnValue(false);

    mountTracker();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [endpoint, init] = fetchMock.mock.calls[0]!;
    expect(endpoint).toBe("/api/analytics/visit");
    expect(init).toMatchObject({ method: "POST", keepalive: true, body: '{"path":"/"}' });
  });
});
