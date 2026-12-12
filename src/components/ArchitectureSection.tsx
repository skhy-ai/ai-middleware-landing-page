import { useState } from "react";
import {
  ArrowUp,
  Cloud,
  Cpu,
  Database,
  Globe,
  HardDrive,
  Laptop,
  Layers,
  Lock,
  Monitor,
  Network,
  Radio,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";
import { ARCHITECTURE_PLANES, HOT_SWAP_TARGETS } from "@/data/middleware-data";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Select Hosting & Tunnel",
    detail:
      "Run locally (Tier 0A–6) or provision multi-cloud GPUs on AWS, GCP, Azure, Lambda, or RunPod over Public IP or Private Tailscale/VPC tunnels.",
  },
  {
    step: "02",
    title: "Connect Engines & Endpoints",
    detail:
      "Register self-hosted engines (FreeToken MoE, llama.cpp, OpenVINO, Apple MLX, vLLM) alongside cloud endpoints like Doubleword, Bedrock, Anthropic, OpenAI, and Gemini.",
  },
  {
    step: "03",
    title: "Bind Tasks & Hot-Swap Routing",
    detail:
      "Define model-agnostic Tasks and map them to any active engine. Swap to newer or cheaper models anytime without changing pipeline jobs or Task APIs.",
  },
  {
    step: "04",
    title: "Compose Long-Horizon Pipelines & Recipes",
    detail:
      "Combine DataC (hygiene/quarantine), DataS (telemetry/Yield-and-Sleep), and individual Tasks into reusable NetworkX/LangGraph recipes.",
  },
];

function AwsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
      <path
        d="M4.5 14.5c4.5 3.2 10.5 3.2 15 0M17.5 13.5l2.5 1-.8 2.4"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="4" y="11" className="fill-current text-[8px] font-bold font-mono">
        AWS
      </text>
    </svg>
  );
}

function GcpIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
      <path
        d="M12 4l6.5 3.8v7.4L12 19l-6.5-3.8V7.8z"
        fill="none"
        stroke="#3b82f6"
        strokeWidth="2"
      />
      <circle cx="12" cy="11.5" r="2.5" fill="#ef4444" />
    </svg>
  );
}

function AzureIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
      <path d="M13 4L5 19h5.5l2.8-5.5L16.5 19H20L13 4z" fill="#0ea5e9" />
    </svg>
  );
}

function DoublewordIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
      <rect x="3" y="5" width="8" height="14" rx="2" fill="none" stroke="#8b5cf6" strokeWidth="2" />
      <rect
        x="13"
        y="5"
        width="8"
        height="14"
        rx="2"
        fill="none"
        stroke="#06b6d4"
        strokeWidth="2"
      />
    </svg>
  );
}

function WindowsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 fill-sky-600" aria-hidden="true">
      <path d="M3 5.5L10.5 4.4V11.5H3V5.5ZM11.5 4.2L21 2.8V11.5H11.5V4.2ZM3 12.5H10.5V19.6L3 18.5V12.5ZM11.5 12.5H21V21.2L11.5 19.8V12.5Z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 fill-slate-800" aria-hidden="true">
      <path d="M16.36 12.7c0-2.1 1.72-3.12 1.8-3.17-0.98-1.44-2.51-1.64-3.05-1.66-1.29-0.13-2.53 0.77-3.19 0.77-0.66 0-1.67-0.75-2.75-0.73-1.4 0.02-2.7 0.82-3.42 2.08-1.47 2.54-0.37 6.3 1.05 8.36 0.7 1.01 1.53 2.14 2.62 2.1 1.05-0.04 1.45-0.68 2.72-0.68 1.27 0 1.63 0.68 2.74 0.66 1.13-0.02 1.85-1.02 2.54-2.04 0.8-1.17 1.13-2.31 1.15-2.37-0.03-0.01-2.21-0.85-2.21-3.32zM14.27 6.53c0.58-0.71 0.97-1.69 0.86-2.67-0.83 0.03-1.84 0.56-2.43 1.26-0.53 0.62-1 1.62-0.87 2.58 0.93 0.07 1.86-0.47 2.44-1.17z" />
    </svg>
  );
}

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-none border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-800">
      <span className="h-2 w-2 rounded-none bg-emerald-500" />
      Live
    </span>
  );
}

function ComingSoonBadge({ label = "Coming Soon" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-none border border-amber-500/40 bg-amber-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-800">
      <Sparkles className="h-3 w-3" />
      {label}
    </span>
  );
}

const LAYER_SHADES: Record<string, string> = {
  "pipelines-recipes": "bg-indigo-50/80 border-indigo-200 hover:border-indigo-400",
  "data-planes": "bg-emerald-50/80 border-emerald-200 hover:border-emerald-400",
  "task-routing": "bg-sky-50/85 border-sky-200 hover:border-sky-400",
  "inference-engines": "bg-amber-50/75 border-amber-200 hover:border-amber-400",
  "hosting-tunnels": "bg-slate-100/85 border-slate-300 hover:border-slate-400",
};

export function ArchitectureSection() {
  const [activePlaneId, setActivePlaneId] = useState<string>("task-routing");
  const [hotSwapId, setHotSwapId] = useState<string>(HOT_SWAP_TARGETS[0]?.id ?? "freetoken");

  const activePlane =
    ARCHITECTURE_PLANES.find((p) => p.id === activePlaneId) ?? ARCHITECTURE_PLANES[0];
  const activeRoute = HOT_SWAP_TARGETS.find((t) => t.id === hotSwapId) ?? HOT_SWAP_TARGETS[0];

  if (!activePlane || !activeRoute) {
    return null;
  }

  const cardRing = (id: string) => {
    const shade = LAYER_SHADES[id] ?? "bg-card border-border";
    return activePlaneId === id
      ? `${shade} border-primary ring-2 ring-primary/35 shadow-md`
      : shade;
  };

  return (
    <section
      id="architecture"
      className="mx-auto max-w-6xl px-6 py-20 border-t border-border scroll-mt-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            System Architecture &amp; Layered Abstraction
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            From Hosting &amp; Tunnels to Hot-Swappable Pipelines
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Built bottom-up from{" "}
            <strong className="font-medium text-foreground">Local/Cloud Hosting</strong>,{" "}
            <strong className="font-medium text-foreground">
              Inference Engines &amp; Cloud Endpoints
            </strong>
            , and <strong className="font-medium text-foreground">Dynamic Task Routing</strong> up
            to{" "}
            <strong className="font-medium text-foreground">
              Long-Horizon Pipelines &amp; Recipes
            </strong>
            . Swap models anytime without touching pipeline code.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start">
          <LiveBadge />
          <ComingSoonBadge label="Coming Soon (Roadmap)" />
        </div>
      </div>

      {/* Interactive 5-Layer Architecture Stack + Inspector */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 space-y-2.5">
          {/* LAYER 5: Task Pipelines & Recipes (Highest Abstraction) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActivePlaneId("pipelines-recipes")}
            onKeyDown={(e) => e.key === "Enter" && setActivePlaneId("pipelines-recipes")}
            className={`cursor-pointer rounded-none border p-4 transition-all ${cardRing("pipelines-recipes")}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-noneg bg-indigo-100 text-indigo-700">
                  <Layers className="h-4.5 w-4.5" />
                </span>
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-700">
                    Layer 5 · Top Abstraction Layer (:8003)
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
                    Long-Horizon Task Pipelines &amp; Reusable Recipes
                  </h3>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="rounded-none border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-800">
                  0 Edits on Model Swap
                </span>
                <LiveBadge />
              </div>
            </div>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-noneg border border-indigo-200/80 bg-white/85 p-3">
                <div className="flex items-center justify-between gap-1 text-sm font-semibold text-foreground">
                  <span className="flex items-center gap-1.5">
                    <Workflow className="h-4 w-4 text-indigo-600" />
                    Long-Horizon Task Pipelines
                  </span>
                  <LiveBadge />
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                  Combines <strong className="text-foreground">DataC + DataS + Tasks</strong> via
                  NetworkX DiGraph &amp; LangGraph Yield-and-Sleep + HITL.
                </p>
              </div>
              <div className="rounded-noneg border border-indigo-200/80 bg-white/85 p-3">
                <div className="flex items-center justify-between gap-1 text-sm font-semibold text-foreground">
                  <span className="flex items-center gap-1.5">
                    <Zap className="h-4 w-4 text-indigo-600" />
                    11 Reusable Recipes
                  </span>
                  <LiveBadge />
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                  Declarative industry templates (
                  <code className="font-mono text-xs">generic_e2e</code>) decoupled from model IDs.
                </p>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs">
              <ComingSoonBadge label="Coming Soon: Visual DAG/KG UI (v0.5) · Postgres/OTel/RBAC (v1.0)" />
            </div>
          </div>

          <div className="flex justify-center text-primary/70" aria-hidden="true">
            <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <ArrowUp className="h-4 w-4 text-primary" />
              <span>Composes DataC + DataS + Model-Agnostic Tasks</span>
            </div>
          </div>

          {/* LAYER 4: Data Hygiene, Data Streaming & Knowledge Graph */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActivePlaneId("data-planes")}
            onKeyDown={(e) => e.key === "Enter" && setActivePlaneId("data-planes")}
            className={`cursor-pointer rounded-none border p-4 transition-all ${cardRing("data-planes")}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-noneg bg-emerald-100 text-emerald-700">
                  <Database className="h-4.5 w-4.5" />
                </span>
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Layer 4 · Data Planes (:8001 · :8002 · :8088)
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
                    Data Collection (DataC), Data Streaming (DataS) &amp; Knowledge Graph
                  </h3>
                </div>
              </div>
              <LiveBadge />
            </div>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              <div className="rounded-noneg border border-emerald-200/80 bg-white/85 p-3">
                <div className="flex items-center justify-between gap-1 text-sm font-semibold">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    DataC Collection
                  </span>
                  <LiveBadge />
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                  Buckets/S3, Quarantine, 5 Chunkers, Vector DB
                </p>
              </div>
              <div className="rounded-noneg border border-emerald-200/80 bg-white/85 p-3">
                <div className="flex items-center justify-between gap-1 text-sm font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Radio className="h-4 w-4 text-emerald-600" />
                    DataS Streaming
                  </span>
                  <LiveBadge />
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                  Ring Buffer, SSE, Webhook Wakeups
                </p>
              </div>
              <div className="rounded-noneg border border-emerald-200/80 bg-white/85 p-3">
                <div className="flex items-center justify-between gap-1 text-sm font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Network className="h-4 w-4 text-emerald-600" />
                    MQTT Broker
                  </span>
                  <ComingSoonBadge label="v0.3" />
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                  Background <code className="font-mono">skhy/sensors/#</code> ingest
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center text-primary/70" aria-hidden="true">
            <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <ArrowUp className="h-4 w-4 text-primary" />
              <span>Stable Task API Contract (Hot-Swappable Model Routing)</span>
            </div>
          </div>

          {/* LAYER 3: Tasks & Dynamic Task Routing (Interactive Hot-Swap) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActivePlaneId("task-routing")}
            onKeyDown={(e) => e.key === "Enter" && setActivePlaneId("task-routing")}
            className={`cursor-pointer rounded-none border p-4 transition-all ${cardRing("task-routing")}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-noneg bg-sky-100 text-sky-700">
                  <RefreshCw className="h-4.5 w-4.5" />
                </span>
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700">
                    Layer 3 · Abstraction &amp; Routing Contract (:8000)
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
                    Tasks &amp; Hot-Swappable Task Routing (AI Gateway)
                  </h3>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <LiveBadge />
                <ComingSoonBadge label="Multi-Node Cluster v1.0" />
              </div>
            </div>

            {/* Interactive Hot-Swap Routing Selector */}
            <div
              className="mt-3 rounded-noneg border border-sky-200/90 bg-white/90 p-3.5 space-y-2.5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700">
                  Interactive Hot-Swap Demo · Click to Reroute Task
                </span>
                <span className="font-mono text-xs text-emerald-700 font-semibold">
                  Task API &amp; Pipeline: Unchanged
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {HOT_SWAP_TARGETS.map((target) => (
                  <button
                    key={target.id}
                    type="button"
                    onClick={() => {
                      setHotSwapId(target.id);
                      setActivePlaneId("task-routing");
                    }}
                    className={`rounded-none border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      hotSwapId === target.id
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-secondary/60 text-foreground hover:bg-muted"
                    }`}
                  >
                    {target.label}
                  </button>
                ))}
              </div>
              <div className="grid gap-2 sm:grid-cols-3 rounded-none bg-slate-950 px-3.5 py-2.5 font-mono text-xs text-slate-200">
                <div>
                  <span className="text-slate-400">TASK API:</span>{" "}
                  <span className="text-emerald-400">clinical.summarize</span>
                </div>
                <div>
                  <span className="text-slate-400">ENGINE:</span>{" "}
                  <span className="text-sky-300">{activeRoute.engine}</span>
                </div>
                <div>
                  <span className="text-slate-400">MODEL:</span>{" "}
                  <span className="text-amber-300">{activeRoute.model}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center text-primary/70" aria-hidden="true">
            <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <ArrowUp className="h-4 w-4 text-primary" />
              <span>Dispatches to Local Runtimes &amp; Cloud AI Endpoints</span>
            </div>
          </div>

          {/* LAYER 2: Inference Engines & Cloud AI Endpoints */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActivePlaneId("inference-engines")}
            onKeyDown={(e) => e.key === "Enter" && setActivePlaneId("inference-engines")}
            className={`cursor-pointer rounded-none border p-4 transition-all ${cardRing("inference-engines")}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-noneg bg-amber-100 text-amber-800">
                  <Cpu className="h-4.5 w-4.5" />
                </span>
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-800">
                    Layer 2 · Execution &amp; Model Endpoints
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
                    Model Inference Engines &amp; Cloud AI Endpoints
                  </h3>
                </div>
              </div>
              <LiveBadge />
            </div>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-noneg border border-amber-200/80 bg-white/85 p-3 space-y-2">
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Server className="h-4 w-4 text-amber-700" />
                    Local / Self-Hosted Engines
                  </span>
                  <LiveBadge />
                </div>
                <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                  {[
                    "FreeToken MoE",
                    "llama.cpp",
                    "OpenVINO",
                    "ONNX",
                    "Apple MLX",
                    "vLLM",
                    "SGLang",
                  ].map((eng) => (
                    <span key={eng} className="rounded-none bg-amber-100/70 px-2 py-0.5 text-foreground">
                      {eng}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-noneg border border-amber-200/80 bg-white/85 p-3 space-y-2">
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span className="flex items-center gap-1.5">
                    <DoublewordIcon />
                    Cloud AI Endpoints
                  </span>
                  <LiveBadge />
                </div>
                <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                  {[
                    "Doubleword",
                    "Anthropic",
                    "OpenAI",
                    "Gemini",
                    "AWS Bedrock",
                    "Hugging Face",
                  ].map((ep) => (
                    <span
                      key={ep}
                      className={`rounded-none px-2 py-0.5 ${
                        ep === "Doubleword"
                          ? "border border-violet-500/30 bg-violet-500/10 font-semibold text-violet-700"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      {ep}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center text-primary/70" aria-hidden="true">
            <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <ArrowUp className="h-4 w-4 text-primary" />
              <span>Runs on Local Hardware or Multi-Cloud via Public/Private Tunnel</span>
            </div>
          </div>

          {/* LAYER 1: Hosting Plane (Local vs Multi-Cloud + Tunnels) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActivePlaneId("hosting-tunnels")}
            onKeyDown={(e) => e.key === "Enter" && setActivePlaneId("hosting-tunnels")}
            className={`cursor-pointer rounded-none border p-4 transition-all ${cardRing("hosting-tunnels")}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-noneg bg-slate-200 text-slate-700">
                  <HardDrive className="h-4.5 w-4.5" />
                </span>
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-700">
                    Layer 1 · Foundation Infrastructure
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
                    Hosting (OS / Machine Tiers / Multi-Cloud) &amp; Tunnels
                  </h3>
                </div>
              </div>
              <LiveBadge />
            </div>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {/* Local Hosting: OS + Machine Type Icons */}
              <div className="rounded-noneg border border-slate-300/80 bg-white/85 p-3 space-y-2.5">
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span className="flex items-center gap-1.5">
                    <HardDrive className="h-4 w-4 text-slate-700" />
                    Local OS &amp; Machine Tiers
                  </span>
                  <LiveBadge />
                </div>

                {/* OS Icons */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 rounded-none border border-border bg-card px-2 py-0.5 font-semibold">
                    <WindowsIcon /> Windows
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-none border border-border bg-card px-2 py-0.5 font-semibold">
                    <Terminal className="h-3.5 w-3.5 text-slate-700" /> Linux
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-none border border-border bg-card px-2 py-0.5 font-semibold">
                    <AppleIcon /> macOS
                  </span>
                </div>

                {/* Machine Type Icons */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-border/60 text-xs font-mono">
                  <span className="inline-flex items-center gap-1 rounded-none bg-slate-100 px-2 py-0.5 text-foreground">
                    <Laptop className="h-3.5 w-3.5 text-primary" /> CPU Laptop (Tier 0)
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-none bg-slate-100 px-2 py-0.5 text-foreground">
                    <Monitor className="h-3.5 w-3.5 text-primary" /> Edge GPU (Tier 1–3)
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-none bg-slate-100 px-2 py-0.5 text-foreground">
                    <Server className="h-3.5 w-3.5 text-primary" /> Multi-GPU (Tier 5–6)
                  </span>
                </div>
              </div>

              {/* Multi-Cloud + Tunnel */}
              <div className="rounded-noneg border border-slate-300/80 bg-white/85 p-3 space-y-2.5">
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Cloud className="h-4 w-4 text-slate-700" />
                    Multi-Cloud &amp; Tunnels
                  </span>
                  <LiveBadge />
                </div>

                {/* Cloud Provider Icons */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                  <span className="inline-flex items-center gap-1 rounded-none border border-border bg-card px-2 py-0.5 font-semibold">
                    <AwsIcon /> AWS
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-none border border-border bg-card px-2 py-0.5 font-semibold">
                    <GcpIcon /> GCP
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-none border border-border bg-card px-2 py-0.5 font-semibold">
                    <AzureIcon /> Azure
                  </span>
                  <span className="rounded-none bg-muted px-2 py-0.5 text-muted-foreground">
                    Lambda · RunPod
                  </span>
                </div>

                {/* Public vs Private Tunnel Branch */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-border/60 text-xs font-mono">
                  <span className="inline-flex items-center gap-1 rounded-none bg-emerald-500/15 px-2 py-0.5 text-emerald-800">
                    <Globe className="h-3.5 w-3.5" /> Public Allowlist
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-none bg-emerald-500/15 px-2 py-0.5 text-emerald-800">
                    <Lock className="h-3.5 w-3.5" /> Private Tailscale
                  </span>
                  <ComingSoonBadge label="WireGuard / PrivateLink" />
                </div>
              </div>
            </div>
          </div>

          <p className="pt-1 text-center font-mono text-xs text-muted-foreground">
            Click any layer above to inspect ports, packages, CLI commands, and roadmap status
          </p>
        </div>

        {/* Active Plane Inspector */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 rounded-none border border-border bg-card p-6 space-y-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Layer {activePlane.layerNumber} · {activePlane.role}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-foreground">
                {activePlane.name}
                {activePlane.formerName ? (
                  <span className="ml-2 text-sm font-normal text-muted-foreground">
                    ({activePlane.formerName})
                  </span>
                ) : null}
              </h3>
            </div>
            <span className="rounded-none bg-accent px-2.5 py-1 font-mono text-xs font-semibold text-accent-foreground">
              {activePlane.port}
            </span>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">{activePlane.summary}</p>

          <div className="space-y-2">
            <span className="block text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Built &amp; Live Capabilities
            </span>
            <ul className="space-y-2 text-xs text-foreground">
              {activePlane.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-none bg-emerald-500" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {activePlane.comingSoon && activePlane.comingSoon.length > 0 ? (
            <div className="space-y-2 rounded-noneg border border-amber-500/30 bg-amber-500/5 p-3">
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                <Sparkles className="h-3.5 w-3.5" />
                Coming Soon (From ROADMAP.md)
              </span>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                {activePlane.comingSoon.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-none bg-amber-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border text-xs">
            <div>
              <span className="text-muted-foreground block">Package</span>
              <code className="font-mono text-foreground">{activePlane.packagePath}</code>
            </div>
            <div>
              <span className="text-muted-foreground block">CLI / Binary</span>
              <code className="font-mono text-primary">{activePlane.cliCommand}</code>
            </div>
          </div>

          {/* Layer selector pills */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border">
            {ARCHITECTURE_PLANES.map((plane) => (
              <button
                key={plane.id}
                type="button"
                onClick={() => setActivePlaneId(plane.id)}
                className={`rounded-none px-2.5 py-1 text-xs font-medium transition-colors ${
                  activePlaneId === plane.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                L{plane.layerNumber} · {plane.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4-step End-to-End Execution Flow */}
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {WORKFLOW_STEPS.map((s) => (
          <div key={s.step} className="rounded-none border border-border bg-card p-5 space-y-2">
            <span className="font-mono text-xs font-bold text-primary">STEP {s.step}</span>
            <h4 className="font-display text-base font-bold text-foreground">{s.title}</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">{s.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
