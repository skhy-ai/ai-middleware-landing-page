import { useMemo, useState } from "react";
import { Calculator, TrendingDown, Server, Cpu } from "lucide-react";
import { ROI_BENCHMARKS, type RoiTierBenchmark } from "@/data/middleware-data";
import { calculateRoi, type ExecutionMode } from "@/lib/roi";

const EXECUTION_MODES: { id: ExecutionMode; label: string; desc: string }[] = [
  {
    id: "local",
    label: "Local Sovereign",
    desc: "$0.00/hr marginal GPU cost via FreeToken / MLX / OpenVINO",
  },
  {
    id: "hybrid",
    label: "Hybrid (70% Local / 30% Cloud)",
    desc: "Routine tasks local; burst to downsized FreeToken cloud",
  },
  {
    id: "freetoken_cloud",
    label: "FreeToken Cloud",
    desc: "Downsized 1x GPU + Host RAM instead of 8x H100/H200 clusters",
  },
];

function formatUsd(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function RoiCalculator() {
  const [tierId, setTierId] = useState<RoiTierBenchmark["id"]>("frontier_moe");
  const [executionMode, setExecutionMode] = useState<ExecutionMode>("local");
  const [hoursPerDay, setHoursPerDay] = useState<number>(8);
  const [daysPerMonth, setDaysPerMonth] = useState<number>(22);

  const result = useMemo(
    () => calculateRoi({ tierId, executionMode, hoursPerDay, daysPerMonth }),
    [tierId, executionMode, hoursPerDay, daysPerMonth],
  );

  return (
    <section id="roi" className="mx-auto max-w-6xl px-6 py-20 border-t border-border scroll-mt-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            2026 Infrastructure ROI Calculator
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Estimate your cloud vs. sovereign inference savings
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Grounded in AI Gateway&apos;s December 2026{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded-none">SavingsTracker</code>{" "}
            benchmarks. Compare standard multi-GPU cloud rentals against FreeToken hybrid CPU-GPU
            co-execution and local sovereign hardware.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-none border border-emerald-500/30 bg-emerald-50 px-3 py-1 font-mono text-xs font-medium text-emerald-800 self-start">
          <Calculator className="h-3.5 w-3.5" />
          Dec 2026 Pricing Model
        </span>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="lg:col-span-7 rounded-none border border-border bg-card p-6 space-y-6">
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              1. Model &amp; Workload Tier
            </span>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {ROI_BENCHMARKS.map((tier) => {
                const selected = tier.id === tierId;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setTierId(tier.id)}
                    aria-pressed={selected}
                    className={`text-left rounded-noneg border p-3.5 transition-colors ${
                      selected
                        ? "border-primary bg-accent/60 ring-1 ring-primary"
                        : "border-border bg-background hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-foreground">{tier.label}</span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-primary">
                      ${tier.standardCloudHourly.toFixed(2)}/hr std cloud · {tier.parameterRange}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground truncate">
                      {tier.apiReference}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              2. Execution Mode
            </span>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {EXECUTION_MODES.map((mode) => {
                const selected = mode.id === executionMode;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setExecutionMode(mode.id)}
                    aria-pressed={selected}
                    className={`text-left rounded-noneg border p-3 transition-colors ${
                      selected
                        ? "border-primary bg-accent/60 ring-1 ring-primary"
                        : "border-border bg-background hover:bg-muted/50"
                    }`}
                  >
                    <div className="text-xs font-semibold text-foreground">{mode.label}</div>
                    <p className="mt-1 text-[11px] text-muted-foreground leading-snug">
                      {mode.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 pt-2">
            <div>
              <div className="flex items-center justify-between text-xs font-medium mb-2">
                <label htmlFor="roi-hours">Active Hours / Day</label>
                <span className="font-mono font-semibold text-primary">{hoursPerDay} hrs</span>
              </div>
              <input
                id="roi-hours"
                type="range"
                min={1}
                max={24}
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-medium mb-2">
                <label htmlFor="roi-days">Active Days / Month</label>
                <span className="font-mono font-semibold text-primary">{daysPerMonth} days</span>
              </div>
              <input
                id="roi-days"
                type="range"
                min={1}
                max={31}
                value={daysPerMonth}
                onChange={(e) => setDaysPerMonth(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Output Summary */}
        <div className="lg:col-span-5 rounded-none border border-primary/30 bg-gradient-to-b from-accent/50 to-card p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Projected Net Savings
              </span>
              <span className="inline-flex items-center gap-1 rounded-none bg-emerald-600 px-2.5 py-0.5 font-mono text-xs font-semibold text-white">
                <TrendingDown className="h-3 w-3" />
                {result.savingsPercent}% saved
              </span>
            </div>

            <div>
              <div className="font-display text-4xl font-bold tracking-tight text-foreground">
                {formatUsd(result.monthlySavings)}
                <span className="text-base font-normal text-muted-foreground"> / month</span>
              </div>
              <p className="mt-1 font-mono text-sm font-semibold text-emerald-700">
                {formatUsd(result.annualSavings)} projected annual savings
              </p>
            </div>

            <div className="space-y-2.5 rounded-noneg border border-border bg-background/90 p-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-1.5">
                  <Server className="h-3.5 w-3.5 text-muted-foreground" />
                  Standard Cloud ({result.benchmark.standardCloudGpu})
                </span>
                <span className="font-mono font-semibold text-foreground">
                  {formatUsd(result.standardCloudMonthlyCost)}/mo
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5 text-primary" />
                  AI Middleware ({result.monthlyHours} hrs/mo)
                </span>
                <span className="font-mono font-semibold text-primary">
                  {formatUsd(result.aiMiddlewareMonthlyCost)}/mo
                </span>
              </div>
              <div className="border-t border-border pt-2 flex items-center justify-between">
                <span className="text-muted-foreground">FreeToken Downsized Hardware</span>
                <span className="font-mono text-[11px] text-foreground">
                  {result.benchmark.freetokenCloudGpu}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-noneg bg-muted/70 px-4 py-3 text-xs text-muted-foreground flex items-center justify-between gap-2">
            <span>Recommended Installer Bundle:</span>
            <code className="font-mono font-semibold text-foreground">
              {result.benchmark.recommendedTierBundle}
            </code>
          </div>
        </div>
      </div>
    </section>
  );
}
