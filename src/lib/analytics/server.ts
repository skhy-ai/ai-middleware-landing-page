import {
  applyEvent,
  applyEventToTotals,
  emptyDay,
  emptyTotals,
  summarize,
  toDayKey,
} from "./aggregate";
import { createBlobsBackend } from "./blobs-store";
import { createSeedData } from "./seed";
import {
  createAnalyticsStore,
  createMemoryBackend,
  dayKey,
  seenKey,
  TOTALS_KEY,
  type AnalyticsStore,
} from "./store";
import type {
  AnalyticsEvent,
  AnalyticsSummary,
  DownloadCounts,
  DownloadEvent,
  Totals,
  ViewEvent,
} from "./types";

const DAY_MS = 24 * 60 * 60 * 1000;
const SUMMARY_TTL_MS = 60_000;

function readEnv(name: string): string | undefined {
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
    ?.env;
  return env?.[name];
}

export function isAnalyticsDisabled(): boolean {
  const flag = readEnv("ANALYTICS_DISABLED");
  return flag === "1" || flag === "true";
}

function isDevEnvironment(): boolean {
  return readEnv("NODE_ENV") === "development";
}

let storePromise: Promise<AnalyticsStore> | null = null;
let loggedFallback = false;

async function buildSeed(store: AnalyticsStore): Promise<void> {
  const { days, totals } = createSeedData();

  for (const day of days) {
    await store.update<DayStatsLike>(
      dayKey(day.date),
      () => day,
      (current) => current,
    );
  }
  await store.update<Totals>(
    TOTALS_KEY,
    () => totals,
    (current) => current,
  );
}

type DayStatsLike = ReturnType<typeof emptyDay>;

/**
 * Chooses the storage backend once per isolate: Netlify Blobs when a Netlify
 * function context is present, otherwise an in-memory store (local dev, tests).
 * In development the memory store is pre-filled with labelled sample data.
 */
export async function getAnalyticsStore(): Promise<AnalyticsStore> {
  if (!storePromise) {
    storePromise = (async () => {
      const blobs = await createBlobsBackend();
      if (blobs) return createAnalyticsStore(blobs);

      if (!loggedFallback) {
        loggedFallback = true;
        console.warn(
          "[analytics] Netlify Blobs context unavailable; using in-memory analytics store.",
        );
      }

      const store = createAnalyticsStore(createMemoryBackend(), { seeded: isDevEnvironment() });

      if (store.seeded) {
        try {
          await buildSeed(store);
        } catch (error) {
          console.warn("[analytics] failed to seed sample data", error);
        }
      }

      return store;
    })().catch((error) => {
      storePromise = null;
      throw error;
    });
  }

  return storePromise;
}

const summaryCache = new Map<string, { at: number; value: AnalyticsSummary }>();

export function invalidateSummaryCache(): void {
  summaryCache.clear();
}

function lastNDates(rangeDays: number, now: number): string[] {
  const dates: string[] = [];
  for (let offset = rangeDays - 1; offset >= 0; offset -= 1) {
    dates.push(toDayKey(now - offset * DAY_MS));
  }
  return dates;
}

/**
 * Persists one event: a daily aggregate document, the all-time totals and a
 * create-only marker for unique visitors. Never throws to the caller.
 */
async function persistEvent(store: AnalyticsStore, event: AnalyticsEvent): Promise<void> {
  const date = toDayKey(event.timestamp);
  let uniqueVisitor = false;

  if (event.visitorId) {
    uniqueVisitor = await store.claim(seenKey(date, event.visitorId));
  }

  const options = { uniqueVisitor };

  await store.update<DayStatsLike>(
    dayKey(date),
    () => emptyDay(date),
    (current) => applyEvent(current, event, options),
  );

  await store.update<Totals>(TOTALS_KEY, emptyTotals, (current) =>
    applyEventToTotals(current, event, options),
  );

  invalidateSummaryCache();
}

export async function recordViewEvent(event: ViewEvent): Promise<void> {
  if (isAnalyticsDisabled()) return;
  const store = await getAnalyticsStore();
  await persistEvent(store, event);
}

export async function recordDownloadEvent(event: DownloadEvent): Promise<void> {
  if (isAnalyticsDisabled()) return;
  const store = await getAnalyticsStore();
  await persistEvent(store, event);
}

function emptySummary(mode: AnalyticsSummary["mode"], rangeDays: number, now: number) {
  return summarize([], emptyTotals(), { mode, seeded: false, rangeDays, now });
}

/** Returns a summary; degrades to the last cached value or an empty payload. */
export async function getSummary(rangeDays: number): Promise<AnalyticsSummary> {
  const cacheKey = `summary:${rangeDays}`;
  const cached = summaryCache.get(cacheKey);
  const now = Date.now();

  if (cached && now - cached.at < SUMMARY_TTL_MS) return cached.value;

  try {
    const store = await getAnalyticsStore();
    const dates = lastNDates(rangeDays, now);
    const [totals, days] = await Promise.all([store.readTotals(), store.readDays(dates)]);

    const summary = summarize(
      days.filter((day): day is DayStatsLike => Boolean(day)),
      totals,
      { mode: store.mode, seeded: store.seeded, rangeDays, now },
    );

    summaryCache.set(cacheKey, { at: now, value: summary });
    return summary;
  } catch (error) {
    console.error("[analytics] summary read failed", error);
    if (cached) return cached.value;

    let mode: AnalyticsSummary["mode"] = "memory";
    try {
      mode = (await getAnalyticsStore()).mode;
    } catch {
      /* keep the memory default */
    }
    return emptySummary(mode, rangeDays, now);
  }
}

export async function getDownloadCounts(): Promise<DownloadCounts> {
  const now = Date.now();

  try {
    const store = await getAnalyticsStore();
    const totals = await store.readTotals();

    const byTier: Record<string, number> = {};
    for (const [artifactId, count] of Object.entries(totals.artifacts)) {
      const tierKey = artifactId === "wheel" ? "wheel" : (artifactId.split(".")[0] ?? artifactId);
      byTier[tierKey] = (byTier[tierKey] ?? 0) + count;
    }

    return {
      mode: store.mode,
      seeded: store.seeded,
      generatedAt: new Date(now).toISOString(),
      total: totals.downloads,
      byArtifact: { ...totals.artifacts },
      byTier,
    };
  } catch (error) {
    console.error("[analytics] download counts read failed", error);
    return {
      mode: "memory",
      seeded: false,
      generatedAt: new Date(now).toISOString(),
      total: 0,
      byArtifact: {},
      byTier: {},
    };
  }
}

type WaitUntil = (promise: Promise<unknown>) => void;
type GetContextFn = () => { waitUntil?: WaitUntil } | undefined | null;

let getContextPromise: Promise<GetContextFn | null> | undefined;

/** Cached ONLY at the module level: importing is cheap to reuse, contexts are not. */
function loadGetContext(): Promise<GetContextFn | null> {
  if (!getContextPromise) {
    getContextPromise = (async () => {
      try {
        // Loaded lazily so the module never enters a browser bundle and so a
        // missing Netlify context simply falls back to awaiting the write.
        const { getContext } = await import("@netlify/functions");
        return typeof getContext === "function" ? (getContext as GetContextFn) : null;
      } catch {
        return null;
      }
    })();
  }
  return getContextPromise;
}

/**
 * Resolves the CURRENT invocation's `waitUntil`. The result is deliberately
 * never cached: a Netlify context belongs to one invocation, and registering
 * background work on an earlier request's `waitUntil` can silently drop the
 * write when this invocation's isolate freezes after responding.
 */
async function resolveWaitUntil(): Promise<WaitUntil | null> {
  const legacyContext = (globalThis as { Netlify?: { context?: { waitUntil?: WaitUntil } } })
    .Netlify?.context;
  if (typeof legacyContext?.waitUntil === "function") {
    return legacyContext.waitUntil.bind(legacyContext);
  }

  const getContext = await loadGetContext();
  try {
    const context = getContext?.();
    return typeof context?.waitUntil === "function"
      ? (context.waitUntil as WaitUntil).bind(context)
      : null;
  } catch {
    return null;
  }
}

/**
 * Registers background work with Netlify's `waitUntil` so the response can be
 * sent before the Blobs write completes. Outside a function context (local dev,
 * tests) it awaits the task instead so no event is silently dropped.
 */
export async function runInBackground(task: () => Promise<unknown>): Promise<void> {
  const promise = task()
    .then(() => undefined)
    .catch((error) => {
      console.error("[analytics] background write failed", error);
    });

  const waitUntil = await resolveWaitUntil();
  if (waitUntil) {
    waitUntil(promise);
    return;
  }

  await promise;
}
