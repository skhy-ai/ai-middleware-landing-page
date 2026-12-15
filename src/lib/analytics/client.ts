import { useQuery } from "@tanstack/react-query";

import type { AnalyticsSummary, DownloadCounts } from "./types";

const isBrowser = typeof window !== "undefined";

export async function fetchJson<T>(input: string, init?: RequestInit): Promise<T> {
  const response = await fetch(input, {
    ...init,
    headers: { accept: "application/json", ...(init?.headers ?? {}) },
  });
  if (!response.ok) throw new Error(`analytics request failed (${response.status})`);
  return (await response.json()) as T;
}

export const downloadCountsQueryKey = ["analytics", "downloads"] as const;

export function useDownloadCounts() {
  return useQuery({
    queryKey: downloadCountsQueryKey,
    queryFn: () => fetchJson<DownloadCounts>("/api/analytics/downloads"),
    // Counts are decorative: never block SSR or hydration on them.
    enabled: isBrowser,
    staleTime: 60_000,
    refetchInterval: 60_000,
    retry: 1,
  });
}

export const summaryQueryKey = (days: number) => ["analytics", "summary", days] as const;

export function useAnalyticsSummary(days: number, options: { autoRefresh?: boolean } = {}) {
  const { autoRefresh = true } = options;

  return useQuery({
    queryKey: summaryQueryKey(days),
    queryFn: () => fetchJson<AnalyticsSummary>(`/api/analytics/summary?days=${days}`),
    enabled: isBrowser,
    staleTime: 60_000,
    refetchInterval: autoRefresh ? 60_000 : false,
    retry: 1,
  });
}
