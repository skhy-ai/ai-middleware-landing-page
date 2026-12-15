import type { CountryPoint } from "@/lib/analytics/types";

/**
 * Pure geometry for the visitor map. Kept free of React and of the topology
 * JSON so the maths can be unit tested with known coordinates.
 *
 * Projection: equirectangular over the full globe — longitude maps linearly to
 * x, latitude linearly to y. Distortion at high latitudes is irrelevant here
 * because the map is decorative and only bubbles carry meaning.
 */

export const MAP_WIDTH = 720;
export const MAP_HEIGHT = 360;

export interface Point {
  x: number;
  y: number;
}

export interface CountryShape {
  code: string;
  name: string;
  /** Flattened [lon, lat, lon, lat, ...] rings. */
  rings: number[][];
}

export interface WorldTopology {
  source: string;
  countries: CountryShape[];
}

export function projectPoint(
  longitude: number,
  latitude: number,
  width: number = MAP_WIDTH,
  height: number = MAP_HEIGHT,
): Point {
  const clampedLatitude = Math.max(-90, Math.min(90, latitude));
  return {
    x: ((longitude + 180) / 360) * width,
    y: ((90 - clampedLatitude) / 180) * height,
  };
}

/** Inverse of `projectPoint`, used by tests and by click-to-inspect. */
export function unprojectPoint(
  x: number,
  y: number,
  width: number = MAP_WIDTH,
  height: number = MAP_HEIGHT,
) {
  return {
    longitude: (x / width) * 360 - 180,
    latitude: 90 - (y / height) * 180,
  };
}

const round = (value: number) => Math.round(value * 10) / 10;

/** Converts one flattened ring into a closed SVG sub-path. */
export function ringToPath(
  ring: number[],
  width: number = MAP_WIDTH,
  height: number = MAP_HEIGHT,
): string {
  if (ring.length < 6) return "";

  const commands: string[] = [];
  for (let index = 0; index < ring.length; index += 2) {
    const { x, y } = projectPoint(ring[index]!, ring[index + 1]!, width, height);
    commands.push(`${index === 0 ? "M" : "L"}${round(x)} ${round(y)}`);
  }
  commands.push("Z");

  return commands.join("");
}

export function countryToPath(country: CountryShape, width?: number, height?: number): string {
  return country.rings.map((ring) => ringToPath(ring, width, height)).join("");
}

/**
 * Every land mass in a single path. One `d` attribute instead of 170 nodes keeps
 * the DOM tiny; country-level detail is exposed through the ranked table.
 */
export function buildLandPath(topology: WorldTopology, width?: number, height?: number): string {
  return topology.countries.map((country) => countryToPath(country, width, height)).join("");
}

export interface BubbleOptions {
  width?: number | undefined;
  height?: number | undefined;
  minRadius?: number | undefined;
  maxRadius?: number | undefined;
  /** Hard cap on rendered bubbles; the rest stay in the ranked table. */
  limit?: number | undefined;
}

export interface Bubble {
  code: string;
  name: string;
  views: number;
  downloads: number;
  share: number;
  x: number;
  y: number;
  radius: number;
}

export type BubbleMetric = "views" | "downloads";

/**
 * Sub-linear (square-root) radius scaling so a country with 100x the traffic
 * does not swamp the map, capped at `maxRadius` so nothing overflows the globe.
 */
export function scaleBubbleRadius(
  value: number,
  maxValue: number,
  { minRadius = 1.6, maxRadius = 9 }: Pick<BubbleOptions, "minRadius" | "maxRadius"> = {},
): number {
  if (!Number.isFinite(value) || value <= 0 || !Number.isFinite(maxValue) || maxValue <= 0) {
    return 0;
  }

  const ratio = Math.min(1, Math.max(0, value / maxValue));
  return minRadius + (maxRadius - minRadius) * Math.sqrt(ratio);
}

export function buildBubbles(
  countries: CountryPoint[],
  metric: BubbleMetric,
  { width, height, minRadius, maxRadius, limit = 60 }: BubbleOptions = {},
): Bubble[] {
  const mappable = countries.filter(
    (country) =>
      country.latitude !== null &&
      country.longitude !== null &&
      Number.isFinite(country.latitude) &&
      Number.isFinite(country.longitude) &&
      (metric === "views" ? country.views : country.downloads) > 0,
  );

  const maxValue = mappable.reduce(
    (max, country) => Math.max(max, metric === "views" ? country.views : country.downloads),
    0,
  );

  return mappable
    .map((country) => {
      const value = metric === "views" ? country.views : country.downloads;
      const { x, y } = projectPoint(country.longitude!, country.latitude!, width, height);

      return {
        code: country.code,
        name: country.name,
        views: country.views,
        downloads: country.downloads,
        share: country.share,
        x,
        y,
        radius: scaleBubbleRadius(value, maxValue, { minRadius, maxRadius }),
      };
    })
    .sort((a, b) => {
      const valueA = metric === "views" ? a.views : a.downloads;
      const valueB = metric === "views" ? b.views : b.downloads;
      return valueB - valueA || a.name.localeCompare(b.name);
    })
    .slice(0, limit);
}

/** Legend stops that mirror `scaleBubbleRadius` for the current maximum. */
export function bubbleLegendSteps(
  maxValue: number,
  { minRadius, maxRadius }: Pick<BubbleOptions, "minRadius" | "maxRadius"> = {},
): Array<{ value: number; radius: number }> {
  if (maxValue <= 0) return [];

  return [1, 0.5, 0.1]
    .map((factor) => Math.max(1, Math.round(maxValue * factor)))
    .map((value) => ({
      value,
      radius: scaleBubbleRadius(value, maxValue, { minRadius, maxRadius }),
    }));
}
