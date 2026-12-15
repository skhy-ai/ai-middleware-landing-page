/**
 * Shapes shared by the bundled world outline and the visitor map geometry.
 * Types only — no runtime payload, so importing this never pulls in the data.
 */

export interface CountryShape {
  /** ISO 3166-1 alpha-2 code, matching the analytics country keys. */
  code: string;
  name: string;
  /** Flattened [lon, lat, lon, lat, ...] rings (outer ring only). */
  rings: number[][];
}

export interface WorldTopology {
  source: string;
  countries: CountryShape[];
}
