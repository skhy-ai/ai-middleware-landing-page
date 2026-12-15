import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, RefreshCw, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { DownloadsPanel } from "@/components/stats/DownloadsPanel";
import { TrafficPanel } from "@/components/stats/TrafficPanel";
import { WorldMap } from "@/components/stats/WorldMap";
import { useAnalyticsSummary } from "@/lib/analytics/client";
import { relativeTime } from "@/lib/format";

export const Route = createFileRoute("/stats")({
  head: () => ({
    meta: [
      { title: "Live Traffic & Installer Downloads — AI Middleware" },
      {
        name: "description",
        content:
          "Live visitor traffic map and per-installer download counters for AI Middleware, updated every minute. Aggregated and anonymised — no cookies, no personal data.",
      },
      { property: "og:title", content: "Live Traffic & Installer Downloads — AI Middleware" },
      {
        property: "og:description",
        content:
          "Where AI Middleware visitors come from, which tiers they download, and how traffic trends over 7, 30 or 90 days.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aimiddleware.io/stats" },
    ],
    links: [{ rel: "canonical", href: "https://aimiddleware.io/stats" }],
  }),
  component: StatsPage,
});

const RANGES = [7, 30, 90] as const;

function StatsPage() {
  const [days, setDays] = useState<number>(30);
  const [autoRefresh, setAutoRefresh] = useState(true);
  // Query state is unknown during SSR; defer anything that mirrors it until after
  // hydration so the server HTML and the first client render agree.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { data, isPending, isError, error, refetch, isFetching, dataUpdatedAt } =
    useAnalyticsSummary(days, { autoRefresh });

  const refreshing = mounted && isFetching;
  const now = dataUpdatedAt || Date.now();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-6xl space-y-6 px-6 py-10">
        <header className="space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Live stats
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Traffic &amp; installer downloads
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Every page view and installer download on this site, aggregated on the server. Visitor
            locations come from the host&apos;s edge geo lookup; no cookies, no user IDs and no raw
            IP addresses are stored.
          </p>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-none border border-border bg-card px-4 py-3">
          <div
            role="group"
            aria-label="Reporting period"
            className="inline-flex rounded-none border border-border"
          >
            {RANGES.map((range) => (
              <button
                key={range}
                type="button"
                aria-pressed={days === range}
                onClick={() => setDays(range)}
                className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                  days === range
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:bg-muted"
                }`}
              >
                {range} days
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted-foreground">
            {data ? (
              <span
                className={`inline-flex items-center gap-1.5 rounded-none border px-2 py-1 ${
                  data.seeded
                    ? "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                    : "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${data.seeded ? "bg-amber-500" : "bg-emerald-500"}`}
                  aria-hidden="true"
                />
                {data.seeded ? "Sample data (dev)" : "Live"}
              </span>
            ) : null}

            <label className="inline-flex cursor-pointer items-center gap-1.5">
              <input
                type="checkbox"
                checked={autoRefresh}
                onChange={(event) => setAutoRefresh(event.target.checked)}
                className="h-3 w-3 accent-[#0284c7]"
              />
              auto-refresh
            </label>

            <button
              type="button"
              onClick={() => void refetch()}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-none border border-border bg-background px-2 py-1 font-semibold text-foreground transition-colors hover:bg-muted disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3 w-3 ${refreshing ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              refresh
            </button>

            {data ? (
              <span title={data.generatedAt}>
                updated {relativeTime(Date.parse(data.generatedAt), now)}
              </span>
            ) : null}
          </div>
        </div>

        {isError ? (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-none border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm"
          >
            <span className="inline-flex items-center gap-2 text-red-700 dark:text-red-400">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              Stats are unavailable right now (
              {error instanceof Error ? error.message : "unknown error"}).
            </span>
            <button
              type="button"
              onClick={() => void refetch()}
              className="rounded-none border border-border bg-background px-3 py-1 text-xs font-semibold text-foreground hover:bg-muted"
            >
              Try again
            </button>
          </div>
        ) : null}

        {isPending ? (
          <StatsSkeleton />
        ) : data ? (
          <>
            <DownloadsPanel
              tiers={data.tiers}
              total={data.allTime.downloads}
              generatedAt={data.generatedAt}
              seeded={data.seeded}
              mode={data.mode}
            />

            <section className="rounded-none border border-border bg-card px-5 py-4">
              <WorldMap countries={data.countries} unmappedViews={data.unmappedViews} />
            </section>

            <TrafficPanel summary={data} now={now} />
          </>
        ) : null}

        <p className="flex items-start gap-2 border-t border-border pt-4 text-[11px] leading-relaxed text-muted-foreground">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
          <span>
            Privacy: we count page views and installer downloads only. Visitors are identified by a
            hash of IP + user agent salted with the current date, so counts can be de-duplicated
            within a day and never resolve to a person. Do&nbsp;Not&nbsp;Track and Global Privacy
            Control are honoured, and bot/prefetch traffic is excluded. Contact{" "}
            <a href="mailto:contact@aimiddleware.io" className="underline hover:text-foreground">
              contact@aimiddleware.io
            </a>{" "}
            for removal requests.
          </span>
        </p>
      </main>
      <Footer />
    </div>
  );
}

function StatsSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading statistics…</span>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className="h-20 animate-pulse rounded-none border border-border bg-muted/60"
          />
        ))}
      </div>
      <div className="h-56 animate-pulse rounded-none border border-border bg-muted/50" />
      <div className="h-64 animate-pulse rounded-none border border-border bg-muted/40" />
    </div>
  );
}
