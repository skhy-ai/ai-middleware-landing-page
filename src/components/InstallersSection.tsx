import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Download, Terminal, BookOpen, ArrowRight, Package, Check, Copy } from "lucide-react";
import {
  INSTALLER_TIERS,
  OS_SCRIPTS,
  TUTORIAL_MODULES,
  WHEEL_DOWNLOAD_URL,
  type InstallerTier,
} from "@/data/middleware-data";

type OsKey = keyof typeof OS_SCRIPTS;

export function InstallersSection() {
  const [selectedOs, setSelectedOs] = useState<OsKey>("windows");
  const [selectedTierId, setSelectedTierId] = useState<InstallerTier["id"]>("core");
  const [copied, setCopied] = useState(false);

  const activeTier = INSTALLER_TIERS.find((t) => t.id === selectedTierId) ?? INSTALLER_TIERS[0];
  const osInfo = OS_SCRIPTS[selectedOs];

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
              Tiered CLI Executables &amp; OS Installers
            </h2>
            <span className="inline-flex items-center rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Standalone CLI · Beta
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Every installer is linked directly to the{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">
              public_setup/dist
            </code>{" "}
            distribution. Choose your operating system and hardware tier so you only bundle the
            inference engines your machine actually needs.
          </p>
        </div>

        <a
          href={WHEEL_DOWNLOAD_URL}
          download
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-xs font-semibold text-foreground hover:bg-muted transition-colors self-start"
        >
          <Package className="h-4 w-4 text-primary" />
          <span>Download Wheel (.whl · v0.2.0)</span>
        </a>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left: OS + Tier Selector */}
        <div className="lg:col-span-7 space-y-6 rounded-xl border border-border bg-card p-6">
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              1. Select Operating System
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(OS_SCRIPTS) as OsKey[]).map((osKey) => (
                <button
                  key={osKey}
                  type="button"
                  onClick={() => setSelectedOs(osKey)}
                  aria-pressed={selectedOs === osKey}
                  className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    selectedOs === osKey
                      ? "border-primary bg-accent text-accent-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {OS_SCRIPTS[osKey].label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              2. Select Hardware Tier Bundle
            </span>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {INSTALLER_TIERS.map((tier) => {
                const active = tier.id === selectedTierId;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    aria-pressed={active}
                    className={`text-left rounded-lg border p-3 transition-colors ${
                      active
                        ? "border-primary bg-accent/60 ring-1 ring-primary"
                        : "border-border bg-background hover:bg-muted/50"
                    }`}
                  >
                    <div className="text-xs font-semibold text-foreground">{tier.name}</div>
                    <p className="mt-1 text-[11px] text-muted-foreground line-clamp-2">
                      {tier.hardwareTarget}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Tier Download Actions */}
          <div className="rounded-xl border border-primary/25 bg-secondary/40 p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold text-foreground">
                  {activeTier.name} · {osInfo.label}
                </h3>
                <p className="text-xs text-muted-foreground">{activeTier.engines}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {selectedOs === "windows" ? (
                <>
                  <a
                    href={activeTier.windowsExe}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Standalone .exe</span>
                    <span className="rounded bg-primary-foreground/20 px-1.5 py-0.5 font-mono text-[10px] uppercase">
                      Beta
                    </span>
                  </a>
                  <a
                    href={activeTier.windowsBat}
                    download
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-muted"
                  >
                    <Terminal className="h-3.5 w-3.5 text-primary" />
                    <span>Tier .bat Installer</span>
                  </a>
                </>
              ) : selectedOs === "macos" ? (
                <>
                  <a
                    href={activeTier.macosPkg}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download macOS Installer (.pkg)</span>
                    <span className="rounded bg-primary-foreground/20 px-1.5 py-0.5 font-mono text-[10px] uppercase">
                      Beta
                    </span>
                  </a>
                  <a
                    href={activeTier.macosBin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-muted"
                  >
                    <Download className="h-3.5 w-3.5 text-primary" />
                    <span>Standalone Binary (arm64)</span>
                  </a>
                  <a
                    href={activeTier.unixSh}
                    download
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-muted"
                  >
                    <Terminal className="h-3.5 w-3.5 text-primary" />
                    <span>Fallback .sh Script</span>
                  </a>
                </>
              ) : (
                <>
                  <a
                    href={activeTier.linuxDeb}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Linux Package (.deb)</span>
                    <span className="rounded bg-primary-foreground/20 px-1.5 py-0.5 font-mono text-[10px] uppercase">
                      Beta
                    </span>
                  </a>
                  <a
                    href={activeTier.linuxTar}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-muted"
                  >
                    <Download className="h-3.5 w-3.5 text-primary" />
                    <span>Standalone .tar.gz</span>
                  </a>
                  <a
                    href={activeTier.unixSh}
                    download
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-muted"
                  >
                    <Terminal className="h-3.5 w-3.5 text-primary" />
                    <span>Fallback .sh Script</span>
                  </a>
                </>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-950 px-3 py-2 font-mono text-xs text-slate-100">
              <code className="truncate">
                python setup_installer.py --cli-only {activeTier.cliFlag}
              </code>
              <button
                type="button"
                onClick={() =>
                  copyCommand(`python setup_installer.py --cli-only ${activeTier.cliFlag}`)
                }
                aria-label="Copy installer command"
                className="shrink-0 rounded p-1 text-slate-400 hover:text-white"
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
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-border bg-card p-6 space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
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
                  className="flex items-center justify-between gap-2 rounded-lg border border-border bg-secondary/40 px-3.5 py-2"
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
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
          >
            <span>Open Interactive Tutorials</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
