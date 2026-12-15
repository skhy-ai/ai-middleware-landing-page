import { useEffect, useMemo, useState } from "react";

import type { WorldTopology } from "@/data/world-topology-types";
import type { CountryPoint } from "@/lib/analytics/types";
import { countryFlag, formatCount, formatPercent } from "@/lib/format";

import {
  buildBubbles,
  buildLandPath,
  bubbleLegendSteps,
  MAP_HEIGHT,
  MAP_WIDTH,
  type Bubble,
  type BubbleMetric,
} from "./world-map-geo";
import { loadWorldTopology } from "./world-map-topology";

/**
 * Visitor map: bundled Natural Earth outline + bubbles sized by traffic.
 * No tiles, no API keys, no network requests at runtime — the coastline data is
 * a lazily imported module of the app's own bundle.
 */
export function WorldMap({
  countries,
  unmappedViews,
  className = "",
}: {
  countries: CountryPoint[];
  unmappedViews: number;
  className?: string;
}) {
  const [topology, setTopology] = useState<WorldTopology | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [metric, setMetric] = useState<BubbleMetric>("views");
  const [activeCode, setActiveCode] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    loadWorldTopology()
      .then((data) => {
        if (!cancelled) setTopology(data);
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const landPath = useMemo(() => (topology ? buildLandPath(topology) : ""), [topology]);
  const bubbles = useMemo(() => buildBubbles(countries, metric), [countries, metric]);
  const maxValue = useMemo(
    () =>
      countries.reduce(
        (max, country) => Math.max(max, metric === "views" ? country.views : country.downloads),
        0,
      ),
    [countries, metric],
  );
  const legend = useMemo(() => bubbleLegendSteps(maxValue), [maxValue]);

  const active = bubbles.find((bubble) => bubble.code === activeCode) ?? null;
  const hasData = bubbles.length > 0;

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          Visitor locations
        </p>
        <div
          role="group"
          aria-label="Map metric"
          className="inline-flex rounded-none border border-border"
        >
          {(
            [
              ["views", "Page views"],
              ["downloads", "Downloads"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={metric === value}
              onClick={() => setMetric(value)}
              className={`px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                metric === value
                  ? "bg-primary text-primary-foreground"
                  : "bg-background text-muted-foreground hover:bg-muted"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-none border border-border bg-secondary/40">
        {loadFailed ? (
          <div className="flex h-48 items-center justify-center px-4 text-center text-xs text-muted-foreground">
            The map outline could not be loaded. Country totals are listed below.
          </div>
        ) : (
          <>
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              role="img"
              aria-label={`World map of visitor locations by ${metric}`}
              className="block h-auto w-full"
            >
              <rect
                x={0}
                y={0}
                width={MAP_WIDTH}
                height={MAP_HEIGHT}
                className="fill-background"
                aria-hidden="true"
              />
              {landPath ? (
                <path
                  d={landPath}
                  className="fill-muted stroke-border"
                  strokeWidth={0.6}
                  strokeLinejoin="round"
                  aria-hidden="true"
                />
              ) : (
                <text
                  x={MAP_WIDTH / 2}
                  y={MAP_HEIGHT / 2}
                  textAnchor="middle"
                  className="fill-muted-foreground text-[10px]"
                >
                  Loading map…
                </text>
              )}

              {bubbles.map((bubble) => (
                <BubbleMark
                  key={bubble.code}
                  bubble={bubble}
                  metric={metric}
                  active={activeCode === bubble.code}
                  onActivate={setActiveCode}
                />
              ))}
            </svg>

            {active ? <BubbleTooltip bubble={active} metric={metric} /> : null}

            {!hasData && topology ? (
              <p className="pointer-events-none absolute inset-x-0 bottom-2 text-center text-[11px] text-muted-foreground">
                No {metric === "views" ? "page views" : "downloads"} with location data yet.
              </p>
            ) : null}
          </>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="uppercase tracking-wider">Bubbles</span>
          <svg viewBox="0 0 78 18" className="h-4 w-20" aria-hidden="true">
            {legend.map((step, index) => {
              const x = 10 + index * 28;
              return (
                <circle
                  key={step.value}
                  cx={x}
                  cy={9}
                  r={step.radius}
                  className="fill-primary/35 stroke-primary"
                  strokeWidth={0.75}
                />
              );
            })}
          </svg>
          <span>
            {legend.length
              ? `${formatCount(legend[0]!.value)} max · ${formatCount(legend[legend.length - 1]!.value)} min`
              : "no data"}
          </span>
        </div>
        <span>
          {formatCount(unmappedViews)} {unmappedViews === 1 ? "view" : "views"} without location
          data
        </span>
      </div>

      <RankedCountryTable countries={countries} metric={metric} />
    </div>
  );
}

function BubbleMark({
  bubble,
  metric,
  active,
  onActivate,
}: {
  bubble: Bubble;
  metric: BubbleMetric;
  active: boolean;
  onActivate: (code: string | null) => void;
}) {
  const label = `${bubble.name}: ${formatCount(bubble.views)} views, ${formatCount(
    bubble.downloads,
  )} downloads`;

  return (
    <g
      tabIndex={0}
      role="graphics-symbol"
      aria-label={label}
      className="cursor-pointer outline-none"
      onMouseEnter={() => onActivate(bubble.code)}
      onMouseLeave={() => onActivate(null)}
      onFocus={() => onActivate(bubble.code)}
      onBlur={() => onActivate(null)}
    >
      <circle
        cx={bubble.x}
        cy={bubble.y}
        r={bubble.radius}
        className={
          active
            ? "fill-primary/70 stroke-primary"
            : metric === "views"
              ? "fill-primary/40 stroke-primary"
              : "fill-accent-foreground/40 stroke-accent-foreground"
        }
        strokeWidth={0.75}
      />
      {active ? (
        <circle
          cx={bubble.x}
          cy={bubble.y}
          r={bubble.radius + 1.4}
          className="fill-none stroke-primary/60"
          strokeWidth={0.6}
        />
      ) : null}
    </g>
  );
}

function BubbleTooltip({ bubble, metric }: { bubble: Bubble; metric: BubbleMetric }) {
  const left = `${(bubble.x / MAP_WIDTH) * 100}%`;
  const top = `${(bubble.y / MAP_HEIGHT) * 100}%`;

  return (
    <div
      className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[120%] whitespace-nowrap rounded-none border border-border bg-card px-2.5 py-1.5 text-[11px] shadow-md"
      style={{ left, top }}
      role="presentation"
    >
      <p className="font-semibold text-foreground">
        <span aria-hidden="true">{countryFlag(bubble.code)}</span> {bubble.name}
      </p>
      <p className="font-mono text-muted-foreground">
        {formatCount(bubble.views)} views · {formatCount(bubble.downloads)} downloads ·{" "}
        {formatPercent(bubble.share)} of views
      </p>
      <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
        showing {metric}
      </p>
    </div>
  );
}

/** Screen-reader equivalent of the bubbles; also the only place with all rows. */
function RankedCountryTable({
  countries,
  metric,
}: {
  countries: CountryPoint[];
  metric: BubbleMetric;
}) {
  if (countries.length === 0) return null;

  return (
    <div className="sr-only">
      <table>
        <caption>Visitor locations ranked by {metric}</caption>
        <thead>
          <tr>
            <th scope="col">Country</th>
            <th scope="col">Page views</th>
            <th scope="col">Downloads</th>
            <th scope="col">Share of views</th>
          </tr>
        </thead>
        <tbody>
          {countries.map((country) => (
            <tr key={country.code}>
              <th scope="row">
                {country.name} ({country.code})
              </th>
              <td>{formatCount(country.views)}</td>
              <td>{formatCount(country.downloads)}</td>
              <td>{formatPercent(country.share)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
