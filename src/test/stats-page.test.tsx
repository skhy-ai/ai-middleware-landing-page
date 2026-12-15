import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { AnalyticsSummary } from "@/lib/analytics/types";

// Navbar and Footer link through the router; plain anchors are enough here.
// Everything else (createFileRoute, hooks) stays real so the route module loads.
vi.mock("@tanstack/react-router", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@tanstack/react-router")>();

  return {
    ...actual,
    Link: ({
      to,
      children,
      className,
      onClick,
    }: {
      to: string;
      children: React.ReactNode;
      className?: string;
      onClick?: () => void;
    }) => (
      <a href={to} className={className} onClick={onClick}>
        {children}
      </a>
    ),
  };
});

import { Route } from "@/routes/stats";

const StatsPage = (Route.options as { component: React.ComponentType }).component;

function summary(days: number): AnalyticsSummary {
  return {
    mode: "blobs",
    seeded: false,
    generatedAt: "2026-12-15T11:59:30.000Z",
    rangeDays: days,
    kpis: { views: 100 * days, downloads: 10 * days, uniqueVisitors: 50 * days, countries: 4 },
    allTime: {
      views: 40_000,
      downloads: 5100,
      uniqueVisitors: 12_000,
      since: "2026-11-15T00:00:00.000Z",
    },
    series: [{ date: "2026-12-15", views: 100 * days, downloads: 10 * days, uniqueVisitors: 50 }],
    countries: [
      {
        code: "MY",
        name: "Malaysia",
        views: 400,
        downloads: 30,
        latitude: 3.139,
        longitude: 101.6869,
        share: 0.4,
      },
    ],
    unmappedViews: 0,
    paths: [{ path: "/", views: 900, share: 0.9 }],
    artifacts: [],
    tiers: [
      {
        tierId: "core",
        name: "Core Bundle",
        total: 12,
        artifacts: [
          {
            id: "core.windows.exe",
            tierId: "core",
            os: "windows",
            format: "exe",
            label: "Setup Wizard (.exe)",
            version: "v0.2.0",
            available: true,
            count: 12,
          },
        ],
      },
    ],
    recent: [{ t: Date.now(), k: "view", cc: "MY", city: "Kuala Lumpur", p: "/" }],
  };
}

let requestedDays: number[] = [];
let responseFor: (days: number) => Response;

function renderPage() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

  return render(
    <QueryClientProvider client={queryClient}>
      <StatsPage />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  requestedDays = [];
  responseFor = (days) => new Response(JSON.stringify(summary(days)), { status: 200 });

  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      const match = /days=(\d+)/.exec(url);
      if (!match) return new Response("not found", { status: 404 });
      const days = Number(match[1]);
      requestedDays.push(days);
      return responseFor(days);
    }),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("/stats page", () => {
  it("loads the default 30-day range and renders both requested sections", async () => {
    renderPage();

    await waitFor(() => expect(screen.getByText(/all-time downloads/)).toBeInTheDocument());

    expect(requestedDays).toEqual([30]);
    expect(
      screen.getByRole("heading", { name: /Traffic & installer downloads/i }),
    ).toBeInTheDocument();
    // All-time downloads headline (from the downloads panel) and the 30-day view KPI.
    expect(screen.getByText("5,100")).toBeInTheDocument();
    expect(screen.getAllByText("3,000").length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Malaysia/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Live/).length).toBeGreaterThan(0);
    expect(screen.getByText(/no cookies, no user IDs/i)).toBeInTheDocument();
  });

  it("drives a new request when the period changes", async () => {
    renderPage();
    await waitFor(() => expect(screen.getByText(/all-time downloads/)).toBeInTheDocument());

    fireEvent.click(screen.getByRole("button", { name: "7 days" }));

    await waitFor(() => expect(requestedDays).toContain(7));
    await waitFor(() => expect(screen.getByText("Page views · 7d")).toBeInTheDocument());
    expect(screen.getByRole("button", { name: "7 days" })).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(screen.getByRole("button", { name: "90 days" }));
    await waitFor(() => expect(requestedDays).toContain(90));
    await waitFor(() => expect(screen.getByText("Page views · 90d")).toBeInTheDocument());
  });

  it("shows an error with a retry action when the API fails", async () => {
    responseFor = () => new Response("boom", { status: 500 });
    renderPage();

    // The hook retries once before surfacing the failure.
    const alert = await screen.findByRole("alert", {}, { timeout: 5000 });
    expect(alert.textContent).toContain("Stats are unavailable");

    requestedDays = [];
    responseFor = (days) => new Response(JSON.stringify(summary(days)), { status: 200 });
    fireEvent.click(screen.getByRole("button", { name: /try again/i }));

    await waitFor(() => expect(screen.getByText(/all-time downloads/)).toBeInTheDocument());
    expect(requestedDays).toEqual([30]);
  });

  it("tells crawlers and readers what the page is", () => {
    const head = Route.options.head?.({} as never) as {
      meta: Array<Record<string, string>>;
      links: Array<Record<string, string>>;
    };

    const title = head.meta.find((entry) => typeof entry["title"] === "string")?.["title"] ?? "";
    expect(title).toContain("Live Traffic & Installer Downloads");
    expect(head.links).toContainEqual({ rel: "canonical", href: "https://aimiddleware.io/stats" });
  });
});
