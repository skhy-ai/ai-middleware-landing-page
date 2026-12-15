export type AnalyticsMode = "blobs" | "memory";

export type EventKind = "view" | "download";

export type DeviceClass = "desktop" | "mobile" | "tablet" | "unknown";

export interface GeoLocation {
  countryCode: string | null;
  countryName: string | null;
  city: string | null;
  latitude: number | null;
  longitude: number | null;
}

export interface BaseEvent {
  /** Unix epoch milliseconds (UTC). */
  timestamp: number;
  /** Daily-salted visitor hash; never the raw IP or user agent. */
  visitorId: string | null;
  device: DeviceClass;
  geo: GeoLocation;
}

export interface ViewEvent extends BaseEvent {
  kind: "view";
  path: string;
}

export interface DownloadEvent extends BaseEvent {
  kind: "download";
  artifactId: string;
}

export type AnalyticsEvent = ViewEvent | DownloadEvent;

export interface CountryCounters {
  views: number;
  downloads: number;
  latitude: number | null;
  longitude: number | null;
  name: string | null;
}

export interface RecentEvent {
  /** Unix epoch milliseconds. */
  t: number;
  k: EventKind;
  cc: string | null;
  city: string | null;
  /** Landing path for views, artifact ID for downloads. */
  p: string;
}

/** Stored as key `day/YYYY-MM-DD` in the analytics store. */
export interface DayStats {
  date: string;
  views: number;
  downloads: number;
  uniqueVisitors: number;
  countries: Record<string, CountryCounters>;
  artifacts: Record<string, number>;
  paths: Record<string, number>;
  recent: RecentEvent[];
}

/** Stored as key `totals`; all-time counters used for download totals. */
export interface Totals {
  views: number;
  downloads: number;
  uniqueVisitors: number;
  artifacts: Record<string, number>;
  firstSeenAt: string | null;
  lastEventAt: string | null;
}

export interface RangeKpis {
  views: number;
  downloads: number;
  uniqueVisitors: number;
  countries: number;
}

export interface AllTimeTotals {
  views: number;
  downloads: number;
  uniqueVisitors: number;
  since: string | null;
}

export interface SeriesPoint {
  date: string;
  views: number;
  downloads: number;
  uniqueVisitors: number;
}

export interface CountryPoint {
  code: string;
  name: string;
  views: number;
  downloads: number;
  latitude: number | null;
  longitude: number | null;
  /** Share of in-range page views, 0..1. */
  share: number;
}

export interface PathPoint {
  path: string;
  views: number;
  /** Share of in-range page views, 0..1. */
  share: number;
}

export interface ArtifactPoint {
  id: string;
  tierId: string;
  os: string;
  format: string;
  label: string;
  version: string;
  available: boolean;
  /** All-time downloads for this exact artifact. */
  count: number;
}

export interface TierRollup {
  tierId: string;
  name: string;
  total: number;
  artifacts: ArtifactPoint[];
}

export interface AnalyticsSummary {
  mode: AnalyticsMode;
  seeded: boolean;
  generatedAt: string;
  rangeDays: number;
  kpis: RangeKpis;
  allTime: AllTimeTotals;
  series: SeriesPoint[];
  countries: CountryPoint[];
  /** In-range views without usable geolocation. */
  unmappedViews: number;
  paths: PathPoint[];
  artifacts: ArtifactPoint[];
  tiers: TierRollup[];
  recent: RecentEvent[];
}

export interface DownloadCounts {
  mode: AnalyticsMode;
  seeded: boolean;
  generatedAt: string;
  total: number;
  byArtifact: Record<string, number>;
  byTier: Record<string, number>;
}
