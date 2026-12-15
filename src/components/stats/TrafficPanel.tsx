import { Activity, Download, Eye, Globe2, Users } from "lucide-react";

import type { AnalyticsSummary } from "@/lib/analytics/types";
import {
  countryFlag,
  formatCount,
  formatPercent,
  relativeTime,
  timestampLabel,
} from "@/lib/format";

import { KpiCard } from "./KpiCard";
import { TrafficChart } from "./TrafficChart";

/**
 * Traffic overview: KPI tiles, the daily trend, top pages, top countries and the
 * most recent events. Fed entirely by one summary payload so the numbers in
 * every panel agree.
 */
export function TrafficPanel({ summary, now }: { summary: AnalyticsSummary; now: number }) {
  const { kpis, allTime, series, paths, countries, recent, rangeDays, unmappedViews } = summary;
  const topPaths = paths.slice(0, 6);
  const topCountries = countries.slice(0, 6);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label={`Page views · ${rangeDays}d`}
          value={formatCount(kpis.views)}
          hint={`${formatCount(allTime.views)} since ${timestampLabel(allTime.since).split(",")[0]}`}
          icon={Eye}
          emphasise
        />
        <KpiCard
          label="Unique visitors"
          value={formatCount(kpis.uniqueVisitors)}
          hint="Daily-salted hash of IP + user agent"
          icon={Users}
        />
        <KpiCard
          label="Countries"
          value={formatCount(kpis.countries)}
          hint={`${formatCount(unmappedViews)} views without geo data`}
          icon={Globe2}
        />
        <KpiCard
          label={`Downloads · ${rangeDays}d`}
          value={formatCount(kpis.downloads)}
          hint={`${formatCount(allTime.downloads)} all-time`}
          icon={Download}
        />
      </div>

      <section className="rounded-none border border-border bg-card">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-3">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            Daily traffic · last {rangeDays} days
          </h2>
          <span className="font-mono text-[11px] text-muted-foreground">
            {formatCount(kpis.views)} views / {formatCount(kpis.downloads)} downloads
          </span>
        </header>
        <div className="px-4 py-4">
          <TrafficChart series={series} />
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <RankedList
          title="Top pages"
          emptyLabel="No page views in this period yet."
          rows={topPaths.map((path) => ({
            key: path.path,
            label: path.path,
            value: path.views,
            share: path.share,
          }))}
        />
        <RankedList
          title="Top countries"
          emptyLabel="No visitor locations in this period yet."
          rows={topCountries.map((country) => ({
            key: country.code,
            label: `${country.name} (${country.code})`,
            flag: countryFlag(country.code),
            value: country.views,
            share: country.share,
            secondary: `${formatCount(country.downloads)} downloads`,
          }))}
        />
      </div>

      <section className="rounded-none border border-border bg-card">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-3">
          <h2 className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            <Activity className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Recent activity
          </h2>
          <span className="font-mono text-[11px] text-muted-foreground">
            {formatCount(recent.length)} events
          </span>
        </header>
        {recent.length === 0 ? (
          <p className="px-5 py-6 text-xs text-muted-foreground">
            Nothing recorded yet. Page views and installer downloads appear here as they happen.
          </p>
        ) : (
          <ul className="divide-y divide-border/70">
            {recent.slice(0, 12).map((event) => (
              <li
                key={`${event.t}-${event.k}-${event.p}-${event.cc ?? ""}`}
                className="flex items-center justify-between gap-3 px-5 py-2 text-xs"
              >
                <span className="flex min-w-0 items-center gap-2">
                  {event.k === "view" ? (
                    <Eye className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                  ) : (
                    <Download className="h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
                  )}
                  <span className="truncate font-mono text-foreground">{event.p}</span>
                  {event.cc ? (
                    <span className="shrink-0 font-mono text-[10px] uppercase text-muted-foreground">
                      {countryFlag(event.cc)} {event.cc}
                    </span>
                  ) : (
                    <span className="shrink-0 font-mono text-[10px] uppercase text-muted-foreground">
                      — no geo
                    </span>
                  )}
                </span>
                <time
                  className="shrink-0 font-mono text-[10px] text-muted-foreground"
                  dateTime={new Date(event.t).toISOString()}
                  title={timestampLabel(event.t)}
                >
                  {relativeTime(event.t, now)}
                </time>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function RankedList({
  title,
  emptyLabel,
  rows,
}: {
  title: string;
  emptyLabel: string;
  rows: Array<{
    key: string;
    label: string;
    flag?: string;
    value: number;
    share: number;
    secondary?: string;
  }>;
}) {
  const max = rows.reduce((peak, row) => Math.max(peak, row.value), 0);

  return (
    <section className="rounded-none border border-border bg-card">
      <header className="border-b border-border px-5 py-3">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          {title}
        </h2>
      </header>
      {rows.length === 0 ? (
        <p className="px-5 py-6 text-xs text-muted-foreground">{emptyLabel}</p>
      ) : (
        <ol className="divide-y divide-border/70">
          {rows.map((row) => (
            <li key={row.key} className="px-5 py-2.5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="flex min-w-0 items-baseline gap-1.5">
                  {row.flag ? (
                    <span aria-hidden="true" className="text-sm">
                      {row.flag}
                    </span>
                  ) : null}
                  <span className="truncate font-mono text-xs text-foreground">{row.label}</span>
                </span>
                <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                  <span className="font-semibold text-foreground">{formatCount(row.value)}</span>{" "}
                  {formatPercent(row.share)}
                </span>
              </div>
              <div className="mt-1.5 h-1 w-full bg-muted">
                <div
                  className="h-full bg-primary/70"
                  style={{ width: `${max > 0 ? Math.max(2, (row.value / max) * 100) : 0}%` }}
                />
              </div>
              {row.secondary ? (
                <p className="mt-1 font-mono text-[10px] text-muted-foreground">{row.secondary}</p>
              ) : null}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
