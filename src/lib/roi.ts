import { ROI_BENCHMARKS, type RoiTierBenchmark } from "@/data/middleware-data";

export type ExecutionMode = "local" | "freetoken_cloud" | "hybrid";

export interface RoiCalculationInput {
  tierId: RoiTierBenchmark["id"];
  executionMode: ExecutionMode;
  hoursPerDay: number;
  daysPerMonth: number;
}

export interface RoiCalculationResult {
  benchmark: RoiTierBenchmark;
  monthlyHours: number;
  standardCloudMonthlyCost: number;
  aiMiddlewareMonthlyCost: number;
  monthlySavings: number;
  annualSavings: number;
  savingsPercent: number;
  hourlySavings: number;
}

/** Computes 2026 ROI projections matching Vidur/AI Gateway SavingsTracker benchmarks. */
export function calculateRoi(input: RoiCalculationInput): RoiCalculationResult {
  const benchmark =
    ROI_BENCHMARKS.find((b) => b.id === input.tierId) ?? ROI_BENCHMARKS[1] ?? ROI_BENCHMARKS[0];
  if (!benchmark) {
    throw new Error("No ROI tier benchmarks configured.");
  }

  const clampedHours = Math.max(1, Math.min(24, input.hoursPerDay));
  const clampedDays = Math.max(1, Math.min(31, input.daysPerMonth));
  const monthlyHours = clampedHours * clampedDays;

  const standardCloudMonthlyCost = benchmark.standardCloudHourly * monthlyHours;

  let effectiveHourlyCost = 0;
  if (input.executionMode === "freetoken_cloud") {
    effectiveHourlyCost = benchmark.freetokenCloudHourly;
  } else if (input.executionMode === "hybrid") {
    // 70% local zero-marginal-cost + 30% FreeToken downsized cloud burst
    effectiveHourlyCost = benchmark.freetokenCloudHourly * 0.3;
  }

  const aiMiddlewareMonthlyCost = effectiveHourlyCost * monthlyHours;
  const monthlySavings = Math.max(0, standardCloudMonthlyCost - aiMiddlewareMonthlyCost);
  const annualSavings = monthlySavings * 12;
  const hourlySavings = Math.max(0, benchmark.standardCloudHourly - effectiveHourlyCost);
  const savingsPercent =
    standardCloudMonthlyCost > 0
      ? Math.round((monthlySavings / standardCloudMonthlyCost) * 100)
      : 0;

  return {
    benchmark,
    monthlyHours,
    standardCloudMonthlyCost,
    aiMiddlewareMonthlyCost,
    monthlySavings,
    annualSavings,
    savingsPercent,
    hourlySavings,
  };
}
