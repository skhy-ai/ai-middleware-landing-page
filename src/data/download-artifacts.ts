import {
  INSTALLER_TIERS,
  isLatestInstallerAvailable,
  WHEEL_DOWNLOAD_URL,
  type InstallerTier,
  type OsKey,
} from "./middleware-data";

// Single source of truth for every public download. The landing page renders
// these URLs (through the tracked redirect route) and the analytics API only
// accepts IDs from this catalog, so download counters and UI links can never
// drift apart.
export const INSTALLER_VERSION = "0.2.0";
export const INSTALLER_VERSION_LABEL = "v0.2.0";

// Landing LFS media URLs. Large binaries live in this repo under
// public/downloads and are pruned from the web build, so they are served via
// Git LFS media. The InstallersSection originally built these inline.
const LFS_MEDIA =
  "https://media.githubusercontent.com/media/skhy-ai/ai-middleware-landing-page/main/public/downloads";

export type DownloadFormat = "exe" | "bat" | "pkg" | "binary" | "deb" | "tar.gz" | "sh" | "whl";

export type DownloadOs = OsKey | "any";

export interface DownloadArtifact {
  /** Stable analytics key, e.g. "core.windows.exe" or "wheel". */
  id: string;
  tierId: InstallerTier["id"] | "wheel";
  os: DownloadOs;
  format: DownloadFormat;
  label: string;
  version: string;
  url: string;
  /** True when the file is served by GitHub/LFS instead of this origin. */
  external: boolean;
  /** Mirrors the installer availability gate; scripts and the wheel stay on. */
  available: boolean;
}

const FORMAT_ORDER: DownloadFormat[] = [
  "exe",
  "bat",
  "pkg",
  "binary",
  "deb",
  "tar.gz",
  "sh",
  "whl",
];

function windowsWizardUrl(tierId: InstallerTier["id"]): string {
  return `${LFS_MEDIA}/installers/windows/aimiddleware-${tierId}-cli-setup-x64-${INSTALLER_VERSION}.exe`;
}

function macosPkgUrl(tierId: InstallerTier["id"]): string {
  return `${LFS_MEDIA}/installers/macos/aimiddleware-${tierId}-macos-arm64-${INSTALLER_VERSION}.pkg`;
}

function macosBinaryUrl(tierId: InstallerTier["id"]): string {
  return tierId === "core"
    ? `${LFS_MEDIA}/cli/aimiddleware-macos-arm64`
    : `${LFS_MEDIA}/cli/${tierId}/aimiddleware-${tierId}-macos-arm64`;
}

function linuxBinaryUrl(tierId: InstallerTier["id"]): string {
  return tierId === "core"
    ? `${LFS_MEDIA}/cli/aimiddleware-linux-x86_64`
    : `${LFS_MEDIA}/cli/${tierId}/aimiddleware-${tierId}-linux-x86_64`;
}

function linuxDebUrl(tierId: InstallerTier["id"]): string {
  return `${LFS_MEDIA}/installers/linux/aimiddleware-${tierId}-linux-amd64-${INSTALLER_VERSION}.deb`;
}

function linuxTarUrl(tierId: InstallerTier["id"]): string {
  return `${LFS_MEDIA}/installers/linux/aimiddleware-${tierId}-linux-x86_64-${INSTALLER_VERSION}.tar.gz`;
}

function artifact(
  tier: InstallerTier,
  os: Exclude<DownloadOs, "any">,
  format: DownloadFormat,
  url: string,
  available: boolean,
  label: string,
): DownloadArtifact {
  return {
    id: `${tier.id}.${os}.${format}`,
    tierId: tier.id,
    os,
    format,
    label,
    version: INSTALLER_VERSION_LABEL,
    url,
    external: /^https?:\/\//i.test(url),
    available,
  };
}

function buildTierArtifacts(tier: InstallerTier): DownloadArtifact[] {
  const artifacts: DownloadArtifact[] = [];

  if (tier.supportedOs.includes("windows")) {
    const available = isLatestInstallerAvailable(tier.id, "windows");
    artifacts.push(
      artifact(tier, "windows", "exe", windowsWizardUrl(tier.id), available, "Setup Wizard (.exe)"),
      artifact(tier, "windows", "bat", tier.windowsBat, true, "Tier .bat Installer"),
    );
  }

  if (tier.supportedOs.includes("macos")) {
    const available = isLatestInstallerAvailable(tier.id, "macos");
    artifacts.push(
      artifact(tier, "macos", "pkg", macosPkgUrl(tier.id), available, "macOS Installer (.pkg)"),
      artifact(
        tier,
        "macos",
        "binary",
        macosBinaryUrl(tier.id),
        available,
        "Standalone Binary (arm64)",
      ),
      artifact(tier, "macos", "sh", tier.unixSh, true, "Fallback .sh Script"),
    );
  }

  if (tier.supportedOs.includes("linux")) {
    const available = isLatestInstallerAvailable(tier.id, "linux");
    artifacts.push(
      artifact(
        tier,
        "linux",
        "binary",
        linuxBinaryUrl(tier.id),
        available,
        "Standalone Binary (x86_64)",
      ),
      artifact(tier, "linux", "deb", linuxDebUrl(tier.id), available, "Package (.deb)"),
      artifact(tier, "linux", "tar.gz", linuxTarUrl(tier.id), available, "Archive (.tar.gz)"),
      artifact(tier, "linux", "sh", tier.unixSh, true, "Fallback .sh Script"),
    );
  }

  return artifacts;
}

const WHEEL_ARTIFACT: DownloadArtifact = {
  id: "wheel",
  tierId: "wheel",
  os: "any",
  format: "whl",
  label: "Python Wheel (.whl)",
  version: INSTALLER_VERSION_LABEL,
  url: WHEEL_DOWNLOAD_URL,
  external: false,
  available: true,
};

const OS_ORDER: DownloadOs[] = ["windows", "macos", "linux", "any"];

export const DOWNLOAD_ARTIFACTS: DownloadArtifact[] = [
  ...INSTALLER_TIERS.flatMap(buildTierArtifacts),
  WHEEL_ARTIFACT,
].sort((a, b) => {
  const tierDelta =
    INSTALLER_TIERS.findIndex((t) => t.id === a.tierId) -
    INSTALLER_TIERS.findIndex((t) => t.id === b.tierId);
  if (tierDelta !== 0) return tierDelta;
  const osDelta = OS_ORDER.indexOf(a.os) - OS_ORDER.indexOf(b.os);
  if (osDelta !== 0) return osDelta;
  return FORMAT_ORDER.indexOf(a.format) - FORMAT_ORDER.indexOf(b.format);
});

const ARTIFACTS_BY_ID = new Map(DOWNLOAD_ARTIFACTS.map((item) => [item.id, item]));

export function getDownloadArtifact(id: string): DownloadArtifact | undefined {
  return ARTIFACTS_BY_ID.get(id);
}

/** Same-origin tracking URL; the redirect route records the event server-side. */
export function trackedDownloadUrl(id: string): string {
  return `/api/download/${encodeURIComponent(id)}`;
}

export function getArtifactsForTierOs(tierId: InstallerTier["id"], os: OsKey): DownloadArtifact[] {
  return DOWNLOAD_ARTIFACTS.filter((item) => item.tierId === tierId && item.os === os);
}

export interface TierArtifactGroup {
  tierId: DownloadArtifact["tierId"];
  name: string;
  artifacts: DownloadArtifact[];
}

const WHEEL_TIER_NAME = "Python Distribution";

export function getDownloadArtifactsByTier(): TierArtifactGroup[] {
  const groups: TierArtifactGroup[] = INSTALLER_TIERS.map((tier) => ({
    tierId: tier.id,
    name: tier.name,
    artifacts: DOWNLOAD_ARTIFACTS.filter((item) => item.tierId === tier.id),
  }));

  groups.push({
    tierId: "wheel",
    name: WHEEL_TIER_NAME,
    artifacts: [WHEEL_ARTIFACT],
  });

  return groups;
}
