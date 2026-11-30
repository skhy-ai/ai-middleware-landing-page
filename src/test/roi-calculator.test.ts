import { describe, expect, it } from "vitest";
import { calculateRoi } from "@/lib/roi";

describe("2026 ROI calculator", () => {
  it("computes 100% savings for local sovereign execution", () => {
    const result = calculateRoi({
      tierId: "frontier_moe",
      executionMode: "local",
      hoursPerDay: 8,
      daysPerMonth: 22,
    });

    expect(result.monthlyHours).toBe(176);
    expect(result.standardCloudMonthlyCost).toBe(3520);
    expect(result.aiMiddlewareMonthlyCost).toBe(0);
    expect(result.monthlySavings).toBe(3520);
    expect(result.annualSavings).toBe(42240);
    expect(result.savingsPercent).toBe(100);
  });

  it("computes downsized FreeToken cloud savings for frontier_pro", () => {
    const result = calculateRoi({
      tierId: "frontier_pro",
      executionMode: "freetoken_cloud",
      hoursPerDay: 10,
      daysPerMonth: 30,
    });

    expect(result.monthlyHours).toBe(300);
    expect(result.standardCloudMonthlyCost).toBe(7200);
    expect(result.aiMiddlewareMonthlyCost).toBe(1050);
    expect(result.monthlySavings).toBe(6150);
    expect(result.savingsPercent).toBe(85);
  });
});
