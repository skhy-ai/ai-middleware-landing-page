import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Download,
  Terminal,
  BookOpen,
  ArrowRight,
  Package,
  Check,
  Copy,
  Layers,
  Laptop,
  Monitor,
  Zap,
  Cpu,
  Server,
  Gauge,
} from "lucide-react";
import {
  INSTALLER_TIERS,
  isLatestInstallerAvailable,
  OS_SCRIPTS,
  OS_TIERS,
  TUTORIAL_MODULES,
  type InstallerTier,
  type OsKey,
} from "@/data/middleware-data";
import { getArtifactsForTierOs, trackedDownloadUrl } from "@/data/download-artifacts";
import { useDownloadCounts } from "@/lib/analytics/client";
import { formatCount } from "@/lib/format";

function WindowsIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0 fill-sky-600`} aria-hidden="true">
      <path d="M3 5.5L10.5 4.4V11.5H3V5.5ZM11.5 4.2L21 2.8V11.5H11.5V4.2ZM3 12.5H10.5V19.6L3 18.5V12.5ZM11.5 12.5H21V21.2L11.5 19.8V12.5Z" />
    </svg>
  );
}

function AppleIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0 fill-slate-800`} aria-hidden="true">
      <path d="M16.36 12.7c0-2.1 1.72-3.12 1.8-3.17-0.98-1.44-2.51-1.64-3.05-1.66-1.29-0.13-2.53 0.77-3.19 0.77-0.66 0-1.67-0.75-2.75-0.73-1.4 0.02-2.7 0.82-3.42 2.08-1.47 2.54-0.37 6.3 1.05 8.36 0.7 1.01 1.53 2.14 2.62 2.1 1.05-0.04 1.45-0.68 2.72-0.68 1.27 0 1.63 0.68 2.74 0.66 1.13-0.02 1.85-1.02 2.54-2.04 0.8-1.17 1.13-2.31 1.15-2.37-0.03-0.01-2.21-0.85-2.21-3.32zM14.27 6.53c0.58-0.71 0.97-1.69 0.86-2.67-0.83 0.03-1.84 0.56-2.43 1.26-0.53 0.62-1 1.62-0.87 2.58 0.93 0.07 1.86-0.47 2.44-1.17z" />
    </svg>
  );
}

function OsIcon({ osKey, className = "h-4 w-4" }: { osKey: OsKey; className?: string }) {
  if (osKey === "windows") return <WindowsIcon className={className} />;
  if (osKey === "macos") return <AppleIcon className={className} />;
  return <Terminal className={`${className} shrink-0 text-emerald-700`} aria-hidden="true" />;
}

const TIER_ICONS: Record<InstallerTier["id"], typeof Cpu> = {
  core: Layers,
  "tier0-cpu": Laptop,
  "tier1-edge-gpu": Monitor,
  "tier2-3-freetoken": Zap,
  "tier4-apple-mlx": Cpu,
  "tier5-6-datacenter": Server,
};

// Live download counter shown next to each action. `undefined` means the
// analytics request has not resolved yet, so we render a dash instead of a
// misleading zero.
function DownloadCount({
  count,
  primary,
}: {
  count: number | undefined;
  primary?: boolean | undefined;
}) {
  const tone = primary
    ? "bg-primary-foreground/15 text-primary-foreground/80"
    : "bg-muted text-muted-foreground";

  return (
    <span
      title={count === undefined ? "Download count loading" : `${formatCount(count)} downloads`}
      className={`rounded-none px-1.5 py-0.5 font-mono text-[10px] font-medium tabular-nums ${tone}`}
    >
      {formatCount(count)}
    </span>
  );
}

// Download button gated on latest-build availability: enabled only where a
// rebuilt v0.2.0 installer exists; otherwise rendered disabled as "Rebuilding".
function InstallerButton({
  href,
  available,
  primary,
  count,
  children,
}: {
  href: string;
  available: boolean;
  primary?: boolean | undefined;
  count?: number | undefined;
  children: React.ReactNode;
}) {
  const baseClass = `inline-flex items-center gap-2 rounded-none px-4 py-2 text-xs font-semibold transition-colors ${
    primary
      ? "bg-primary text-primary-foreground"
      : "border border-border bg-background text-foreground"
  }`;
  if (!available) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title="Latest build in progress — download will enable when the rebuilt installer is published"
        className={`${baseClass} opacity-50 cursor-not-allowed`}
      >
        {children}
        <span className="rounded-none bg-muted px-1.5 py-0.5 font-mono text-[10px] uppercase">
          Rebuilding
        </span>
      </button>
    );
  }

  // Tracked links stay on this origin: the route records the click and redirects
  // to the real file, so the browser downloads without leaving the page.
  return (
    <a href={href} className={`${baseClass} ${primary ? "hover:opacity-90" : "hover:bg-muted"}`}>
      {children}
      <DownloadCount count={count} primary={primary} />
    </a>
  );
}

export function InstallersSection() {
  const [selectedOs, setSelectedOs] = useState<OsKey>("windows");
  const [selectedTierId, setSelectedTierId] = useState<InstallerTier["id"]>("core");
  const [copied, setCopied] = useState(false);
  const { data: counts } = useDownloadCounts();

  const availableTiers = INSTALLER_TIERS.filter((t) => t.supportedOs.includes(selectedOs));
  const activeTier = availableTiers.find((t) => t.id === selectedTierId) ?? availableTiers[0];
  const osInfo = OS_SCRIPTS[selectedOs];
  const latestAvailable = activeTier
    ? isLatestInstallerAvailable(activeTier.id, selectedOs)
    : false;

  if (!activeTier) {
    return null;
  }

  // Every link resolves through the artifact catalog so the browser hits the
  // tracked redirect route instead of the raw LFS media URL.
  const tierArtifacts = getArtifactsForTierOs(activeTier.id, selectedOs);
  const artifactByFormat = new Map(tierArtifacts.map((artifact) => [artifact.format, artifact]));
  const countFor = (artifactId?: string): number | undefined => {
    if (!counts || !artifactId) return undefined;
    return counts.byArtifact[artifactId] ?? 0;
  };
  const tierTotal = counts
    ? tierArtifacts.reduce((sum, artifact) => sum + (counts.byArtifact[artifact.id] ?? 0), 0)
    : undefined;

  const handleSelectOs = (osKey: OsKey) => {
    setSelectedOs(osKey);
    const validTierIds = OS_TIERS[osKey];
    if (!validTierIds.includes(selectedTierId)) {
      const fallbackId = validTierIds[0];
      if (fallbackId) {
        setSelectedTierId(fallbackId);
      }
    }
  };

  const copyCommand = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in non-HTTPS contexts
    }
  };

  return (
    <section
      id="installers"
      className="mx-auto max-w-6xl px-6 py-20 border-t border-border scroll-mt-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Installers &amp; Public Distribution
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Performance-Optimized OS &amp; Tier Installers
            </h2>
            <span className="inline-flex items-center rounded-none border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Standalone CLI · Beta
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Engineered for peak throughput across{" "}
            <strong className="font-semibold text-foreground">Windows, Linux, and macOS</strong>.
            Each installer links directly to{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded-none">
              downloads/cli
            </code>{" "}
            and{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded-none">
              downloads/dist
            </code>{" "}
            and bundles only the native acceleration your hardware needs—OpenVINO, FreeToken MoE,
            Apple MLX, or vLLM—with zero dependency bloat.
          </p>
          <div className="flex flex-wrap gap-2 pt-1 text-xs font-mono text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 rounded-none border border-border bg-card px-2.5 py-1">
              <Gauge className="h-3.5 w-3.5 text-primary" /> OS-Native Acceleration
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-none border border-border bg-card px-2.5 py-1">
              <Zap className="h-3.5 w-3.5 text-primary" /> Zero-Bloat Tier Bundles
            </span>
          </div>
        </div>

        <a
          href={trackedDownloadUrl("wheel")}
          className="inline-flex items-center gap-2 rounded-none border border-border bg-card px-4 py-2.5 text-xs font-semibold text-foreground hover:bg-muted transition-colors self-start"
        >
          <Package className="h-4 w-4 text-primary" />
          <span>Download Wheel (.whl · v0.2.0)</span>
          <DownloadCount count={countFor("wheel")} />
        </a>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left: OS + Tier Selector */}
        <div className="lg:col-span-7 space-y-6 rounded-none border border-border bg-card p-6">
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              1. Select Operating System
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(OS_SCRIPTS) as OsKey[]).map((osKey) => (
                <button
                  key={osKey}
                  type="button"
                  onClick={() => handleSelectOs(osKey)}
                  aria-pressed={selectedOs === osKey}
                  className={`inline-flex items-center justify-center gap-2 rounded-none border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    selectedOs === osKey
                      ? "border-primary bg-accent text-accent-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <OsIcon osKey={osKey} className="h-4 w-4" />
                  <span>{OS_SCRIPTS[osKey].label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                2. Select Hardware Tier Bundle
              </span>
              <span className="text-[11px] font-mono text-muted-foreground">
                {availableTiers.length} tier{availableTiers.length > 1 ? "s" : ""} supported on{" "}
                {osInfo.label}
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {availableTiers.map((tier) => {
                const active = tier.id === activeTier.id;
                const TierIcon = TIER_ICONS[tier.id] ?? Cpu;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    aria-pressed={active}
                    className={`text-left rounded-none border p-3 transition-colors ${
                      active
                        ? "border-primary bg-accent/60 ring-1 ring-primary"
                        : "border-border bg-background hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-foreground">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-none bg-primary/10 text-primary shrink-0">
                          <TierIcon className="h-3.5 w-3.5" />
                        </span>
                        <span className="truncate">{tier.name}</span>
                      </div>
                      <span className="shrink-0 rounded-none bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                        {tier.sizingBadge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] text-muted-foreground line-clamp-1">
                      {tier.hardwareTarget}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-primary/90 line-clamp-1">
                      {tier.engines}
                    </p>
                    <p
                      className={`mt-1 font-mono text-[10px] ${
                        isLatestInstallerAvailable(tier.id, selectedOs)
                          ? "text-emerald-600"
                          : "text-amber-600"
                      }`}
                    >
                      {isLatestInstallerAvailable(tier.id, selectedOs)
                        ? "● Latest build available"
                        : "○ Rebuilding latest build"}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Tier Download Actions */}
          <div className="rounded-none border border-primary/25 bg-secondary/40 p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-1">
                <h3 className="font-display text-base font-bold text-foreground flex items-center gap-2">
                  <OsIcon osKey={selectedOs} className="h-4 w-4" />
                  <span>
                    {activeTier.name} · {osInfo.label}
                  </span>
                </h3>
                <p className="text-xs text-muted-foreground">{activeTier.engines}</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5 font-mono text-[10px] text-muted-foreground">
                  <span className="rounded-none border border-border bg-background px-2 py-0.5">
                    Firewall: model-download-only (1919, 8000–8003, 8088)
                  </span>
                  <span className="rounded-none border border-border bg-background px-2 py-0.5">
                    Cloud CLIs:{" "}
                    {activeTier.cloudCliDefault === "optional"
                      ? "opt-in (aws/gcp/azure/do)"
                      : `${activeTier.cloudCliDefault} (pre-selected)`}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {selectedOs === "windows" ? (
                <>
                  <InstallerButton
                    href={trackedDownloadUrl(artifactByFormat.get("exe")?.id ?? "core.windows.exe")}
                    available={latestAvailable}
                    count={countFor(artifactByFormat.get("exe")?.id)}
                    primary
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Setup Wizard (.exe)</span>
                    <span className="rounded-none bg-primary-foreground/20 px-1.5 py-0.5 font-mono text-[10px] uppercase">
                      Beta
                    </span>
                  </InstallerButton>
                  <a
                    href={trackedDownloadUrl(artifactByFormat.get("bat")?.id ?? "core.windows.bat")}
                    className="inline-flex items-center gap-2 rounded-none border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-muted"
                  >
                    <Terminal className="h-3.5 w-3.5 text-primary" />
                    <span>Tier .bat Installer</span>
                    <DownloadCount count={countFor(artifactByFormat.get("bat")?.id)} />
                  </a>
                </>
              ) : selectedOs === "macos" ? (
                <>
                  <InstallerButton
                    href={trackedDownloadUrl(artifactByFormat.get("pkg")?.id ?? "core.macos.pkg")}
                    available={latestAvailable}
                    count={countFor(artifactByFormat.get("pkg")?.id)}
                    primary
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download macOS Installer (.pkg)</span>
                    <span className="rounded-none bg-primary-foreground/20 px-1.5 py-0.5 font-mono text-[10px] uppercase">
                      Beta
                    </span>
                  </InstallerButton>
                  <InstallerButton
                    href={trackedDownloadUrl(
                      artifactByFormat.get("binary")?.id ?? "core.macos.binary",
                    )}
                    available={latestAvailable}
                    count={countFor(artifactByFormat.get("binary")?.id)}
                  >
                    <Download className="h-3.5 w-3.5 text-primary" />
                    <span>Standalone Binary (arm64)</span>
                  </InstallerButton>
                  <a
                    href={trackedDownloadUrl(artifactByFormat.get("sh")?.id ?? "core.macos.sh")}
                    className="inline-flex items-center gap-2 rounded-none border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-muted"
                  >
                    <Terminal className="h-3.5 w-3.5 text-primary" />
                    <span>Fallback .sh Script</span>
                    <DownloadCount count={countFor(artifactByFormat.get("sh")?.id)} />
                  </a>
                </>
              ) : (
                <>
                  <InstallerButton
                    href={trackedDownloadUrl(
                      artifactByFormat.get("binary")?.id ?? "core.linux.binary",
                    )}
                    available={latestAvailable}
                    count={countFor(artifactByFormat.get("binary")?.id)}
                    primary
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Standalone Binary (x86_64)</span>
                    <span className="rounded-none bg-primary-foreground/20 px-1.5 py-0.5 font-mono text-[10px] uppercase">
                      Beta
                    </span>
                  </InstallerButton>
                  <InstallerButton
                    href={trackedDownloadUrl(artifactByFormat.get("deb")?.id ?? "core.linux.deb")}
                    available={latestAvailable}
                    count={countFor(artifactByFormat.get("deb")?.id)}
                  >
                    <Download className="h-3.5 w-3.5 text-primary" />
                    <span>Package (.deb)</span>
                  </InstallerButton>
                  <InstallerButton
                    href={trackedDownloadUrl(
                      artifactByFormat.get("tar.gz")?.id ?? "core.linux.tar.gz",
                    )}
                    available={latestAvailable}
                    count={countFor(artifactByFormat.get("tar.gz")?.id)}
                  >
                    <Download className="h-3.5 w-3.5 text-primary" />
                    <span>Archive (.tar.gz)</span>
                  </InstallerButton>
                  <a
                    href={trackedDownloadUrl(artifactByFormat.get("sh")?.id ?? "core.linux.sh")}
                    className="inline-flex items-center gap-2 rounded-none border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-muted"
                  >
                    <Terminal className="h-3.5 w-3.5 text-primary" />
                    <span>Fallback .sh Script</span>
                    <DownloadCount count={countFor(artifactByFormat.get("sh")?.id)} />
                  </a>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3 font-mono text-[11px] text-muted-foreground">
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>
                  <strong className="font-semibold text-foreground">
                    {formatCount(counts?.total)}
                  </strong>{" "}
                  total downloads
                </span>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <span>
                  {activeTier.name} on {osInfo.label}:{" "}
                  <strong className="font-semibold text-foreground">
                    {formatCount(tierTotal)}
                  </strong>
                </span>
              </span>
              {counts ? (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-none border px-2 py-0.5 ${
                    counts.seeded
                      ? "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                      : "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  }`}
                >
                  <span aria-hidden="true">{counts.seeded ? "○" : "●"}</span>
                  {counts.seeded ? "Sample data (dev)" : "Live counts"}
                </span>
              ) : null}
            </div>

            <div className="flex items-center justify-between gap-2 rounded-none bg-slate-950 px-3 py-2 font-mono text-xs text-slate-100">
              <code className="truncate">
                python setup_installer.py --cli-only {activeTier.cliFlag}
              </code>
              <button
                type="button"
                onClick={() =>
                  copyCommand(`python setup_installer.py --cli-only ${activeTier.cliFlag}`)
                }
                aria-label="Copy installer command"
                className="shrink-0 rounded-none p-1 text-slate-400 hover:text-white"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
            <p className="text-[11px] text-muted-foreground">{osInfo.note}</p>
          </div>
        </div>

        {/* Right: Compact Tutorials Preview Card */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-none border border-border bg-card p-6 space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-none bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Step-by-Step Tutorials</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground">
              From fresh install to running multi-agent pipelines in 10 minutes
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Follow our interactive tutorials to configure providers, seal secrets in the
              Post-Quantum Vault, inspect NetworkX task DAGs, and launch the Desktop Studio.
            </p>

            <ul className="space-y-2 text-xs">
              {TUTORIAL_MODULES.map((mod) => (
                <li
                  key={mod.id}
                  className="flex items-center justify-between gap-2 rounded-none border border-border bg-secondary/40 px-3.5 py-2"
                >
                  <div className="truncate">
                    <span className="font-mono font-bold text-primary mr-2">{mod.number}</span>
                    <span className="font-semibold text-foreground">{mod.title}</span>
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground shrink-0">
                    {mod.duration}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            to="/tutorials"
            className="inline-flex items-center justify-center gap-2 rounded-none bg-foreground px-5 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
          >
            <span>Open Interactive Tutorials</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
