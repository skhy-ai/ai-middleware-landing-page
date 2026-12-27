import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { WHATSAPP_CONTACTS } from "@/lib/interest";
import {
  Printer,
  Download,
  ExternalLink,
  ShieldCheck,
  Cpu,
  Radio,
  Brain,
  Lock,
  Layers,
  Workflow,
  Server,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Flame,
  Globe,
  HardDrive,
  FileText,
  Mail,
  Compass,
} from "lucide-react";

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29" />
    </svg>
  );
}

export const Route = createFileRoute("/partner")({
  head: () => ({
    meta: [
      { title: "Defense & Industrial Partner Prospectus — AI Middleware" },
      {
        name: "description",
        content:
          "Executive two-pager for defense primes, system integrators, OEM hardware, compute providers, and agentic skill developers.",
      },
      { property: "og:title", content: "AI Middleware Partner Prospectus — Defense & Industry" },
      {
        property: "og:description",
        content:
          "Sovereign, air-gapped AI middleware for mission-critical operations. Explore partner tracks and integration frameworks.",
      },
    ],
  }),
  component: PartnerProspectusPage,
});

export function PartnerProspectusPage() {
  const [activeTab, setActiveTab] = useState<"screen" | "print-preview">("screen");

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/30">
      {/* Non-printing Control Header */}
      <header className="no-print sticky top-0 z-50 border-b border-border bg-card/90 backdrop-blur-md px-6 py-3">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="flex items-center gap-2 font-display text-base font-bold text-foreground hover:text-primary transition-colors"
            >
              <span className="text-primary">◆</span> AI Middleware
            </Link>
            <span className="text-muted-foreground text-xs font-mono hidden sm:inline">/</span>
            <span className="rounded-none bg-primary/10 border border-primary/30 px-2.5 py-0.5 font-mono text-xs font-semibold text-primary">
              PARTNER PROSPECTUS
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* WhatsApp to connect */}
            <div className="hidden md:flex items-center gap-2 rounded-none border border-emerald-500/30 bg-emerald-50/80 px-3 py-1 text-xs text-emerald-950">
              <WhatsAppIcon className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
              <span className="font-semibold text-emerald-800">WhatsApp:</span>
              {WHATSAPP_CONTACTS.map((c, i) => (
                <span key={c.number} className="flex items-center gap-1.5">
                  {i > 0 && <span className="text-emerald-300">·</span>}
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono hover:text-emerald-700 hover:underline flex items-center gap-1"
                    title={`Connect on WhatsApp (${c.region})`}
                  >
                    <span>{c.flag}</span> {c.number}
                  </a>
                </span>
              ))}
            </div>

            <button
              onClick={handlePrint}
              className="flex items-center gap-2 rounded-none bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground shadow-sm hover:opacity-90 active:scale-95 transition-all"
              title="Print or export as PDF (exact 2-page document)"
            >
              <Printer size={15} />
              <span>Download PDF / Print</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Prospectus Document Container */}
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
        {/* =========================================================================
            PAGE 1: DEFENSE & INDUSTRIAL SOVEREIGN PLATFORM OFFERING
           ========================================================================= */}
        <section
          id="page-1"
          className="prospectus-page relative mb-12 rounded-none border border-border bg-card p-8 sm:p-12 shadow-2xl overflow-hidden"
        >
          {/* Subtle Top Watermark / Status Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-5 mb-8">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-3 w-3 rounded-none bg-emerald-500 animate-pulse" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
                SOVEREIGN DEFENSE & INDUSTRIAL AI MIDDLEWARE · EXECUTIVE PROSPECTUS
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span>DOC REF: AIM-SPEC-2026-v0.2</span>
              <span>·</span>
              <span className="text-primary font-semibold">PAGE 1 OF 2</span>
            </div>
          </div>

          {/* Hero Banner Header */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 rounded-none border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-mono font-medium text-primary mb-3">
              <ShieldCheck size={14} /> Mission-Critical Edge Computing · Air-Gapped Autonomy ·
              Zero-Leakage DLP
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Sovereign AI Middleware for Defense & High-Consequence Industries
            </h1>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-4xl">
              A strictly decoupled, sovereign AI infrastructure platform designed for long-horizon
              autonomous tasks. ai-middleware unifies local GPU execution, real-time acoustic/RF
              sensor streaming, heuristic data hygiene, and stateful mission state machines under a
              verifiable zero-trust security perimeter.
            </p>
          </div>

          {/* Key Operational Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
            <div className="rounded-none border border-border bg-background/80 p-3.5">
              <span className="block font-mono text-2xl sm:text-3xl font-extrabold text-primary">
                &lt; 3.0ms
              </span>
              <span className="block text-xs text-muted-foreground mt-0.5">
                Local Dispatch Overhead
              </span>
            </div>
            <div className="rounded-none border border-border bg-background/80 p-3.5">
              <span className="block font-mono text-2xl sm:text-3xl font-extrabold text-emerald-400">
                100%
              </span>
              <span className="block text-xs text-muted-foreground mt-0.5">
                Air-Gapped Local Execution
              </span>
            </div>
            <div className="rounded-none border border-border bg-background/80 p-3.5">
              <span className="block font-mono text-2xl sm:text-3xl font-extrabold text-indigo-400">
                22 Domains
              </span>
              <span className="block text-xs text-muted-foreground mt-0.5">
                6 Industrial Task Clusters
              </span>
            </div>
            <div className="rounded-none border border-border bg-background/80 p-3.5">
              <span className="block font-mono text-2xl sm:text-3xl font-extrabold text-amber-400">
                Zero Leak
              </span>
              <span className="block text-xs text-muted-foreground mt-0.5">
                NemoClaw DLP Enforced
              </span>
            </div>
          </div>

          {/* Core Architecture: 4 Decoupled Planes */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                <Layers className="text-primary" size={20} />
                The Four Decoupled Architectural Planes
              </h2>
              <span className="font-mono text-xs text-muted-foreground">
                Independent Daemons & Executables
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {/* Vidur */}
              <div className="rounded-none border border-border bg-background/70 p-5 flex flex-col justify-between hover:border-primary/40 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-none bg-cyan-500/10 text-cyan-400">
                        <Cpu size={18} />
                      </div>
                      <h3 className="font-bold text-base">Vidur AI Gateway</h3>
                    </div>
                    <span className="font-mono text-xs px-2 py-0.5 rounded-none border border-cyan-500/30 text-cyan-400 bg-cyan-500/5">
                      Port :8000
                    </span>
                  </div>
                  <span className="text-xs font-mono text-cyan-400 block mb-2 font-medium">
                    Execution Engine & MCP Registry
                  </span>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Manages VRAM tensor allocations, routes to local PyTorch/vLLM engines, enforces
                    hardware preflight checks, and proxies Model Context Protocol (MCP) tool schemas
                    across isolated memory spaces.
                  </p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-border/60 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                  <span>Binary: vidur-server.exe</span>
                  <span>CUDA / PyTorch / ONNX</span>
                </div>
              </div>

              {/* DataC */}
              <div className="rounded-none border border-border bg-background/70 p-5 flex flex-col justify-between hover:border-emerald-500/40 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-none bg-emerald-500/10 text-emerald-400">
                        <ShieldCheck size={18} />
                      </div>
                      <h3 className="font-bold text-base">DataC Acquisition & Hygiene</h3>
                    </div>
                    <span className="font-mono text-xs px-2 py-0.5 rounded-none border border-emerald-500/30 text-emerald-400 bg-emerald-500/5">
                      Port :8002
                    </span>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 block mb-2 font-medium">
                    Exploit Auditing & Vector Staging
                  </span>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Continuous acquisition of external manuals, PDFs, and feeds with automated
                    heuristic sandbox isolation. Scrubs embedded JavaScript and malicious macro
                    payloads before vector indexing.
                  </p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-border/60 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                  <span>Binary: datac-engine.exe</span>
                  <span>ChromaDB / Quarantine Sandbox</span>
                </div>
              </div>

              {/* DataS */}
              <div className="rounded-none border border-border bg-background/70 p-5 flex flex-col justify-between hover:border-purple-500/40 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-none bg-purple-500/10 text-purple-400">
                        <Radio size={18} />
                      </div>
                      <h3 className="font-bold text-base">DataS Streaming Telemetry</h3>
                    </div>
                    <span className="font-mono text-xs px-2 py-0.5 rounded-none border border-purple-500/30 text-purple-400 bg-purple-500/5">
                      Port :8001
                    </span>
                  </div>
                  <span className="text-xs font-mono text-purple-400 block mb-2 font-medium">
                    Circular Ring Buffer & Alert Bus
                  </span>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Ultra-high throughput circular memory buffer ingesting high-frequency RF
                    spectra, acoustic hydrophones, and IoT telemetry. Egresses real-time Server-Sent
                    Events (SSE) and alert webhooks.
                  </p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-border/60 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                  <span>Binary: datas-stream.exe</span>
                  <span>UDP / TCP / SSE Egress</span>
                </div>
              </div>

              {/* Orchestrator */}
              <div className="rounded-none border border-border bg-background/70 p-5 flex flex-col justify-between hover:border-amber-500/40 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-none bg-amber-500/10 text-amber-400">
                        <Brain size={18} />
                      </div>
                      <h3 className="font-bold text-base">aimiddleware Orchestrator</h3>
                    </div>
                    <span className="font-mono text-xs px-2 py-0.5 rounded-none border border-amber-500/30 text-amber-400 bg-amber-500/5">
                      Port :8003
                    </span>
                  </div>
                  <span className="text-xs font-mono text-amber-400 block mb-2 font-medium">
                    Cognitive Control Plane & DAG Brain
                  </span>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Stateful multi-week mission state machine with PostgreSQL checkpointing.
                    Supports non-blocking "Yield-and-Sleep" long-horizon operations and
                    Human-in-the-Loop (HITL) authorization gates.
                  </p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-border/60 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                  <span>Binary: aimiddleware.exe</span>
                  <span>LangGraph DAG / HITL Gates</span>
                </div>
              </div>
            </div>
          </div>

          {/* Defense & Mission Pillars Grid */}
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <Workflow className="text-primary" size={18} />
              Mission-Specific Tactical Capabilities
            </h2>
            <div className="grid sm:grid-cols-3 gap-3.5">
              <div className="p-3.5 rounded-none border border-border bg-background/60">
                <span className="text-xs font-mono font-bold text-cyan-400 uppercase block mb-1">
                  01. RF & Acoustic Fusion
                </span>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Correlates hydrophone/microphone spectral spikes with radio frequency sweeper
                  signals to classify electronic warfare transients.
                </p>
              </div>
              <div className="p-3.5 rounded-none border border-border bg-background/60">
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase block mb-1">
                  02. Autonomous Vision Tracking
                </span>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Integrates YOLOv8 edge object tracking, thermal infrared classification, and
                  multi-camera spatial handoff with sub-5ms latency.
                </p>
              </div>
              <div className="p-3.5 rounded-none border border-border bg-background/60">
                <span className="text-xs font-mono font-bold text-purple-400 uppercase block mb-1">
                  03. CFD Physics & Aerodynamics
                </span>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Couples OpenFOAM computational fluid dynamics and CAD/CAM modeling directly into
                  agent task graphs for drone aerodynamics.
                </p>
              </div>
            </div>
          </div>

          {/* NemoClaw Sovereign Guardrails Callout */}
          <div className="rounded-none border border-emerald-500/30 bg-emerald-500/5 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <Lock className="text-emerald-400 mt-0.5 shrink-0" size={18} />
              <div>
                <span className="text-sm font-bold text-foreground">
                  NemoClaw Sovereign Guardrails & OpenShell Isolation
                </span>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Real-time regex DLP scrubs coordinates, military grid references, and secret
                  tokens. If any exfiltration risk is detected, execution automatically degrades to
                  local air-gapped PyTorch weights with zero external network connectivity.
                </p>
              </div>
            </div>
            <span className="shrink-0 font-mono text-[11px] font-bold px-2.5 py-1 rounded-none bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              ZERO-LEAK VERIFIED
            </span>
          </div>

          {/* Page 1 Footer */}
          <div className="mt-8 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground font-mono">
            <span>AI MIDDLEWARE · PROPRIETARY COMMERCIAL LICENSE — SEE /PRICING</span>
            <a
              href="#page-2"
              className="text-primary hover:underline flex items-center gap-1 font-sans font-medium"
            >
              Continue to Page 2: Partner Participation Framework <ArrowRight size={13} />
            </a>
          </div>
        </section>

        {/* =========================================================================
            PAGE 2: PARTNER ECOSYSTEM & INTEGRATION BLUEPRINT
           ========================================================================= */}
        <section
          id="page-2"
          className="prospectus-page relative rounded-none border border-border bg-card p-8 sm:p-12 shadow-2xl overflow-hidden"
        >
          {/* Subtle Top Watermark / Status Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-5 mb-8">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-3 w-3 rounded-none bg-cyan-400" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
                ECOSYSTEM ENGAGEMENT & COMMERCIAL CO-DEVELOPMENT · PARTNER BLUEPRINT
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span>DOC REF: AIM-SPEC-2026-v0.2</span>
              <span>·</span>
              <span className="text-primary font-semibold">PAGE 2 OF 2</span>
            </div>
          </div>

          {/* Section Header */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 rounded-none border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-mono font-medium text-primary mb-3">
              <Sparkles size={14} /> Five Specialized Partnership Tracks · Joint Defense R&D ·
              Commercial Integration
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Partner Participation & Commercial Integration Framework
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-4xl">
              We collaborate with defense prime contractors, silicon manufacturers, GPU cloud
              providers, and agentic developers to deploy hardened AI nodes in the field. Choose the
              track aligned with your organization's core capability:
            </p>
          </div>

          {/* 5 Specialized Tracks */}
          <div className="grid gap-3.5 mb-8">
            {/* Track 1 */}
            <div className="rounded-none border border-border bg-background/70 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-primary/40 transition-colors">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-none bg-blue-500/10 text-blue-400 shrink-0 mt-0.5">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-base">
                      Track 1: Tactical System Integrators & Defense Primes
                    </h3>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-none bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      Prime Contractors
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Deploy sovereign middleware nodes inside armored vehicles, UAV ground stations,
                    forward tactical operation centers, and naval command networks. Integrate custom
                    mission DAGs with MIL-STD-810 environmental hardware.
                  </p>
                </div>
              </div>
              <div className="shrink-0 flex items-center gap-2 md:self-center">
                <a
                  href="mailto:partners@ai-middleware.io?subject=Defense%20Integrator%20Track"
                  className="text-xs font-semibold px-3 py-1.5 rounded-none bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 transition-colors whitespace-nowrap"
                >
                  Inquire Prime Track
                </a>
              </div>
            </div>

            {/* Track 2 */}
            <div className="rounded-none border border-border bg-background/70 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-cyan-500/40 transition-colors">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-none bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5">
                  <Cpu size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-base">
                      Track 2: OEM Silicon & Edge Hardware Manufacturers
                    </h3>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-none bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      Hardware Vendors
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Certify your edge AI hardware (NVIDIA Jetson, Intel, AMD, custom FPGA/ASIC
                    sensor processors) for Vidur VRAM acceleration. Pre-bundle certified
                    ai-middleware runtimes directly onto ruggedized hardware appliances.
                  </p>
                </div>
              </div>
              <div className="shrink-0 flex items-center gap-2 md:self-center">
                <a
                  href="mailto:partners@ai-middleware.io?subject=Hardware%20OEM%20Certification"
                  className="text-xs font-semibold px-3 py-1.5 rounded-none bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20 transition-colors whitespace-nowrap"
                >
                  Certify Hardware
                </a>
              </div>
            </div>

            {/* Track 3 */}
            <div className="rounded-none border border-border bg-background/70 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-emerald-500/40 transition-colors">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-none bg-emerald-500/10 text-emerald-400 shrink-0 mt-0.5">
                  <Server size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-base">
                      Track 3: Cloud Compute & GPU Infrastructure Providers
                    </h3>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-none bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Compute Hosts
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Join Lambda Cloud, RunPod, and Modal as native offload destinations in our
                    desktop studio. Enable operators to burst large parameter fine-tuning and CFD
                    compute seamlessly to your hourly GPU fleet.
                  </p>
                </div>
              </div>
              <div className="shrink-0 flex items-center gap-2 md:self-center">
                <a
                  href="mailto:partners@ai-middleware.io?subject=Compute%20Provider%20Integration"
                  className="text-xs font-semibold px-3 py-1.5 rounded-none bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors whitespace-nowrap"
                >
                  Connect GPU Cloud
                </a>
              </div>
            </div>

            {/* Track 4 */}
            <div className="rounded-none border border-border bg-background/70 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-purple-500/40 transition-colors">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-none bg-purple-500/10 text-purple-400 shrink-0 mt-0.5">
                  <Workflow size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-base">
                      Track 4: Agentic Skill & MCP Tool Developers
                    </h3>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-none bg-purple-500/10 text-purple-400 border border-purple-500/20">
                      Ecosystem Builders
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Build specialized Python pipelines and Model Context Protocol (MCP) servers for
                    the 22-domain Tactical Task Studio. Monetize proprietary algorithms, satellite
                    imagery scrapers, and automated threat telemetry analyzers.
                  </p>
                </div>
              </div>
              <div className="shrink-0 flex items-center gap-2 md:self-center">
                <a
                  href="https://github.com/ai-middleware"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold px-3 py-1.5 rounded-none bg-purple-500/10 text-purple-400 border border-purple-500/30 hover:bg-purple-500/20 transition-colors whitespace-nowrap"
                >
                  Explore Task SDK
                </a>
              </div>
            </div>

            {/* Track 5 */}
            <div className="rounded-none border border-border bg-background/70 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-amber-500/40 transition-colors">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-none bg-amber-500/10 text-amber-400 shrink-0 mt-0.5">
                  <Globe size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-base">
                      Track 5: Enterprise Resellers & Certified Solution Providers
                    </h3>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-none bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      VARs & MSPs
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Provide certified implementation, security compliance audits, and 24/7 SLA
                    support to government, aerospace, energy, and pharmaceutical enterprise
                    customers with multi-tenant tenant isolation.
                  </p>
                </div>
              </div>
              <div className="shrink-0 flex items-center gap-2 md:self-center">
                <a
                  href="mailto:partners@ai-middleware.io?subject=Enterprise%20Reseller%20Program"
                  className="text-xs font-semibold px-3 py-1.5 rounded-none bg-amber-500/10 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20 transition-colors whitespace-nowrap"
                >
                  Join Reseller Network
                </a>
              </div>
            </div>
          </div>

          {/* Onboarding Lifecycle & Direct Integration Channels */}
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="rounded-none border border-border bg-background/60 p-5">
              <h3 className="font-bold text-sm mb-3 flex items-center gap-2 text-foreground">
                <CheckCircle2 size={16} className="text-emerald-400" /> Four-Stage Partner
                Onboarding
              </h3>
              <ol className="space-y-2.5 text-xs text-muted-foreground font-mono">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">1.</span>
                  <span>
                    <strong>Sandbox & SDK Access</strong>: Local operator cockpit & starter task DAG
                    templates.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">2.</span>
                  <span>
                    <strong>Security Sandbox Audit</strong>: Validation inside DataC hygiene &
                    NemoClaw DLP.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">3.</span>
                  <span>
                    <strong>Hardware & Driver Benchmark</strong>: Edge benchmark & latency
                    verification.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">4.</span>
                  <span>
                    <strong>Mission Deployment</strong>: Co-sell listing in catalog & field
                    deployment.
                  </span>
                </li>
              </ol>
            </div>

            <div className="rounded-none border border-border bg-background/60 p-5 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-sm mb-2 flex items-center gap-2 text-foreground">
                  <Mail size={16} className="text-primary" /> Direct Partner Engagement Channels
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                  Our defense architecture team is available for technical architecture reviews,
                  custom sensor integration pilots, and hardware co-engineering:
                </p>
                <div className="space-y-1.5 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">Partner Email:</span>
                    <a
                      href="mailto:partners@ai-middleware.io"
                      className="text-primary hover:underline font-bold"
                    >
                      partners@ai-middleware.io
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">Lead Architect:</span>
                    <a
                      href="mailto:contact@middleware.io"
                      className="text-primary hover:underline font-bold"
                    >
                      contact@middleware.io
                    </a>
                  </div>
                  <div className="flex flex-col gap-1 pt-1">
                    <span className="text-muted-foreground">WhatsApp Connect:</span>
                    <div className="flex flex-wrap gap-2 text-emerald-800">
                      {WHATSAPP_CONTACTS.map((c) => (
                        <a
                          key={c.number}
                          href={c.url}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:underline hover:text-emerald-950 font-bold"
                        >
                          {c.flag} {c.number}
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">Intake Portal:</span>
                    <a href="/#waitlist" className="text-primary hover:underline font-bold">
                      ai-middleware.io/#waitlist
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border/80 flex items-center justify-between text-xs">
                <span className="text-muted-foreground font-mono">Ready to initiate a pilot?</span>
                <a
                  href="mailto:partners@ai-middleware.io?subject=New%20Partner%20Inquiry%20-%20AI%20Middleware"
                  className="rounded-none bg-primary px-3 py-1.5 font-bold text-primary-foreground text-xs hover:opacity-90 transition-opacity"
                >
                  Contact Partner Team
                </a>
              </div>
            </div>
          </div>

          {/* Page 2 Footer */}
          <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground font-mono">
            <div>
              © 2026 AI Middleware / SKAND TECHNOLOGIES SDN BHD · Proprietary commercial licensing
              (see /pricing) · SKHY defense models not included
            </div>
            <div className="flex items-center gap-4">
              <Link to="/" className="text-primary hover:underline">
                Home Overview
              </Link>
              <span>·</span>
              <a
                href="https://github.com/ai-middleware"
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:underline"
              >
                GitHub Repository
              </a>
              <span>·</span>
              <button onClick={handlePrint} className="text-primary hover:underline no-print">
                Print / Save PDF
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Embedded CSS for Exact 2-Page Print & PDF Generation */}
      <style>{`
        @media print {
          /* Force exact A4 dimensions and zero external page margins */
          @page {
            size: A4 portrait;
            margin: 10mm;
          }

          body {
            background-color: #ffffff !important;
            color: #0f172a !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            font-size: 11pt !important;
          }

          /* Hide UI navigation, buttons, and top bars in print */
          .no-print {
            display: none !important;
          }

          /* Force each prospectus-page to strictly occupy 1 single sheet */
          .prospectus-page {
            page-break-after: always !important;
            break-after: page !important;
            min-height: 270mm !important;
            max-height: 275mm !important;
            margin: 0 !important;
            padding: 18mm 16mm !important;
            box-shadow: none !important;
            border: 1px solid #cbd5e1 !important;
            background: #ffffff !important;
            color: #0f172a !important;
            overflow: hidden !important;
          }

          /* High-contrast executive print typography */
          h1, h2, h3, h4 {
            color: #090d16 !important;
          }

          p, span, div {
            color: #334155 !important;
          }

          /* Enhance card borders and backgrounds for print */
          .border {
            border-color: #cbd5e1 !important;
          }

          .bg-background, .bg-card {
            background-color: #f8fafc !important;
          }

          /* Keep hyperlinks clearly visible and preserve active URLs in PDF */
          a {
            color: #0284c7 !important;
            text-decoration: underline !important;
          }

          /* Make metric badges stand out */
          .text-primary, .text-cyan-400, .text-emerald-400, .text-purple-400, .text-amber-400, .text-blue-400 {
            color: #0369a1 !important;
            font-weight: 700 !important;
          }
        }
      `}</style>
    </div>
  );
}
