import { DOWNLOAD_ARTIFACTS, getDownloadArtifactsByTier } from "@/data/download-artifacts";

import type {
  AnalyticsEvent,
  AnalyticsMode,
  AnalyticsSummary,
  ArtifactPoint,
  CountryCounters,
  CountryPoint,
  DayStats,
  DownloadEvent,
  PathPoint,
  RecentEvent,
  SeriesPoint,
  TierRollup,
  Totals,
  ViewEvent,
} from "./types";

export const MAX_RECENT_EVENTS = 20;
export const MAX_TRACKED_PATHS = 200;
export const MAX_SUMMARY_RECENT = 25;

const DAY_MS = 24 * 60 * 60 * 1000;
const PATH_OVERFLOW_KEY = "__other__";

export function toDayKey(input: number | Date): string {
  const date = typeof input === "number" ? new Date(input) : input;
  return date.toISOString().slice(0, 10);
}

export function emptyDay(date: string): DayStats {
  return {
    date,
    views: 0,
    downloads: 0,
    uniqueVisitors: 0,
    countries: {},
    artifacts: {},
    paths: {},
    recent: [],
  };
}

export function emptyTotals(): Totals {
  return {
    views: 0,
    downloads: 0,
    uniqueVisitors: 0,
    artifacts: {},
    firstSeenAt: null,
    lastEventAt: null,
  };
}

function bump(counter: Record<string, number>, key: string): Record<string, number> {
  return { ...counter, [key]: (counter[key] ?? 0) + 1 };
}

function bumpCapped(
  counter: Record<string, number>,
  key: string,
  maxKeys: number,
): Record<string, number> {
  const target =
    counter[key] === undefined && Object.keys(counter).length >= maxKeys ? PATH_OVERFLOW_KEY : key;
  return bump(counter, target);
}

function bumpCountry(
  countries: Record<string, CountryCounters>,
  event: AnalyticsEvent,
  field: "views" | "downloads",
): Record<string, CountryCounters> {
  const code = event.geo.countryCode;
  if (!code) return countries;

  const previous = countries[code];
  const next: CountryCounters = {
    views: previous?.views ?? 0,
    downloads: previous?.downloads ?? 0,
    latitude: previous?.latitude ?? event.geo.latitude,
    longitude: previous?.longitude ?? event.geo.longitude,
    name: previous?.name ?? event.geo.countryName,
  };
  next[field] += 1;

  return { ...countries, [code]: next };
}

function recentEntry(event: AnalyticsEvent): RecentEvent {
  return {
    t: event.timestamp,
    k: event.kind,
    cc: event.geo.countryCode,
    city: event.geo.city,
    p: event.kind === "view" ? event.path : event.artifactId,
  };
}

export interface ApplyEventOptions {
  /** True only when the store saw this visitor for the first time today. */
  uniqueVisitor?: boolean;
}

export function applyEvent(
  day: DayStats,
  event: AnalyticsEvent,
  options: ApplyEventOptions = {},
): DayStats {
  return {
    date: day.date,
    views: day.views + (event.kind === "view" ? 1 : 0),
    downloads: day.downloads + (event.kind === "download" ? 1 : 0),
    uniqueVisitors: day.uniqueVisitors + (options.uniqueVisitor ? 1 : 0),
    countries: bumpCountry(day.countries, event, event.kind === "view" ? "views" : "downloads"),
    artifacts: event.kind === "download" ? bump(day.artifacts, event.artifactId) : day.artifacts,
    paths: event.kind === "view" ? bumpCapped(day.paths, event.path, MAX_TRACKED_PATHS) : day.paths,
    recent: [recentEntry(event), ...day.recent].slice(0, MAX_RECENT_EVENTS),
  };
}

export function applyView(day: DayStats, event: ViewEvent, options?: ApplyEventOptions): DayStats {
  return applyEvent(day, event, options);
}

export function applyDownload(
  day: DayStats,
  event: DownloadEvent,
  options?: ApplyEventOptions,
): DayStats {
  return applyEvent(day, event, options);
}

export function applyEventToTotals(
  totals: Totals,
  event: AnalyticsEvent,
  options: ApplyEventOptions = {},
): Totals {
  const at = new Date(event.timestamp).toISOString();
  return {
    views: totals.views + (event.kind === "view" ? 1 : 0),
    downloads: totals.downloads + (event.kind === "download" ? 1 : 0),
    uniqueVisitors: totals.uniqueVisitors + (options.uniqueVisitor ? 1 : 0),
    artifacts:
      event.kind === "download" ? bump(totals.artifacts, event.artifactId) : totals.artifacts,
    firstSeenAt: totals.firstSeenAt ?? at,
    lastEventAt: at,
  };
}

export interface SummarizeOptions {
  mode: AnalyticsMode;
  seeded: boolean;
  rangeDays: number;
  /** Unix epoch milliseconds; injectable for tests. */
  now?: number;
}

function ratio(part: number, whole: number): number {
  if (whole <= 0) return 0;
  return Math.round((part / whole) * 1000) / 1000;
}

function seriesFor(days: DayStats[], rangeDays: number, now: number): SeriesPoint[] {
  const byDate = new Map(days.map((day) => [day.date, day]));
  const series: SeriesPoint[] = [];

  for (let offset = rangeDays - 1; offset >= 0; offset -= 1) {
    const key = toDayKey(now - offset * DAY_MS);
    const day = byDate.get(key);
    series.push({
      date: key,
      views: day?.views ?? 0,
      downloads: day?.downloads ?? 0,
      uniqueVisitors: day?.uniqueVisitors ?? 0,
    });
  }

  return series;
}

function mergeCountries(days: DayStats[]): Record<string, CountryCounters> {
  const merged: Record<string, CountryCounters> = {};

  for (const day of days) {
    for (const [code, country] of Object.entries(day.countries)) {
      const previous = merged[code];
      merged[code] = {
        views: (previous?.views ?? 0) + country.views,
        downloads: (previous?.downloads ?? 0) + country.downloads,
        latitude: previous?.latitude ?? country.latitude,
        longitude: previous?.longitude ?? country.longitude,
        name: previous?.name ?? country.name,
      };
    }
  }

  return merged;
}

function mergePaths(days: DayStats[]): Record<string, number> {
  const merged: Record<string, number> = {};

  for (const day of days) {
    for (const [path, views] of Object.entries(day.paths)) {
      merged[path] = (merged[path] ?? 0) + views;
    }
  }

  return merged;
}

function artifactPoints(totals: Totals): ArtifactPoint[] {
  return DOWNLOAD_ARTIFACTS.map((artifact) => ({
    id: artifact.id,
    tierId: artifact.tierId,
    os: artifact.os,
    format: artifact.format,
    label: artifact.label,
    version: artifact.version,
    available: artifact.available,
    count: totals.artifacts[artifact.id] ?? 0,
  })).sort((a, b) => b.count - a.count || a.id.localeCompare(b.id));
}

function tierRollups(points: ArtifactPoint[]): TierRollup[] {
  const byId = new Map(points.map((point) => [point.id, point]));

  return getDownloadArtifactsByTier().map((group) => {
    const artifacts = group.artifacts
      .map((artifact) => byId.get(artifact.id))
      .filter((point): point is ArtifactPoint => Boolean(point))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

    return {
      tierId: group.tierId,
      name: group.name,
      total: artifacts.reduce((sum, point) => sum + point.count, 0),
      artifacts,
    };
  });
}

function recentFor(days: DayStats[]): RecentEvent[] {
  const seen = new Set<string>();
  const merged: RecentEvent[] = [];

  for (const day of days) {
    for (const entry of day.recent) {
      const key = `${entry.t}|${entry.k}|${entry.p}|${entry.cc ?? ""}`;
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push(entry);
    }
  }

  return merged.sort((a, b) => b.t - a.t).slice(0, MAX_SUMMARY_RECENT);
}

export function summarize(
  days: DayStats[],
  totals: Totals,
  options: SummarizeOptions,
): AnalyticsSummary {
  const now = options.now ?? Date.now();
  const rangeDays = options.rangeDays;
  const series = seriesFor(days, rangeDays, now);
  const rangeKeys = new Set(series.map((point) => point.date));
  const rangeDaysStats = days.filter((day) => rangeKeys.has(day.date));

  const views = series.reduce((sum, point) => sum + point.views, 0);
  const downloads = series.reduce((sum, point) => sum + point.downloads, 0);
  const uniqueVisitors = series.reduce((sum, point) => sum + point.uniqueVisitors, 0);

  const mergedCountries = mergeCountries(rangeDaysStats);
  const countries: CountryPoint[] = Object.entries(mergedCountries)
    .filter(([, country]) => country.views > 0 || country.downloads > 0)
    .map(([code, country]) => ({
      code,
      name: country.name ?? code,
      views: country.views,
      downloads: country.downloads,
      latitude: country.latitude,
      longitude: country.longitude,
      share: ratio(country.views, views),
    }))
    .sort((a, b) => b.views - a.views || b.downloads - a.downloads || a.code.localeCompare(b.code));

  const mappedViews = countries.reduce((sum, country) => sum + country.views, 0);

  const paths: PathPoint[] = Object.entries(mergePaths(rangeDaysStats))
    .map(([path, count]) => ({ path, views: count, share: ratio(count, views) }))
    .sort((a, b) => b.views - a.views || a.path.localeCompare(b.path))
    .slice(0, 12);

  const artifacts = artifactPoints(totals);

  return {
    mode: options.mode,
    seeded: options.seeded,
    generatedAt: new Date(now).toISOString(),
    rangeDays,
    kpis: {
      views,
      downloads,
      uniqueVisitors,
      countries: countries.length,
    },
    allTime: {
      views: totals.views,
      downloads: totals.downloads,
      uniqueVisitors: totals.uniqueVisitors,
      since: totals.firstSeenAt,
    },
    series,
    countries,
    unmappedViews: Math.max(0, views - mappedViews),
    paths,
    artifacts,
    tiers: tierRollups(artifacts),
    recent: recentFor(rangeDaysStats),
  };
}
