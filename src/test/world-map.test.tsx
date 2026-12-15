import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { WorldMap } from "@/components/stats/WorldMap";
import type { CountryPoint } from "@/lib/analytics/types";

function country(overrides: Partial<CountryPoint> & { code: string; name: string }): CountryPoint {
  return {
    views: 0,
    downloads: 0,
    latitude: null,
    longitude: null,
    share: 0,
    ...overrides,
  };
}

const COUNTRIES: CountryPoint[] = [
  country({
    code: "MY",
    name: "Malaysia",
    views: 400,
    downloads: 30,
    latitude: 3.139,
    longitude: 101.6869,
    share: 0.4,
  }),
  country({
    code: "US",
    name: "United States",
    views: 300,
    downloads: 90,
    latitude: 39.0438,
    longitude: -77.4874,
    share: 0.3,
  }),
  country({
    code: "SG",
    name: "Singapore",
    views: 0,
    downloads: 5,
    latitude: 1.3521,
    longitude: 103.8198,
    share: 0,
  }),
  country({ code: "XX", name: "Unknown", views: 12 }),
];

function bubbles(container: HTMLElement) {
  return Array.from(container.querySelectorAll<SVGGElement>("g[role='graphics-symbol']"));
}

describe("WorldMap", () => {
  it("draws the bundled outline without any network image or iframe", async () => {
    const { container } = render(<WorldMap countries={COUNTRIES} unmappedViews={12} />);

    await waitFor(() => {
      const land = container.querySelector("path.fill-muted");
      expect(land).not.toBeNull();
      expect(land?.getAttribute("d")?.length).toBeGreaterThan(50_000);
    });

    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("iframe")).toBeNull();
    expect(
      screen.getByRole("img", { name: /world map of visitor locations by views/i }),
    ).toBeInTheDocument();
  });

  it("places one bubble per mappable country with data", async () => {
    const { container } = render(<WorldMap countries={COUNTRIES} unmappedViews={0} />);

    await waitFor(() => expect(bubbles(container)).toHaveLength(2));

    const labels = bubbles(container).map((bubble) => bubble.getAttribute("aria-label"));
    expect(labels).toEqual([
      "Malaysia: 400 views, 30 downloads",
      "United States: 300 views, 90 downloads",
    ]);
  });

  it("shows a tooltip on focus and hides it on blur", async () => {
    const { container } = render(<WorldMap countries={COUNTRIES} unmappedViews={0} />);
    await waitFor(() => expect(bubbles(container)).toHaveLength(2));

    const malaysia = bubbles(container)[0]!;
    malaysia.focus();

    const tooltip = await screen.findByText(/Malaysia/, { selector: "p" });
    expect(tooltip.textContent).toContain("Malaysia");
    expect(tooltip.parentElement?.textContent).toContain("400 views · 30 downloads · 40% of views");

    malaysia.blur();
    await waitFor(() => expect(screen.queryByText(/showing views/)).toBeNull());
  });

  it("switches the bubble metric to downloads", async () => {
    const { container } = render(<WorldMap countries={COUNTRIES} unmappedViews={0} />);
    await waitFor(() => expect(bubbles(container)).toHaveLength(2));

    fireEvent.click(screen.getByRole("button", { name: "Downloads" }));

    await waitFor(() => expect(bubbles(container)).toHaveLength(3));
    expect(bubbles(container)[0]!.getAttribute("aria-label")).toBe(
      "United States: 300 views, 90 downloads",
    );
    expect(screen.getByRole("button", { name: "Downloads" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("keeps every country in a screen-reader table, including unmappable ones", async () => {
    render(<WorldMap countries={COUNTRIES} unmappedViews={7} />);

    const table = await screen.findByRole("table", { hidden: true });
    const rows = within(table).getAllByRole("row", { hidden: true });

    expect(rows).toHaveLength(COUNTRIES.length + 1);
    expect(within(table).getByText("Singapore (SG)", { exact: false })).toBeInTheDocument();
    expect(within(table).getByText("Unknown (XX)", { exact: false })).toBeInTheDocument();
    expect(screen.getByText(/7 views without location data/)).toBeInTheDocument();
  });

  it("explains an empty map instead of rendering a blank box", async () => {
    const { container } = render(
      <WorldMap
        countries={[country({ code: "XX", name: "Unknown", views: 4 })]}
        unmappedViews={4}
      />,
    );

    await waitFor(() => {
      expect(container.querySelector("path.fill-muted")).not.toBeNull();
    });
    expect(screen.getByText(/No page views with location data yet/i)).toBeInTheDocument();
  });
});
