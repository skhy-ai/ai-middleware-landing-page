import {
  GitBranch,
  Layers,
  Cpu,
  ShieldCheck,
  Radio,
  Terminal,
  Search,
  Gauge,
  Network,
  ArrowRight,
  Lock,
  Sparkles,
} from "lucide-react";

const RECIPE_STAGES = [
  { step: "01", label: "Model Search", sub: "HF + Local", icon: Search },
  { step: "02", label: "Compute Check", sub: "RAM / VRAM", icon: Gauge },
  { step: "03", label: "DataC Ingest", sub: "Quarantine", icon: ShieldCheck },
  { step: "04", label: "Knowledge Graph", sub: "Ontology", icon: Network },
] as const;

const FOOTPRINT_BARS = [
  { label: "Local Sovereign", pct: 12, metric: "$0 / hr" },
  { label: "FreeToken Hybrid", pct: 38, metric: "1x GPU + RAM" },
  { label: "Cloud 8x H100", pct: 100, metric: "8x Cluster" },
] as const;

const CORE_CAPABILITIES = [
  {
    tag: "01",
    icon: Cpu,
    title: "AI Gateway",
    subtitle: "Formerly Vidur",
    summary: "Unified model routing & VRAM safety guard.",
    pills: ["Port 8000", "22 Domains", "MCP Proxy"],
  },
  {
    tag: "02",
    icon: ShieldCheck,
    title: "DataC · Data Collection",
    subtitle: "Ingestion & Hygiene · :8002",
    summary:
      "Collects folders, S3 buckets, RSS/OPML feeds, web & PDFs with malware quarantine, feature engineering, and 5 context-window chunkers.",
    pills: ["S3 / RSS / PDF / Web", "Quarantine", "5 Chunkers"],
  },
  {
    tag: "03",
    icon: Radio,
    title: "DataS · Data Streaming",
    subtitle: "Live Telemetry · :8001",
    summary:
      "Streams real-time IoT, ROS2 & sensor feeds via a circular ring buffer, SSE egress & webhook wakeups.",
    pills: ["HTTP / MQTT", "Ring Buffer", "Live SSE"],
  },
  {
    tag: "04",
    icon: Terminal,
    title: "CLI & Desktop Studio",
    subtitle: "Full Parity",
    summary: "Interactive CLI (Beta) & React/Electron cockpit.",
    pills: ["CLI · Beta", "On-Demand Chat", "Post-Quantum Vault"],
  },
] as const;

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="mx-auto max-w-6xl px-6 py-20 border-t border-border scroll-mt-16"
    >
      <div className="max-w-2xl space-y-2.5">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
          Features · Visual Orchestration
        </p>
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Recipes, NetworkX DAGs &amp; Core Planes
        </h2>
        <p className="text-sm text-muted-foreground">
          Hardware-aware orchestration with visual pipelines, VRAM-guarded execution, and zero-bloat
          modular planes.
        </p>
      </div>

      {/* Visual Deep Dive: Recipes Flow + NetworkX DAG */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Left: Recipes Visual Flow + Footprint Graph */}
        <div className="rounded-none border border-border bg-card p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                <Layers className="h-4 w-4" />
                <span>Reusable Recipes</span>
              </div>
              <span className="rounded-none bg-muted px-2.5 py-0.5 font-mono text-[11px] text-foreground">
                11 Built-In · 12 Stages
              </span>
            </div>

            <h3 className="font-display text-xl font-bold">
              AST-Discovered Orchestration Templates
            </h3>

            {/* 4-Stage Visual Flow */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {RECIPE_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                return (
                  <div
                    key={stage.step}
                    className="relative rounded-noneg border border-border bg-secondary/50 p-3 flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-none bg-primary/10 text-primary">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {stage.step}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-foreground leading-tight">
                      {stage.label}
                    </div>
                    <div className="text-[11px] text-muted-foreground">{stage.sub}</div>
                    {idx < RECIPE_STAGES.length - 1 && (
                      <ArrowRight
                        className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-primary/60 z-10 bg-card rounded-none"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Hardware Cost / Footprint Comparison Graph */}
            <div className="rounded-noneg border border-border bg-secondary/30 p-4 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                <span>COMPUTE FOOTPRINT &amp; COST</span>
                <span className="text-primary font-semibold">Up to 88% Lower</span>
              </div>
              <div className="space-y-2">
                {FOOTPRINT_BARS.map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-foreground">{bar.label}</span>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {bar.metric}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-none bg-muted overflow-hidden">
                      <div
                        className={`h-full rounded-none ${
                          bar.pct < 50 ? "bg-primary" : "bg-muted-foreground/40"
                        }`}
                        style={{ width: `${bar.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-noneg bg-slate-950 text-slate-100 p-3 font-mono text-xs overflow-x-auto">
            <code>aimiddleware recipe run scientific_discovery</code>
          </div>
        </div>

        {/* Right: NetworkX Task Pipeline SVG Graph */}
        <div className="rounded-none border border-border bg-card p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                <GitBranch className="h-4 w-4" />
                <span>NetworkX Task Pipelines</span>
              </div>
              <span className="rounded-none bg-muted px-2.5 py-0.5 font-mono text-[11px] text-foreground">
                DAG + VRAM Guard
              </span>
            </div>

            <h3 className="font-display text-xl font-bold">Dependency-Ordered Multi-Model DAG</h3>

            {/* Visual SVG DAG Graph */}
            <div className="rounded-noneg border border-border bg-secondary/30 p-3">
              <svg
                viewBox="0 0 520 185"
                className="w-full h-auto"
                role="img"
                aria-label="NetworkX Task Pipeline DAG showing DataC Ingest feeding Chunker, branching to FreeToken MoE and Knowledge Graph with VRAM Guard sequential fallback into Audit Output"
              >
                <defs>
                  <marker
                    id="dag-arrow"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" className="fill-primary" />
                  </marker>
                </defs>

                {/* Edges */}
                <line
                  x1="110"
                  y1="92"
                  x2="148"
                  y2="92"
                  className="stroke-primary/70"
                  strokeWidth="2"
                  markerEnd="url(#dag-arrow)"
                />
                <path
                  d="M 248 82 C 275 82, 270 42, 298 42"
                  fill="none"
                  className="stroke-primary/70"
                  strokeWidth="2"
                  markerEnd="url(#dag-arrow)"
                />
                <path
                  d="M 248 102 C 275 102, 270 142, 298 142"
                  fill="none"
                  className="stroke-primary/70"
                  strokeWidth="2"
                  markerEnd="url(#dag-arrow)"
                />
                {/* Sequential VRAM Guard edge between parallel branches */}
                <line
                  x1="355"
                  y1="66"
                  x2="355"
                  y2="116"
                  className="stroke-amber-500"
                  strokeWidth="1.75"
                  strokeDasharray="4 3"
                  markerEnd="url(#dag-arrow)"
                />
                <path
                  d="M 412 42 C 434 42, 430 82, 444 82"
                  fill="none"
                  className="stroke-primary/70"
                  strokeWidth="2"
                  markerEnd="url(#dag-arrow)"
                />
                <path
                  d="M 412 142 C 434 142, 430 102, 444 102"
                  fill="none"
                  className="stroke-primary/70"
                  strokeWidth="2"
                  markerEnd="url(#dag-arrow)"
                />

                {/* Node 1: DataC Ingest */}
                <rect
                  x="8"
                  y="68"
                  width="102"
                  height="48"
                  rx="8"
                  className="fill-card stroke-border"
                  strokeWidth="1.5"
                />
                <text
                  x="59"
                  y="89"
                  textAnchor="middle"
                  className="fill-foreground text-[11px] font-semibold"
                >
                  DataC Ingest
                </text>
                <text
                  x="59"
                  y="105"
                  textAnchor="middle"
                  className="fill-muted-foreground text-[9px] font-mono"
                >
                  Quarantine
                </text>

                {/* Node 2: Chunker */}
                <rect
                  x="150"
                  y="68"
                  width="98"
                  height="48"
                  rx="8"
                  className="fill-card stroke-border"
                  strokeWidth="1.5"
                />
                <text
                  x="199"
                  y="89"
                  textAnchor="middle"
                  className="fill-foreground text-[11px] font-semibold"
                >
                  5x Chunker
                </text>
                <text
                  x="199"
                  y="105"
                  textAnchor="middle"
                  className="fill-muted-foreground text-[9px] font-mono"
                >
                  Context Fit
                </text>

                {/* Node 3A: FreeToken MoE */}
                <rect
                  x="300"
                  y="18"
                  width="112"
                  height="48"
                  rx="8"
                  className="fill-accent stroke-primary/60"
                  strokeWidth="1.5"
                />
                <text
                  x="356"
                  y="39"
                  textAnchor="middle"
                  className="fill-foreground text-[11px] font-semibold"
                >
                  FreeToken MoE
                </text>
                <text
                  x="356"
                  y="55"
                  textAnchor="middle"
                  className="fill-primary text-[9px] font-mono"
                >
                  Local / Hybrid
                </text>

                {/* Node 3B: Knowledge Graph */}
                <rect
                  x="300"
                  y="118"
                  width="112"
                  height="48"
                  rx="8"
                  className="fill-card stroke-border"
                  strokeWidth="1.5"
                />
                <text
                  x="356"
                  y="139"
                  textAnchor="middle"
                  className="fill-foreground text-[11px] font-semibold"
                >
                  Knowledge Graph
                </text>
                <text
                  x="356"
                  y="155"
                  textAnchor="middle"
                  className="fill-muted-foreground text-[9px] font-mono"
                >
                  Replay &amp; Cite
                </text>

                {/* VRAM Guard label */}
                <rect
                  x="294"
                  y="81"
                  width="124"
                  height="20"
                  rx="10"
                  className="fill-amber-500/15 stroke-amber-500/50"
                  strokeWidth="1"
                />
                <text
                  x="356"
                  y="94"
                  textAnchor="middle"
                  className="fill-amber-600 dark:fill-amber-400 text-[9px] font-mono font-semibold"
                >
                  8GB VRAM Sequential
                </text>

                {/* Node 4: Output */}
                <rect
                  x="446"
                  y="68"
                  width="68"
                  height="48"
                  rx="8"
                  className="fill-primary/15 stroke-primary"
                  strokeWidth="1.5"
                />
                <text
                  x="480"
                  y="89"
                  textAnchor="middle"
                  className="fill-foreground text-[11px] font-semibold"
                >
                  Output
                </text>
                <text
                  x="480"
                  y="105"
                  textAnchor="middle"
                  className="fill-primary text-[9px] font-mono"
                >
                  Audited
                </text>
              </svg>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 rounded-none bg-secondary/70 px-2.5 py-1">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Auto-switches to sequential when VRAM is tight
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-none bg-secondary/70 px-2.5 py-1">
                <Lock className="h-3.5 w-3.5 text-primary" />
                Full CLI &amp; Desktop UI DAG parity
              </span>
            </div>
          </div>

          <div className="rounded-noneg bg-slate-950 text-slate-100 p-3 font-mono text-xs overflow-x-auto">
            <code>aimiddleware pipeline-graph clinical_rag</code>
          </div>
        </div>
      </div>

      {/* DataC (Data Collection) vs. DataS (Data Streaming) Explainer */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-none border border-border bg-card p-6 space-y-3">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              <ShieldCheck className="h-4 w-4" />
              <span>DataC — Data Collection &amp; Hygiene</span>
            </div>
            <span className="rounded-none bg-muted px-2.5 py-0.5 font-mono text-[11px] text-foreground">
              Port 8002 · datac-engine
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            <strong className="font-semibold text-foreground">DataC</strong> handles batch and
            document <strong className="font-semibold text-foreground">data collection</strong> from
            local folders, S3 buckets, RSS feeds, web pages, and PDFs. Every file passes through a
            heuristic malware quarantine sandbox and 5 context-window chunking strategies before
            entering your vector store or Knowledge Graph.
          </p>
        </div>

        <div className="rounded-none border border-border bg-card p-6 space-y-3">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              <Radio className="h-4 w-4" />
              <span>DataS — Data Streaming &amp; Telemetry</span>
            </div>
            <span className="rounded-none bg-muted px-2.5 py-0.5 font-mono text-[11px] text-foreground">
              Port 8001 · datas-stream
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            <strong className="font-semibold text-foreground">DataS</strong> handles continuous{" "}
            <strong className="font-semibold text-foreground">data streaming</strong> for IoT, ROS2,
            acoustic, and RF telemetry. It buffers live packets in a high-throughput circular ring
            buffer, dispatches Server-Sent Events (SSE) to Desktop Studio, and fires webhook wakeups
            to resume sleeping Orchestrator missions.
          </p>
        </div>
      </div>

      {/* 4 Core Plane Cards (Icon-first, low-text) */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CORE_CAPABILITIES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.tag}
              className="rounded-none border border-border bg-card p-5 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-noneg bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{item.tag}</span>
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-foreground">{item.title}</h3>
                  <p className="font-mono text-[11px] text-primary">{item.subtitle}</p>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.summary}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.pills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-none bg-secondary px-2 py-0.5 font-mono text-[10px] text-foreground"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
