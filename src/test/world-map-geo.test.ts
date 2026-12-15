import { describe, expect, it } from "vitest";

import type { CountryPoint } from "@/lib/analytics/types";

import {
  buildBubbles,
  buildLandPath,
  bubbleLegendSteps,
  countryToPath,
  MAP_HEIGHT,
  MAP_WIDTH,
  projectPoint,
  ringToPath,
  scaleBubbleRadius,
  unprojectPoint,
} from "@/components/stats/world-map-geo";
import { WORLD_110M } from "@/data/world-110m";

function country(overrides: Partial<CountryPoint> & { code: string }): CountryPoint {
  return {
    name: overrides.code,
    views: 0,
    downloads: 0,
    latitude: null,
    longitude: null,
    share: 0,
    ...overrides,
  };
}

describe("equirectangular projection", () => {
  it("maps the corners and centre of the globe onto the viewport", () => {
    expect(projectPoint(-180, 90)).toEqual({ x: 0, y: 0 });
    expect(projectPoint(180, -90)).toEqual({ x: MAP_WIDTH, y: MAP_HEIGHT });
    expect(projectPoint(0, 0)).toEqual({ x: MAP_WIDTH / 2, y: MAP_HEIGHT / 2 });
  });

  it("places known cities where the projection says they belong", () => {
    const kualaLumpur = projectPoint(101.6869, 3.139);
    // 101.6869 lon -> (281.6869 / 360) * 720
    expect(kualaLumpur.x).toBeCloseTo(563.37, 1);
    expect(kualaLumpur.y).toBeCloseTo(173.72, 1);

    const london = projectPoint(-0.1276, 51.5072);
    expect(london.x).toBeCloseTo(359.74, 1);
    expect(london.y).toBeCloseTo(76.99, 1);
  });

  it("clamps latitudes beyond the poles instead of drawing off-canvas", () => {
    expect(projectPoint(10, 120).y).toBe(0);
    expect(projectPoint(10, -120).y).toBe(MAP_HEIGHT);
  });

  it("round-trips through the inverse projection", () => {
    const point = projectPoint(12.34, -45.6);
    const back = unprojectPoint(point.x, point.y);
    expect(back.longitude).toBeCloseTo(12.34, 6);
    expect(back.latitude).toBeCloseTo(-45.6, 6);
  });
});

describe("path building", () => {
  it("closes every ring and skips degenerate input", () => {
    const path = ringToPath([0, 0, 90, 0, 90, 45, 0, 0]);
    expect(path.startsWith("M360 180")).toBe(true);
    expect(path.endsWith("Z")).toBe(true);
    expect(ringToPath([0, 0, 1, 1])).toBe("");
  });

  it("concatenates multi-ring countries", () => {
    const path = countryToPath({
      code: "XX",
      name: "Test",
      rings: [
        [0, 0, 10, 0, 10, 10],
        [20, 20, 30, 20, 30, 30],
      ],
    });
    expect(path.match(/M/g)).toHaveLength(2);
    expect(path.match(/Z/g)).toHaveLength(2);
  });
});

describe("bundled topology", () => {
  it("covers the ISO alpha-2 codes the analytics layer emits", () => {
    const codes = new Set(WORLD_110M.countries.map((entry) => entry.code));
    for (const code of ["MY", "US", "DE", "IN", "GB", "JP", "BR", "AU", "ZA", "CN"]) {
      expect(codes.has(code), `${code} missing from topology`).toBe(true);
    }
    expect(codes.size).toBeGreaterThan(150);
    // Islands and microstates (Singapore, Malta, …) have no polygon at 1:110m;
    // their traffic still appears, because bubbles are placed from coordinates.
    expect(codes.has("SG")).toBe(false);
  });

  it("renders one land path for the whole world", () => {
    const path = buildLandPath(WORLD_110M);
    expect(path.length).toBeGreaterThan(50_000);
    expect(path.startsWith("M")).toBe(true);
    // No NaN leaks into the SVG geometry.
    expect(path.includes("NaN")).toBe(false);
  });
});

describe("bubble scaling", () => {
  it("scales sub-linearly and caps at the maximum radius", () => {
    const top = scaleBubbleRadius(1000, 1000);
    const quarter = scaleBubbleRadius(250, 1000);

    expect(top).toBe(9);
    expect(quarter).toBeGreaterThan(1.6);
    expect(quarter).toBeLessThan(top);
    // Square-root scaling: a quarter of the traffic is half the extra radius.
    expect(quarter).toBeCloseTo(1.6 + (9 - 1.6) * 0.5, 5);
  });

  it("returns zero for empty or invalid values", () => {
    expect(scaleBubbleRadius(0, 100)).toBe(0);
    expect(scaleBubbleRadius(-5, 100)).toBe(0);
    expect(scaleBubbleRadius(Number.NaN, 100)).toBe(0);
    expect(scaleBubbleRadius(5, 0)).toBe(0);
  });

  it("builds a three-step legend that ends at the cap", () => {
    expect(bubbleLegendSteps(0)).toEqual([]);
    const legend = bubbleLegendSteps(1000);
    expect(legend).toHaveLength(3);
    expect(legend[0]!.value).toBe(1000);
    expect(legend[0]!.radius).toBe(9);
    expect(legend[2]!.value).toBe(100);
  });
});

describe("bubble aggregation", () => {
  const countries: CountryPoint[] = [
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
      latitude: 39.04,
      longitude: -77.48,
      share: 0.3,
    }),
    country({
      code: "SG",
      name: "Singapore",
      views: 0,
      downloads: 5,
      latitude: 1.35,
      longitude: 103.81,
      share: 0,
    }),
    country({ code: "XX", name: "No coords", views: 50, downloads: 1, share: 0.05 }),
  ];

  it("drops unmappable and zero-value countries, sorted by the chosen metric", () => {
    const views = buildBubbles(countries, "views");
    expect(views.map((bubble) => bubble.code)).toEqual(["MY", "US"]);

    const downloads = buildBubbles(countries, "downloads");
    expect(downloads.map((bubble) => bubble.code)).toEqual(["US", "MY", "SG"]);
  });

  it("positions bubbles with the same projection as the outline", () => {
    const [malaysia] = buildBubbles(countries, "views");
    expect(malaysia!.x).toBeCloseTo(projectPoint(101.6869, 3.139).x, 6);
    expect(malaysia!.y).toBeCloseTo(projectPoint(101.6869, 3.139).y, 6);
    expect(malaysia!.radius).toBe(9);
  });

  it("carries view, download and share data through for tooltips", () => {
    const [malaysia] = buildBubbles(countries, "views");
    expect(malaysia).toMatchObject({ views: 400, downloads: 30, share: 0.4 });
  });

  it("caps the number of rendered bubbles but keeps the ranking", () => {
    const many = Array.from({ length: 90 }, (_, index) =>
      country({
        code: `C${index}`,
        views: 90 - index,
        latitude: 0,
        longitude: index,
      }),
    );

    const bubbles = buildBubbles(many, "views", { limit: 25 });
    expect(bubbles).toHaveLength(25);
    expect(bubbles[0]!.views).toBe(90);
    expect(bubbles[24]!.views).toBe(66);
  });

  it("returns nothing when no country has coordinates", () => {
    expect(buildBubbles([country({ code: "XX", views: 10 })], "views")).toEqual([]);
  });
});
