import { describe, expect, it } from "vitest";

import {
  INSTALLER_TIERS,
  isLatestInstallerAvailable,
  LATEST_INSTALLER_AVAILABILITY,
} from "@/data/middleware-data";

// Download buttons must be enabled only for tier/OS combos with a latest
// rebuilt v0.2.0 installer. Linux tier1/2-3/5-6 packages exceed the 2GB
// Release/LFS single-file limit and are pending split-part rebuilds.
describe("Latest installer availability gating", () => {
  it("enables every Windows tier with a rebuilt wizard", () => {
    for (const tierId of [
      "core",
      "tier0-cpu",
      "tier1-edge-gpu",
      "tier2-3-freetoken",
      "tier5-6-datacenter",
    ] as const) {
      expect(isLatestInstallerAvailable(tierId, "windows")).toBe(true);
    }
  });

  it("enables macOS core, tier0, and tier4 only", () => {
    expect(isLatestInstallerAvailable("core", "macos")).toBe(true);
    expect(isLatestInstallerAvailable("tier0-cpu", "macos")).toBe(true);
    expect(isLatestInstallerAvailable("tier4-apple-mlx", "macos")).toBe(true);
  });

  it("keeps Linux tier1/tier2-3/tier5-6 disabled until split-part rebuilds land", () => {
    expect(isLatestInstallerAvailable("core", "linux")).toBe(true);
    expect(isLatestInstallerAvailable("tier0-cpu", "linux")).toBe(true);
    expect(isLatestInstallerAvailable("tier1-edge-gpu", "linux")).toBe(false);
    expect(isLatestInstallerAvailable("tier2-3-freetoken", "linux")).toBe(false);
    expect(isLatestInstallerAvailable("tier5-6-datacenter", "linux")).toBe(false);
  });

  it("covers every tier and OS key exactly once", () => {
    expect(Object.keys(LATEST_INSTALLER_AVAILABILITY).sort()).toEqual(
      INSTALLER_TIERS.map((t) => t.id).sort(),
    );
    for (const tier of INSTALLER_TIERS) {
      expect(Object.keys(LATEST_INSTALLER_AVAILABILITY[tier.id]).sort()).toEqual([
        "linux",
        "macos",
        "windows",
      ]);
    }
  });
});
