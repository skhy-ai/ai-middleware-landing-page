import { BarChart3, Download } from "lucide-react";
import { useMemo } from "react";

import type { AnalyticsMode, TierRollup } from "@/lib/analytics/types";
import { formatCount, formatPercent, timestampLabel } from "@/lib/format";

const OS_LABEL: Record<string, string> = {
  windows: "Win",
  macos: "macOS",
  linux: "Linux",
  any: "Any",
};

/**
 * Per-installer download breakdown, one row per tier: total, share bar against
 * the busiest tier, and the individual count for every format/OS artifact —
 * the "individual downloads of each installer" view.
 */
export function DownloadsPanel({
  tiers,
  total,
  generatedAt,
  seeded,
  mode,
}: {
  tiers: TierRollup[];
  total: number;
  generatedAt: string;
  seeded: boolean;
  mode: AnalyticsMode;
}) {
  const rows = useMemo(
    () => [...tiers].sort((a, b) => b.total - a.total || a.name.localeCompare(b.name)),
    [tiers],
  );
  const maxTierTotal = rows.reduce((max, row) => Math.max(max, row.total), 0);
  const isEmpty = total === 0;

  return (
    <section className="rounded-none border border-border bg-card">
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-border px-5 py-4">
        <div>
          <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            <Download className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Installer downloads
          </p>
          <p className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold tabular-nums text-foreground">
              {formatCount(total)}
            </span>
            <span className="text-sm text-muted-foreground">all-time downloads</span>
          </p>
        </div>
        <div className="text-right font-mono text-[11px] leading-relaxed text-muted-foreground">
          <p>as of {timestampLabel(generatedAt)} UTC</p>
          <p
            className={
              seeded
                ? "text-amber-600 dark:text-amber-400"
                : "text-emerald-600 dark:text-emerald-400"
            }
          >
            {seeded ? "○ sample data (dev)" : `● live · ${mode}`}
          </p>
        </div>
      </header>

      {isEmpty ? (
        <div className="px-5 py-10 text-center">
          <p className="text-sm font-medium text-foreground">No downloads recorded yet</p>
          <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">
            Counts start at zero. The first tracked installer click appears here within a minute —
            no historical baselines are imported.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {rows.map((tier) => (
            <TierRow key={tier.tierId} tier={tier} maxTierTotal={maxTierTotal} />
          ))}
        </ul>
      )}

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-5 py-3 font-mono text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
          Bars are relative to the busiest tier
        </span>
        <span>
          {formatCount(rows.length)} tiers ·{" "}
          {formatCount(rows.reduce((sum, row) => sum + row.artifacts.length, 0))} artifacts
        </span>
      </footer>
    </section>
  );
}

function TierRow({ tier, maxTierTotal }: { tier: TierRollup; maxTierTotal: number }) {
  const share = maxTierTotal > 0 ? tier.total / maxTierTotal : 0;
  const osList = [
    ...new Set(tier.artifacts.map((artifact) => OS_LABEL[artifact.os] ?? artifact.os)),
  ];

  return (
    <li className="px-5 py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
          <h3 className="text-sm font-semibold text-foreground">{tier.name}</h3>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {osList.join(" · ")}
          </span>
        </div>
        <div className="flex items-baseline gap-2 font-mono text-xs tabular-nums">
          <span className="font-semibold text-foreground">{formatCount(tier.total)}</span>
          <span className="text-muted-foreground">{formatPercent(share)}</span>
        </div>
      </div>

      <div
        className="mt-2 h-1.5 w-full bg-muted"
        role="img"
        aria-label={`${tier.name}: ${formatCount(tier.total)} downloads, ${formatPercent(share)} of the busiest tier`}
      >
        <div
          className="h-full bg-primary transition-[width]"
          style={{ width: `${Math.max(share > 0 ? 1.5 : 0, share * 100)}%` }}
        />
      </div>

      <ul className="mt-2.5 flex flex-wrap gap-1.5">
        {tier.artifacts.map((artifact) => (
          <li
            key={artifact.id}
            className={`inline-flex items-center gap-1.5 rounded-none border px-2 py-0.5 font-mono text-[10px] ${
              artifact.count > 0
                ? "border-border bg-secondary text-foreground"
                : "border-border/60 bg-background text-muted-foreground"
            }`}
            title={`${artifact.id} · ${artifact.version}${artifact.available ? "" : " · latest build pending"}`}
          >
            <span className="uppercase tracking-wider text-muted-foreground">
              {OS_LABEL[artifact.os] ?? artifact.os}
            </span>
            <span>{artifact.label}</span>
            <span className="font-semibold tabular-nums text-foreground">
              {formatCount(artifact.count)}
            </span>
            {artifact.available ? null : (
              <span
                className="text-amber-600 dark:text-amber-400"
                aria-label="latest build pending"
              >
                ●
              </span>
            )}
          </li>
        ))}
      </ul>
    </li>
  );
}
