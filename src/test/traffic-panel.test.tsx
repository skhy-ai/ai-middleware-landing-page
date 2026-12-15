import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { TrafficPanel } from "@/components/stats/TrafficPanel";
import type { AnalyticsSummary } from "@/lib/analytics/types";

const NOW = Date.parse("2026-12-15T12:00:00.000Z");

function summary(overrides: Partial<AnalyticsSummary> = {}): AnalyticsSummary {
  return {
    mode: "blobs",
    seeded: false,
    generatedAt: "2026-12-15T11:59:30.000Z",
    rangeDays: 7,
    kpis: { views: 1234, downloads: 210, uniqueVisitors: 640, countries: 9 },
    allTime: {
      views: 40_000,
      downloads: 5100,
      uniqueVisitors: 12_000,
      since: "2026-11-15T00:00:00.000Z",
    },
    series: [
      { date: "2026-12-13", views: 120, downloads: 18, uniqueVisitors: 90 },
      { date: "2026-12-14", views: 240, downloads: 30, uniqueVisitors: 150 },
      { date: "2026-12-15", views: 300, downloads: 42, uniqueVisitors: 180 },
    ],
    countries: [
      {
        code: "MY",
        name: "Malaysia",
        views: 400,
        downloads: 30,
        latitude: 3.1,
        longitude: 101.7,
        share: 0.4,
      },
      {
        code: "US",
        name: "United States",
        views: 300,
        downloads: 90,
        latitude: 39,
        longitude: -77.5,
        share: 0.3,
      },
    ],
    unmappedViews: 12,
    paths: [
      { path: "/", views: 800, share: 0.65 },
      { path: "/tutorials", views: 200, share: 0.16 },
    ],
    artifacts: [],
    tiers: [],
    recent: [
      { t: NOW - 30_000, k: "view", cc: "MY", city: "Kuala Lumpur", p: "/" },
      {
        t: NOW - 3 * 60 * 60 * 1000,
        k: "download",
        cc: "US",
        city: "Ashburn",
        p: "core.windows.exe",
      },
    ],
    ...overrides,
  };
}

describe("TrafficPanel", () => {
  it("renders the range KPIs and all-time context", () => {
    render(<TrafficPanel summary={summary()} now={NOW} />);

    expect(screen.getByText("Page views · 7d")).toBeInTheDocument();
    expect(screen.getByText("1,234")).toBeInTheDocument();
    expect(screen.getByText("640")).toBeInTheDocument();
    expect(screen.getByText("9", { selector: "p.font-display" })).toBeInTheDocument();
    expect(screen.getByText("210")).toBeInTheDocument();
    expect(screen.getByText(/5,100 all-time/)).toBeInTheDocument();
    expect(screen.getByText(/12 views without geo data/)).toBeInTheDocument();
  });

  it("exposes the trend as an accessible table even when the chart cannot size", () => {
    render(<TrafficPanel summary={summary()} now={NOW} />);

    const table = screen.getByRole("table", { hidden: true });
    expect(within(table).getByText("Daily page views and downloads")).toBeInTheDocument();
    const rows = within(table).getAllByRole("row", { hidden: true });
    expect(rows).toHaveLength(4);
    expect(within(table).getByText("13 Dec")).toBeInTheDocument();
  });

  it("ranks pages and countries with shares", () => {
    render(<TrafficPanel summary={summary()} now={NOW} />);

    expect(screen.getByText("/tutorials")).toBeInTheDocument();
    expect(screen.getByText("65%")).toBeInTheDocument();
    expect(screen.getByText("Malaysia (MY)")).toBeInTheDocument();
    expect(screen.getByText("40%")).toBeInTheDocument();
    expect(screen.getByText("90 downloads")).toBeInTheDocument();
  });

  it("renders recent activity with relative times", () => {
    render(<TrafficPanel summary={summary()} now={NOW} />);

    expect(screen.getByText("just now")).toBeInTheDocument();
    expect(screen.getByText("3 h ago")).toBeInTheDocument();
    expect(screen.getByText("core.windows.exe")).toBeInTheDocument();
    expect(screen.getByText("2 events")).toBeInTheDocument();
  });

  it("explains empty periods instead of showing blank cards", () => {
    render(
      <TrafficPanel
        summary={summary({
          series: [{ date: "2026-12-15", views: 0, downloads: 0, uniqueVisitors: 0 }],
          paths: [],
          countries: [],
          recent: [],
          kpis: { views: 0, downloads: 0, uniqueVisitors: 0, countries: 0 },
        })}
        now={NOW}
      />,
    );

    expect(screen.getByText(/No traffic recorded in this period yet/i)).toBeInTheDocument();
    expect(screen.getByText(/No page views in this period yet/i)).toBeInTheDocument();
    expect(screen.getByText(/No visitor locations in this period yet/i)).toBeInTheDocument();
    expect(screen.getByText(/Nothing recorded yet/i)).toBeInTheDocument();
  });

  it("marks events without geo data and avoids negative ages", () => {
    render(
      <TrafficPanel
        summary={summary({
          recent: [{ t: NOW + 5000, k: "view", cc: null, city: null, p: "/partner" }],
        })}
        now={NOW}
      />,
    );

    expect(screen.getByText("— no geo")).toBeInTheDocument();
    expect(screen.getByText("just now")).toBeInTheDocument();
  });
});
