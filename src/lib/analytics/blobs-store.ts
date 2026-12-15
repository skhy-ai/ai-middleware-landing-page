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

/**
 * Resolves the site-wide Blobs store, or `null` when running outside Netlify
 * (local dev, tests, CI). `getStore` throws synchronously without a Blobs
 * context, so this is a cheap capability probe with no network call.
 */
async function resolveStore(): Promise<BlobsStoreLike | null> {
  try {
    const { getStore } = await import("@netlify/blobs");
    // Strong consistency: summaries must reflect writes from other isolates,
    // and conditional writes require an accurate ETag.
    const store = getStore({ name: ANALYTICS_STORE_NAME, consistency: "strong" });
    return store as unknown as BlobsStoreLike;
  } catch {
    return null;
  }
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
 * Netlify Blobs backend. Writes use `onlyIfMatch`/`onlyIfNew` so the shared
 * compare-and-swap loop can retry safely across concurrent function isolates.
 */
export async function createBlobsBackend(): Promise<AnalyticsBackend | null> {
  const store = await resolveStore();
  if (!store) return null;

  return {
    mode: "blobs",
    async getWithEtag(key) {
      try {
        const entry = await store.getWithMetadata(key, { type: "json" });
        if (!entry || typeof entry.data === "undefined") return null;
        return { data: entry.data, etag: entry.etag ?? "" };
      } catch {
        return null;
      }
    },
    async setChecked(key, data, conditions) {
      try {
        const result = await store.setJSON(
          key,
          data,
          "onlyIfNew" in conditions ? { onlyIfNew: true } : { onlyIfMatch: conditions.etag },
        );
        return Boolean(result?.modified);
      } catch {
        return false;
      }
    },
    async listKeys(prefix) {
      const keys: string[] = [];
      try {
        for await (const page of store.list({ prefix, paginate: true })) {
          const blobs = Array.isArray(page?.blobs) ? page.blobs : [];
          for (const blob of blobs) {
            const key = normalizeListEntry(blob);
            if (key) keys.push(key);
          }
        }
      } catch {
        return keys;
      }
      return keys;
    },
    async deleteAll() {
      await store.deleteAll();
    },
  };
}
