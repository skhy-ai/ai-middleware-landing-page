import { emptyTotals } from "./aggregate";
import type { AnalyticsMode, DayStats, Totals } from "./types";

/**
 * Low-level key/value primitives. Two implementations exist: Netlify Blobs in
 * production and an in-memory map for local dev and tests. Everything above
 * this line is storage-agnostic.
 */
export type BackendConditions = { etag: string } | { onlyIfNew: true };

export interface AnalyticsBackend {
  readonly mode: AnalyticsMode;
  getWithEtag(key: string): Promise<{ data: unknown; etag: string } | null>;
  /** Returns true when the write was applied (i.e. the condition held). */
  setChecked(key: string, data: unknown, conditions: BackendConditions): Promise<boolean>;
  listKeys(prefix: string): Promise<string[]>;
  deleteAll(): Promise<void>;
}

export const TOTALS_KEY = "totals";
export const DAY_PREFIX = "day/";
export const SEEN_PREFIX = "seen/";

export const MAX_WRITE_ATTEMPTS = 10;

export function dayKey(date: string): string {
  return `${DAY_PREFIX}${date}`;
}

export function seenKey(date: string, visitorId: string): string {
  return `${SEEN_PREFIX}${date}/${visitorId}`;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function backoffMs(attempt: number): number {
  const base = Math.min(200, 10 * 2 ** attempt);
  return base + Math.random() * base;
}

/**
 * Compare-and-swap update loop shared by every backend. Concurrent writers
 * re-read after a lost race and re-apply `mutate`, so increments are never
 * silently dropped. `mutate` returning `null` aborts without writing.
 */
export async function casUpdate<T>(
  backend: AnalyticsBackend,
  key: string,
  initial: () => T,
  mutate: (current: T) => T | null,
  options: { maxAttempts?: number } = {},
): Promise<T | null> {
  const maxAttempts = options.maxAttempts ?? MAX_WRITE_ATTEMPTS;

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const existing = await backend.getWithEtag(key);
    const base = (existing?.data as T | undefined) ?? initial();
    const next = mutate(base);

    if (next === null) return null;

    const applied = await backend.setChecked(
      key,
      next,
      existing ? { etag: existing.etag } : { onlyIfNew: true },
    );

    if (applied) return next;

    // Another writer won the race; back off briefly and re-apply.
    if (attempt < maxAttempts - 1) await sleep(backoffMs(attempt));
  }

  throw new Error(`analytics: write conflict on "${key}" after ${maxAttempts} attempts`);
}

/** Atomic "first time this visitor is seen today" marker. */
export async function claimOnce(backend: AnalyticsBackend, key: string): Promise<boolean> {
  return backend.setChecked(key, "1", { onlyIfNew: true });
}

export async function readJson<T>(backend: AnalyticsBackend, key: string): Promise<T | null> {
  const entry = await backend.getWithEtag(key);
  return (entry?.data as T | undefined) ?? null;
}

export async function readManyJson<T>(
  backend: AnalyticsBackend,
  keys: string[],
): Promise<(T | null)[]> {
  return Promise.all(keys.map((key) => readJson<T>(backend, key)));
}

export interface AnalyticsStore {
  readonly mode: AnalyticsMode;
  readonly seeded: boolean;
  /** Apply a mutation to one document atomically. */
  update<T>(key: string, initial: () => T, mutate: (current: T) => T | null): Promise<T | null>;
  claim(key: string): Promise<boolean>;
  read<T>(key: string): Promise<T | null>;
  readMany<T>(keys: string[]): Promise<(T | null)[]>;
  listKeys(prefix: string): Promise<string[]>;
  reset(): Promise<void>;
  readTotals(): Promise<Totals>;
  readDays(dates: string[]): Promise<(DayStats | null)[]>;
}

export function createAnalyticsStore(
  backend: AnalyticsBackend,
  options: { seeded?: boolean } = {},
): AnalyticsStore {
  return {
    mode: backend.mode,
    seeded: options.seeded ?? false,
    update: (key, initial, mutate) => casUpdate(backend, key, initial, mutate),
    claim: (key) => claimOnce(backend, key),
    read: (key) => readJson(backend, key),
    readMany: (keys) => readManyJson(backend, keys),
    listKeys: (prefix) => backend.listKeys(prefix),
    reset: () => backend.deleteAll(),
    readTotals: async () => (await readJson<Totals>(backend, TOTALS_KEY)) ?? emptyTotals(),
    readDays: (dates) => readManyJson<DayStats>(backend, dates.map(dayKey)),
  };
}

/** In-memory backend used for local development, tests and as a fallback. */
export function createMemoryBackend(): AnalyticsBackend {
  const map = new Map<string, { data: unknown; etag: string }>();
  let counter = 0;

  const nextEtag = () => {
    counter += 1;
    return `mem-${counter}`;
  };

  return {
    mode: "memory",
    async getWithEtag(key) {
      const entry = map.get(key);
      return entry ? { data: entry.data, etag: entry.etag } : null;
    },
    async setChecked(key, data, conditions) {
      const existing = map.get(key);

      if ("onlyIfNew" in conditions) {
        if (existing) return false;
      } else if (!existing || existing.etag !== conditions.etag) {
        return false;
      }

      map.set(key, { data, etag: nextEtag() });
      return true;
    },
    async listKeys(prefix) {
      return [...map.keys()].filter((key) => key.startsWith(prefix)).sort();
    },
    async deleteAll() {
      map.clear();
    },
  };
}
