import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { SeriesPoint } from "@/lib/analytics/types";
import { formatCount, shortDate } from "@/lib/format";

// Site tokens (see styles.css): primary sky, amber for the download series.
const VIEWS_COLOR = "#0284c7";
const DOWNLOADS_COLOR = "#d97706";

/** Daily views/downloads trend. Charts only mount on the client. */
export function TrafficChart({ series }: { series: SeriesPoint[] }) {
  const hasData = series.some((point) => point.views > 0 || point.downloads > 0);

  return (
    <div className="space-y-2">
      <div className="h-56 w-full">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={series} margin={{ top: 6, right: 8, bottom: 0, left: -18 }}>
              <defs>
                <linearGradient id="views-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={VIEWS_COLOR} stopOpacity={0.28} />
                  <stop offset="100%" stopColor={VIEWS_COLOR} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="2 4" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={shortDate}
                tick={{ fontSize: 10, fill: "#334155" }}
                tickLine={false}
                axisLine={{ stroke: "#e2e8f0" }}
                minTickGap={24}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "#334155" }}
                tickLine={false}
                axisLine={false}
                width={52}
                allowDecimals={false}
              />
              <Tooltip
                labelFormatter={(label: string) => shortDate(label)}
                formatter={(value: number, name: string) => [formatCount(value), name]}
                contentStyle={{
                  borderRadius: 0,
                  border: "1px solid #e2e8f0",
                  fontSize: 11,
                  fontFamily: "inherit",
                }}
              />
              <Area
                type="monotone"
                dataKey="views"
                name="Page views"
                stroke={VIEWS_COLOR}
                strokeWidth={1.5}
                fill="url(#views-fill)"
                isAnimationActive={false}
              />
              <Area
                type="monotone"
                dataKey="downloads"
                name="Downloads"
                stroke={DOWNLOADS_COLOR}
                strokeWidth={1.5}
                fill="none"
                dot={false}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center border border-dashed border-border text-xs text-muted-foreground">
            No traffic recorded in this period yet.
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 font-mono text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2" style={{ backgroundColor: VIEWS_COLOR }} aria-hidden="true" />
          Page views
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="h-2 w-2"
            style={{ backgroundColor: DOWNLOADS_COLOR }}
            aria-hidden="true"
          />
          Downloads
        </span>
      </div>

      <SeriesTable series={series} />
    </div>
  );
}

/** Text equivalent of the chart for screen readers and no-JS environments. */
function SeriesTable({ series }: { series: SeriesPoint[] }) {
  return (
    <div className="sr-only">
      <table>
        <caption>Daily page views and downloads</caption>
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Page views</th>
            <th scope="col">Downloads</th>
            <th scope="col">Unique visitors</th>
          </tr>
        </thead>
        <tbody>
          {series.map((point) => (
            <tr key={point.date}>
              <th scope="row">{shortDate(point.date)}</th>
              <td>{formatCount(point.views)}</td>
              <td>{formatCount(point.downloads)}</td>
              <td>{formatCount(point.uniqueVisitors)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
