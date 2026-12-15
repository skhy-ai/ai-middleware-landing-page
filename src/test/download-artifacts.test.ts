import { describe, expect, it } from "vitest";

import {
  DOWNLOAD_ARTIFACTS,
  getArtifactsForTierOs,
  getDownloadArtifact,
  getDownloadArtifactsByTier,
  trackedDownloadUrl,
} from "@/data/download-artifacts";
import { INSTALLER_TIERS, isLatestInstallerAvailable, type OsKey } from "@/data/middleware-data";

const LFS = "https://media.githubusercontent.com/media/skhy-ai/ai-middleware-landing-page/main";

describe("download artifact catalog", () => {
  it("covers every supported tier/OS/format combination exactly once", () => {
    expect(DOWNLOAD_ARTIFACTS).toHaveLength(40);

    const expected = [
      ...INSTALLER_TIERS.flatMap((tier) => [
        ...(tier.supportedOs.includes("windows")
          ? [`${tier.id}.windows.exe`, `${tier.id}.windows.bat`]
          : []),
        ...(tier.supportedOs.includes("macos")
          ? [`${tier.id}.macos.pkg`, `${tier.id}.macos.binary`, `${tier.id}.macos.sh`]
          : []),
        ...(tier.supportedOs.includes("linux")
          ? [
              `${tier.id}.linux.binary`,
              `${tier.id}.linux.deb`,
              `${tier.id}.linux.tar.gz`,
              `${tier.id}.linux.sh`,
            ]
          : []),
      ]),
      "wheel",
    ];

    expect(DOWNLOAD_ARTIFACTS.map((item) => item.id).sort()).toEqual(expected.sort());
    expect(new Set(DOWNLOAD_ARTIFACTS.map((item) => item.id)).size).toBe(40);
  });

  it("keeps the exact URLs the installer section used", () => {
    const byId = new Map(DOWNLOAD_ARTIFACTS.map((item) => [item.id, item]));

    expect(byId.get("core.windows.exe")?.url).toBe(
      `${LFS}/public/downloads/installers/windows/aimiddleware-core-cli-setup-x64-0.2.0.exe`,
    );
    expect(byId.get("core.macos.pkg")?.url).toBe(
      `${LFS}/public/downloads/installers/macos/aimiddleware-core-macos-arm64-0.2.0.pkg`,
    );
    expect(byId.get("core.macos.binary")?.url).toBe(
      `${LFS}/public/downloads/cli/aimiddleware-macos-arm64`,
    );
    expect(byId.get("tier4-apple-mlx.macos.binary")?.url).toBe(
      `${LFS}/public/downloads/cli/tier4-apple-mlx/aimiddleware-tier4-apple-mlx-macos-arm64`,
    );
    expect(byId.get("core.linux.binary")?.url).toBe(
      `${LFS}/public/downloads/cli/aimiddleware-linux-x86_64`,
    );
    expect(byId.get("tier2-3-freetoken.linux.deb")?.url).toBe(
      `${LFS}/public/downloads/installers/linux/aimiddleware-tier2-3-freetoken-linux-amd64-0.2.0.deb`,
    );
    expect(byId.get("tier2-3-freetoken.linux.tar.gz")?.url).toBe(
      `${LFS}/public/downloads/installers/linux/aimiddleware-tier2-3-freetoken-linux-x86_64-0.2.0.tar.gz`,
    );
    expect(byId.get("tier0-cpu.windows.bat")?.url).toBe(
      "/downloads/tiers/tier0-cpu/install_tier0-cpu.bat",
    );
    expect(byId.get("wheel")?.url).toBe("/downloads/dist/ai_middleware-0.2.0-py3-none-any.whl");
  });

  it("mirrors the latest-build availability gate, keeping scripts on", () => {
    for (const item of DOWNLOAD_ARTIFACTS) {
      if (item.tierId === "wheel" || item.format === "sh" || item.format === "bat") {
        expect(item.available).toBe(true);
        continue;
      }
      expect(item.available).toBe(isLatestInstallerAvailable(item.tierId, item.os as OsKey));
    }

    expect(getDownloadArtifact("tier1-edge-gpu.linux.deb")?.available).toBe(false);
    expect(getDownloadArtifact("tier1-edge-gpu.linux.sh")?.available).toBe(true);
    expect(getDownloadArtifact("tier4-apple-mlx.macos.pkg")?.available).toBe(true);
    expect(getDownloadArtifact("tier4-apple-mlx.windows.exe")).toBeUndefined();
  });

  it("builds safe same-origin tracking URLs and grouped views", () => {
    expect(trackedDownloadUrl("core.windows.exe")).toBe("/api/download/core.windows.exe");
    expect(trackedDownloadUrl("tier2-3-freetoken.linux.tar.gz")).toBe(
      "/api/download/tier2-3-freetoken.linux.tar.gz",
    );

    expect(getArtifactsForTierOs("core", "macos").map((item) => item.format)).toEqual([
      "pkg",
      "binary",
      "sh",
    ]);

    const groups = getDownloadArtifactsByTier();
    expect(groups).toHaveLength(INSTALLER_TIERS.length + 1);
    expect(groups.at(-1)?.tierId).toBe("wheel");
    expect(groups.reduce((sum, group) => sum + group.artifacts.length, 0)).toBe(40);
  });

  it("flags external URLs so redirects are absolute where needed", () => {
    for (const item of DOWNLOAD_ARTIFACTS) {
      expect(item.external).toBe(item.url.startsWith("https://"));
    }
    expect(getDownloadArtifact("wheel")?.external).toBe(false);
  });
});
