import {
  applyDownload,
  applyEventToTotals,
  applyView,
  emptyDay,
  emptyTotals,
  toDayKey,
} from "./aggregate";
import type { DayStats, DeviceClass, Totals } from "./types";

const DAY_MS = 24 * 60 * 60 * 1000;

interface SeedCountry {
  code: string;
  name: string;
  city: string;
  latitude: number;
  longitude: number;
  weight: number;
}

const SEED_COUNTRIES: SeedCountry[] = [
  {
    code: "MY",
    name: "Malaysia",
    city: "Kuala Lumpur",
    latitude: 3.139,
    longitude: 101.6869,
    weight: 26,
  },
  {
    code: "US",
    name: "United States",
    city: "Ashburn",
    latitude: 39.0438,
    longitude: -77.4874,
    weight: 22,
  },
  {
    code: "DE",
    name: "Germany",
    city: "Frankfurt am Main",
    latitude: 50.1109,
    longitude: 8.6821,
    weight: 13,
  },
  {
    code: "IN",
    name: "India",
    city: "Bengaluru",
    latitude: 12.9716,
    longitude: 77.5946,
    weight: 11,
  },
  {
    code: "GB",
    name: "United Kingdom",
    city: "London",
    latitude: 51.5072,
    longitude: -0.1276,
    weight: 9,
  },
  {
    code: "SG",
    name: "Singapore",
    city: "Singapore",
    latitude: 1.3521,
    longitude: 103.8198,
    weight: 7,
  },
  { code: "JP", name: "Japan", city: "Tokyo", latitude: 35.6762, longitude: 139.6503, weight: 5 },
  {
    code: "BR",
    name: "Brazil",
    city: "São Paulo",
    latitude: -23.5505,
    longitude: -46.6333,
    weight: 4,
  },
  {
    code: "AU",
    name: "Australia",
    city: "Sydney",
    latitude: -33.8688,
    longitude: 151.2093,
    weight: 3,
  },
];

const SEED_PATHS = [
  { path: "/", weight: 46 },
  { path: "/tutorials", weight: 18 },
  { path: "/install", weight: 12 },
  { path: "/architecture", weight: 8 },
  { path: "/recipes", weight: 6 },
  { path: "/partner", weight: 4 },
  { path: "/benchmarks", weight: 3 },
];

const SEED_ARTIFACTS = [
  { id: "core.windows.exe", weight: 20 },
  { id: "core.macos.pkg", weight: 14 },
  { id: "core.linux.deb", weight: 12 },
  { id: "core.linux.tar.gz", weight: 8 },
  { id: "core.macos.binary", weight: 7 },
  { id: "core.linux.binary", weight: 6 },
  { id: "tier0-cpu.windows.exe", weight: 9 },
  { id: "tier0-cpu.linux.deb", weight: 6 },
  { id: "tier1-edge-gpu.windows.exe", weight: 5 },
  { id: "tier4-apple-mlx.macos.pkg", weight: 5 },
  { id: "tier2-3-freetoken.linux.tar.gz", weight: 4 },
  { id: "wheel", weight: 4 },
];

/** Deterministic PRNG (mulberry32) so sample data is stable across reloads. */
function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function pickWeighted<T extends { weight: number }>(items: T[], random: () => number): T {
  const total = items.reduce((sum, item) => sum + item.weight, 0);
  let threshold = random() * total;

  for (const item of items) {
    threshold -= item.weight;
    if (threshold <= 0) return item;
  }

  return items[items.length - 1]!;
}

export interface SeedOptions {
  /** Number of daily documents to generate (default 30). */
  days?: number;
  /** Unix epoch milliseconds; injectable for tests. */
  now?: number;
}

export interface SeedData {
  days: DayStats[];
  totals: Totals;
}

/**
 * Clearly-labelled sample analytics for local development only. Production
 * starts at zero; this never runs unless the app is in dev mode and the memory
 * backend is in use. The returned `seeded` flag drives the "Sample data" badge.
 */
export function createSeedData({ days = 30, now = Date.now() }: SeedOptions = {}): SeedData {
  const random = createRandom(0x5eed_1234);
  const result: DayStats[] = [];
  let totals = emptyTotals();

  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const dayStart = now - offset * DAY_MS;
    const date = toDayKey(dayStart);
    const weekday = new Date(dayStart).getUTCDay();
    // Mild weekly rhythm plus a gentle upward trend toward today.
    const rhythm = weekday === 0 || weekday === 6 ? 0.65 : 1;
    const trend = 0.75 + (days - offset) / (days * 2);
    const viewCount = Math.round((40 + random() * 55) * rhythm * trend);
    const downloadCount = Math.max(1, Math.round(viewCount * (0.09 + random() * 0.05)));

    let day = emptyDay(date);

    for (let index = 0; index < viewCount; index += 1) {
      const country = pickWeighted(SEED_COUNTRIES, random);
      const path = pickWeighted(SEED_PATHS, random);
      const device: DeviceClass = random() > 0.72 ? "mobile" : "desktop";
      const timestamp = dayStart - Math.floor(random() * 22 * 60 * 60 * 1000);

      const event = {
        kind: "view" as const,
        path: path.path,
        timestamp,
        visitorId: null,
        device,
        geo: {
          countryCode: country.code,
          countryName: country.name,
          city: country.city,
          latitude: country.latitude,
          longitude: country.longitude,
        },
      };

      const isNewVisitor = random() > 0.55;
      day = applyView(day, event, { uniqueVisitor: isNewVisitor });
      totals = applyEventToTotals(totals, event, { uniqueVisitor: isNewVisitor });
    }

    for (let index = 0; index < downloadCount; index += 1) {
      const country = pickWeighted(SEED_COUNTRIES, random);
      const artifact = pickWeighted(SEED_ARTIFACTS, random);
      const timestamp = dayStart - Math.floor(random() * 22 * 60 * 60 * 1000);

      const event = {
        kind: "download" as const,
        artifactId: artifact.id,
        timestamp,
        visitorId: null,
        device: random() > 0.5 ? ("desktop" as const) : ("mobile" as const),
        geo: {
          countryCode: country.code,
          countryName: country.name,
          city: country.city,
          latitude: country.latitude,
          longitude: country.longitude,
        },
      };

      day = applyDownload(day, event);
      totals = applyEventToTotals(totals, event);
    }

    result.push(day);
  }

  totals.firstSeenAt ??= new Date(now - (days - 1) * DAY_MS).toISOString();
  totals.lastEventAt ??= new Date(now).toISOString();

  return { days: result, totals };
}
