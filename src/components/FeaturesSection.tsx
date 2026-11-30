import { GitBranch, Layers, Cpu, ShieldCheck, Radio, Terminal } from "lucide-react";

const CORE_CAPABILITIES = [
  {
    tag: "01",
    icon: Cpu,
    title: "AI Gateway (formerly Vidur)",
    body: "Unified model registry, VRAM safety guard, MCP tool proxy, and 22-domain execution on port 8000.",
  },
  {
    tag: "02",
    icon: ShieldCheck,
    title: "DataC Acquisition & Hygiene",
    body: "Ingests folders, S3 buckets, web & PDFs with heuristic malware quarantine and 5 context-window chunkers.",
  },
  {
    tag: "03",
    icon: Radio,
    title: "DataS Real-Time Telemetry",
    body: "Dual-ingress HTTP/MQTT circular ring buffer, live SSE egress, and webhook triggers for sleeping missions.",
  },
  {
    tag: "04",
    icon: Terminal,
    title: "Unified CLI & Desktop Studio",
    body: "Full API parity between the interactive aimiddleware CLI (with on-demand chat) and the React/Electron cockpit.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="mx-auto max-w-6xl px-6 py-20 border-t border-border scroll-mt-16"
    >
      <div className="max-w-3xl space-y-3">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
          Features · Recipes &amp; Task Pipelines
        </p>
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Reusable Recipes &amp; NetworkX Task Pipelines
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed">
          Move from ad-hoc prompts to repeatable, hardware-aware orchestration. AI Middleware
          separates <strong className="font-medium text-foreground">Recipes</strong> (reusable
          12-stage templates) from <strong className="font-medium text-foreground">Projects</strong>{" "}
          (isolated, auditable runs) and{" "}
          <strong className="font-medium text-foreground">Task Pipelines</strong>{" "}
          (dependency-ordered execution DAGs).
        </p>
      </div>

      {/* Recipes & Task Pipelines Deep Dive */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              <Layers className="h-4 w-4" />
              <span>Reusable Recipes (scripts/recipes/)</span>
            </div>
            <span className="rounded-full bg-muted px-2.5 py-0.5 font-mono text-[11px] text-foreground">
              11 Built-In + Custom
            </span>
          </div>

          <h3 className="font-display text-xl font-bold">
            12-Stage End-to-End Orchestration Templates
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Auto-discovered via AST metadata at CLI startup without paying heavy ML import overhead.
            Each run prompts for a unique Step 0 Project Name and persists an isolated{" "}
            <code className="font-mono text-xs bg-muted px-1 rounded">
              projects/&lt;id&gt;/project.json
            </code>
            .
          </p>

          <ol className="grid grid-cols-2 gap-2 text-xs text-muted-foreground pt-2">
            <li className="rounded-md bg-secondary/70 px-3 py-2">
              <strong className="text-foreground">1. Model Search:</strong> HF Hub + local catalog
            </li>
            <li className="rounded-md bg-secondary/70 px-3 py-2">
              <strong className="text-foreground">2. Compute Check:</strong> RAM/VRAM feasibility
            </li>
            <li className="rounded-md bg-secondary/70 px-3 py-2">
              <strong className="text-foreground">3. DataC Ingest:</strong> Quarantine &amp;
              chunking
            </li>
            <li className="rounded-md bg-secondary/70 px-3 py-2">
              <strong className="text-foreground">4. TrustGraph KG:</strong> Ontology &amp; replay
            </li>
          </ol>

          <div className="rounded-lg bg-slate-950 text-slate-100 p-3 font-mono text-xs overflow-x-auto">
            <code>aimiddleware recipe run scientific_discovery</code>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              <GitBranch className="h-4 w-4" />
              <span>NetworkX Task Pipelines</span>
            </div>
            <span className="rounded-full bg-muted px-2.5 py-0.5 font-mono text-[11px] text-foreground">
              DAG + VRAM Guard
            </span>
          </div>

          <h3 className="font-display text-xl font-bold">
            Dependency-Ordered Multi-Model Execution
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Chain multi-modal stages (e.g., YOLO detection → centroid velocity, or DataC bucket
            ingest → clinical RAG) into a{" "}
            <code className="font-mono text-xs bg-muted px-1 rounded">networkx.DiGraph</code>. When
            GPU/RAM limits concurrent models, AI Gateway automatically switches to safe sequential
            execution.
          </p>

          <div className="rounded-lg border border-border bg-secondary/50 p-3.5 font-mono text-[11px] text-foreground space-y-1">
            <div className="text-muted-foreground"># ASCII DAG Inspection (CLI &amp; API)</div>
            <div>[ingest_bucket] ──▶ [chunk_context] ──▶ [clinical_rag]</div>
            <div className="pl-32 text-primary">└─ sequential mode (VRAM guard: 8GB)</div>
          </div>

          <div className="rounded-lg bg-slate-950 text-slate-100 p-3 font-mono text-xs overflow-x-auto">
            <code>aimiddleware pipeline-graph clinical_rag</code>
          </div>
        </div>
      </div>

      {/* 4 Core Plane Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CORE_CAPABILITIES.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.tag} className="rounded-xl border border-border bg-card p-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <Icon className="h-4 w-4 text-primary" />
                <span className="font-mono text-xs text-muted-foreground">{item.tag}</span>
              </div>
              <h3 className="font-display text-base font-bold text-foreground">{item.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.body}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
