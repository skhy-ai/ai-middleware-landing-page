import type { AnalyticsBackend } from "./store";

export const ANALYTICS_STORE_NAME = "analytics";

/** Minimal structural view of the `@netlify/blobs` Store we rely on. */
interface BlobsStoreLike {
  getWithMetadata(
    key: string,
    options: { type: "json" },
  ): Promise<{ data?: unknown; etag?: string } | null>;
  setJSON(
    key: string,
    data: unknown,
    options: { onlyIfNew: true } | { onlyIfMatch: string },
  ): Promise<{ modified?: boolean } | undefined>;
  list(options: { prefix: string; paginate: true }): AsyncIterable<{ blobs?: unknown[] }>;
  deleteAll(): Promise<unknown>;
}

function readEnv(name: string): string | undefined {
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
    ?.env;
  return env?.[name];
}

/**
 * Resolves a fresh Blobs client, or `null` when no Blobs context is bound in
 * this invocation (local dev, tests, CI). `getStore` throws when the
 * environment has no site ID/token, so this doubles as a capability probe.
 *
 * A new client is resolved for EVERY operation on purpose: the runtime
 * injects the Blobs context (site ID + short-lived token) per invocation,
 * and a `Store` client captures that token at construction. Caching one
 * client per function isolate — the previous behaviour — meant its token
 * eventually expired mid-isolate, after which every read returned empty
 * and every write was silently dropped while the isolate stayed warm.
 *
 * Deployments may pin deterministic credentials with the
 * `NETLIFY_BLOBS_SITE_ID` / `NETLIFY_BLOBS_TOKEN` env vars; when both are
 * set they take precedence over the ambient per-invocation context.
 */
async function resolveStore(): Promise<BlobsStoreLike | null> {
  try {
    const { getStore } = await import("@netlify/blobs");
    const siteID = readEnv("NETLIFY_BLOBS_SITE_ID");
    const token = readEnv("NETLIFY_BLOBS_TOKEN");
    const store =
      siteID && token
        ? getStore({ name: ANALYTICS_STORE_NAME, consistency: "strong", siteID, token })
        : getStore({ name: ANALYTICS_STORE_NAME, consistency: "strong" });
    return store as unknown as BlobsStoreLike;
  } catch {
    return null;
  }
}

let lastErrorLogAt = 0;

/** Logs a Blobs failure at most once a minute so outages stay visible. */
function logBlobsError(operation: string, error: unknown): void {
  const now = Date.now();
  if (now - lastErrorLogAt < 60_000) return;
  lastErrorLogAt = now;
  console.error(`[analytics] blobs ${operation} failed`, error);
}

function normalizeListEntry(entry: unknown): string | null {
  if (typeof entry === "string") return entry;
  if (entry && typeof entry === "object" && "key" in entry) {
    const key = (entry as { key?: unknown }).key;
    return typeof key === "string" ? key : null;
  }
  return null;
}

/**
 * Netlify Blobs backend. Writes use `onlyIfNew`/`onlyIfMatch` so the shared
 * compare-and-swap loop can retry safely across concurrent function
 * isolates. Operation failures degrade to empty/false (logged) rather than
 * breaking page rendering, but are never silent.
 */
export async function createBlobsBackend(): Promise<AnalyticsBackend | null> {
  const probe = await resolveStore();
  if (!probe) return null;

  async function withStore<T>(
    operation: string,
    run: (store: BlobsStoreLike) => Promise<T>,
    fallback: T,
  ): Promise<T> {
    const store = await resolveStore();
    if (!store) {
      logBlobsError(operation, new Error("Netlify Blobs context unavailable"));
      return fallback;
    }

    try {
      return await run(store);
    } catch (error) {
      logBlobsError(operation, error);
      return fallback;
    }
  }

  return {
    mode: "blobs",
    getWithEtag: (key) =>
      withStore<{ data: unknown; etag: string } | null>(
        "get",
        async (store) => {
          const entry = await store.getWithMetadata(key, { type: "json" });
          if (!entry || typeof entry.data === "undefined") return null;
          return { data: entry.data, etag: entry.etag ?? "" };
        },
        null,
      ),
    setChecked: (key, data, conditions) =>
      withStore<boolean>(
        "set",
        async (store) => {
          const result = await store.setJSON(
            key,
            data,
            "onlyIfNew" in conditions ? { onlyIfNew: true } : { onlyIfMatch: conditions.etag },
          );
          return Boolean(result?.modified);
        },
        false,
      ),
    async listKeys(prefix) {
      const store = await resolveStore();
      if (!store) {
        logBlobsError("list", new Error("Netlify Blobs context unavailable"));
        return [];
      }

      const keys: string[] = [];
      try {
        for await (const page of store.list({ prefix, paginate: true })) {
          const blobs = Array.isArray(page?.blobs) ? page.blobs : [];
          for (const blob of blobs) {
            const key = normalizeListEntry(blob);
            if (key) keys.push(key);
          }
        }
      } catch (error) {
        logBlobsError("list", error);
      }
      return keys;
    },
    async deleteAll() {
      const store = await resolveStore();
      if (store) await store.deleteAll();
    },
  };
}
