import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { DownloadsPanel } from "@/components/stats/DownloadsPanel";
import type { ArtifactPoint, TierRollup } from "@/lib/analytics/types";

function artifact(overrides: Partial<ArtifactPoint> & { id: string }): ArtifactPoint {
  return {
    tierId: "core",
    os: "windows",
    format: "exe",
    label: "Setup Wizard (.exe)",
    version: "v0.2.0",
    available: true,
    count: 0,
    ...overrides,
  };
}

const TIERS: TierRollup[] = [
  {
    tierId: "core",
    name: "Core Bundle",
    total: 352,
    artifacts: [
      artifact({ id: "core.windows.exe", count: 320 }),
      artifact({
        id: "core.macos.pkg",
        os: "macos",
        format: "pkg",
        label: "macOS Installer (.pkg)",
        count: 20,
      }),
      artifact({
        id: "core.linux.deb",
        os: "linux",
        format: "deb",
        label: "Package (.deb)",
        count: 12,
        available: false,
      }),
    ],
  },
  {
    tierId: "tier0-cpu",
    name: "Tier 0 · CPU-Only",
    total: 48,
    artifacts: [artifact({ id: "tier0-cpu.windows.exe", count: 48 })],
  },
  {
    tierId: "wheel",
    name: "Python Distribution",
    total: 77,
    artifacts: [
      artifact({
        id: "wheel",
        tierId: "wheel",
        os: "any",
        format: "whl",
        label: "Python Wheel (.whl)",
        count: 77,
      }),
    ],
  },
];

describe("DownloadsPanel", () => {
  it("totals every artifact count exactly once", () => {
    const sum = TIERS.flatMap((tier) => tier.artifacts).reduce((acc, item) => acc + item.count, 0);
    const total = 352 + 48 + 77;
    expect(sum).toBe(total);

    render(
      <DownloadsPanel
        tiers={TIERS}
        total={total}
        generatedAt="2026-12-15T06:30:00.000Z"
        seeded={false}
        mode="blobs"
      />,
    );

    expect(screen.getByText("477")).toBeInTheDocument();
    expect(screen.getByText("all-time downloads")).toBeInTheDocument();
    expect(screen.getByText(/as of 15 Dec 2026/)).toBeInTheDocument();
    expect(screen.getByText(/live · blobs/)).toBeInTheDocument();
  });

  it("shows an individual count for every installer format", () => {
    render(
      <DownloadsPanel
        tiers={TIERS}
        total={477}
        generatedAt="2026-12-15T06:30:00.000Z"
        seeded={false}
        mode="blobs"
      />,
    );

    for (const [id, count] of [
      ["core.windows.exe", "320"],
      ["core.macos.pkg", "20"],
      ["core.linux.deb", "12"],
      ["wheel", "77"],
    ] as const) {
      const chip = screen.getByTitle(new RegExp(`^${id.replace(/\./g, "\\.")} ·`));
      expect(within(chip).getByText(count)).toBeInTheDocument();
    }
  });

  it("orders tiers by volume and scales bars against the leader", () => {
    render(
      <DownloadsPanel
        tiers={TIERS}
        total={477}
        generatedAt="2026-12-15T06:30:00.000Z"
        seeded={false}
        mode="blobs"
      />,
    );

    const headings = screen.getAllByRole("heading", { level: 3 }).map((node) => node.textContent);
    expect(headings).toEqual(["Core Bundle", "Python Distribution", "Tier 0 · CPU-Only"]);

    const bars = screen.getAllByRole("img", { name: /downloads, / });
    expect(bars[0]).toHaveAttribute(
      "aria-label",
      "Core Bundle: 352 downloads, 100% of the busiest tier",
    );
    expect(bars[1]).toHaveAttribute(
      "aria-label",
      "Python Distribution: 77 downloads, 22% of the busiest tier",
    );
  });

  it("flags formats whose latest build is still pending", () => {
    render(
      <DownloadsPanel
        tiers={TIERS}
        total={477}
        generatedAt="2026-12-15T06:30:00.000Z"
        seeded={false}
        mode="blobs"
      />,
    );

    expect(screen.getAllByLabelText("latest build pending")).toHaveLength(1);
  });

  it("renders a clean empty state at zero instead of NaN or blank rows", () => {
    const empty = TIERS.map((tier) => ({
      ...tier,
      total: 0,
      artifacts: tier.artifacts.map((item) => ({ ...item, count: 0 })),
    }));

    render(
      <DownloadsPanel
        tiers={empty}
        total={0}
        generatedAt="2026-12-15T06:30:00.000Z"
        seeded={false}
        mode="blobs"
      />,
    );

    expect(screen.getByText("No downloads recorded yet")).toBeInTheDocument();
    expect(screen.getByText(/Counts start at zero/)).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 3 })).toBeNull();
    expect(document.body.textContent).not.toContain("NaN");
  });

  it("labels development sample data", () => {
    render(
      <DownloadsPanel
        tiers={TIERS}
        total={477}
        generatedAt="2026-12-15T06:30:00.000Z"
        seeded
        mode="memory"
      />,
    );

    expect(screen.getByText(/sample data \(dev\)/)).toBeInTheDocument();
  });
});
