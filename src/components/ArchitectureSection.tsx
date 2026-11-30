import { useState } from "react";
import { ARCHITECTURE_PLANES } from "@/data/middleware-data";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Mission & DAG Dispatch",
    detail:
      "Operator or CLI submits a recipe/mission to aimiddleware Orchestrator (:8003). LangGraph checkpoints initial state in SQLite/PostgreSQL.",
  },
  {
    step: "02",
    title: "AI Gateway Routing",
    detail:
      "AI Gateway (:8000, formerly Vidur) evaluates VRAM/RAM via HardwareMonitor and routes tasks to FreeToken MoE (:1919), OpenVINO/MLX, or cloud VPCs.",
  },
  {
    step: "03",
    title: "Yield-and-Sleep & Webhooks",
    detail:
      "Long-horizon nodes sleep with zero polling. DataS (:8001) streams IoT/ROS2 telemetry via SSE and fires webhooks to wake sleeping DAGs.",
  },
  {
    step: "04",
    title: "HITL Gate & Knowledge Push",
    detail:
      "High-consequence actions pause at AWAITING_HITL for cryptographic approval, then push summaries to DataC (:8002) and Knowledge Graph (:8088).",
  },
];

export function ArchitectureSection() {
  const [activePlaneId, setActivePlaneId] = useState<string>("ai-gateway");
  const activePlane =
    ARCHITECTURE_PLANES.find((p) => p.id === activePlaneId) ?? ARCHITECTURE_PLANES[0];

  return (
    <section
      id="architecture"
      className="mx-auto max-w-6xl px-6 py-20 border-t border-border scroll-mt-16"
    >
      <div className="max-w-3xl space-y-3">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
          System Architecture &amp; How It Works
        </p>
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Decoupled Planes Powered by AI Gateway
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed">
          From <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">README.md</code>{" "}
          and <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">RUNBOOK.md</code>:
          every plane runs as an independent microservice daemon or inside the unified Desktop
          Studio Cockpit. Click any plane below to inspect its port, role, and CLI.
        </p>
      </div>

      {/* Interactive SVG Architecture Graphic */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 rounded-xl border border-border bg-secondary/30 p-4 sm:p-6">
          <svg
            viewBox="0 0 720 430"
            role="img"
            aria-label="AI Middleware decoupled system architecture diagram showing Desktop Studio, aimiddleware Orchestrator, AI Gateway, FreeToken, DataS, DataC, and Knowledge Graph"
            className="w-full h-auto select-none"
          >
            <defs>
              <marker
                id="arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
              </marker>
              <marker
                id="arrow-muted"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
              </marker>
            </defs>

            {/* Top: Operator / Desktop Studio */}
            <g onClick={() => setActivePlaneId("knowledge-graph")} className="cursor-pointer">
              <rect
                x="210"
                y="16"
                width="300"
                height="56"
                rx="10"
                fill={activePlaneId === "knowledge-graph" ? "#e0f2fe" : "#ffffff"}
                stroke={activePlaneId === "knowledge-graph" ? "#0284c7" : "#cbd5e1"}
                strokeWidth="2"
              />
              <text
                x="360"
                y="39"
                textAnchor="middle"
                className="fill-slate-900 text-[13px] font-bold"
              >
                Desktop Studio Cockpit (:5173) &amp; CLI
              </text>
              <text
                x="360"
                y="57"
                textAnchor="middle"
                className="fill-slate-500 text-[11px] font-mono"
              >
                React 19 / Electron · Knowledge Graph (:8088)
              </text>
            </g>

            {/* Arrows down from UI */}
            <line
              x1="290"
              y1="72"
              x2="180"
              y2="122"
              stroke="#0284c7"
              strokeWidth="1.8"
              markerEnd="url(#arrow)"
            />
            <line
              x1="430"
              y1="72"
              x2="530"
              y2="122"
              stroke="#0284c7"
              strokeWidth="1.8"
              markerEnd="url(#arrow)"
            />

            {/* Middle Left: Control Plane */}
            <g onClick={() => setActivePlaneId("orchestrator")} className="cursor-pointer">
              <rect
                x="30"
                y="128"
                width="270"
                height="94"
                rx="12"
                fill={activePlaneId === "orchestrator" ? "#e0f2fe" : "#ffffff"}
                stroke={activePlaneId === "orchestrator" ? "#0284c7" : "#cbd5e1"}
                strokeWidth="2"
              />
              <text x="48" y="152" className="fill-sky-700 text-[10px] font-mono font-bold">
                CONTROL PLANE · :8003
              </text>
              <text x="48" y="173" className="fill-slate-900 text-[14px] font-bold">
                aimiddleware Orchestrator
              </text>
              <text x="48" y="192" className="fill-slate-600 text-[11px]">
                LangGraph DAG · Yield &amp; Sleep
              </text>
              <text x="48" y="208" className="fill-slate-500 text-[10px] font-mono">
                HITL Gates · SQLite / PostgreSQL
              </text>
            </g>

            {/* Middle Right: Execution Plane (AI Gateway) */}
            <g onClick={() => setActivePlaneId("ai-gateway")} className="cursor-pointer">
              <rect
                x="410"
                y="128"
                width="280"
                height="94"
                rx="12"
                fill={activePlaneId === "ai-gateway" ? "#e0f2fe" : "#ffffff"}
                stroke={activePlaneId === "ai-gateway" ? "#0284c7" : "#0284c7"}
                strokeWidth="2.5"
              />
              <text x="428" y="152" className="fill-sky-700 text-[10px] font-mono font-bold">
                EXECUTION PLANE · :8000
              </text>
              <text x="428" y="173" className="fill-slate-900 text-[14px] font-bold">
                AI Gateway (formerly Vidur)
              </text>
              <text x="428" y="192" className="fill-slate-600 text-[11px]">
                Model Router · NetworkX Pipelines
              </text>
              <text x="428" y="208" className="fill-slate-500 text-[10px] font-mono">
                VRAM Guard · MCP · PQC Vault
              </text>
            </g>

            {/* Arrow Control -> Execution */}
            <line
              x1="300"
              y1="175"
              x2="404"
              y2="175"
              stroke="#0284c7"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <text
              x="352"
              y="167"
              textAnchor="middle"
              className="fill-sky-700 text-[10px] font-mono"
            >
              Task API
            </text>

            {/* Bottom Row: DataS, FreeToken, DataC */}
            <line
              x1="470"
              y1="222"
              x2="135"
              y2="292"
              stroke="#64748b"
              strokeWidth="1.6"
              markerEnd="url(#arrow-muted)"
            />
            <line
              x1="550"
              y1="222"
              x2="360"
              y2="292"
              stroke="#0284c7"
              strokeWidth="1.8"
              markerEnd="url(#arrow)"
            />
            <line
              x1="610"
              y1="222"
              x2="585"
              y2="292"
              stroke="#64748b"
              strokeWidth="1.6"
              markerEnd="url(#arrow-muted)"
            />

            {/* Webhook Wakeup DataS -> Orchestrator */}
            <path
              d="M 110 296 L 110 228"
              stroke="#10b981"
              strokeWidth="1.8"
              strokeDasharray="4 3"
              markerEnd="url(#arrow)"
            />
            <text x="118" y="264" className="fill-emerald-700 text-[10px] font-mono font-semibold">
              Webhook Wakeup
            </text>

            {/* DataS */}
            <g onClick={() => setActivePlaneId("datas")} className="cursor-pointer">
              <rect
                x="30"
                y="298"
                width="200"
                height="96"
                rx="12"
                fill={activePlaneId === "datas" ? "#e0f2fe" : "#ffffff"}
                stroke={activePlaneId === "datas" ? "#0284c7" : "#cbd5e1"}
                strokeWidth="2"
              />
              <text x="46" y="322" className="fill-sky-700 text-[10px] font-mono font-bold">
                STREAMING · :8001
              </text>
              <text x="46" y="343" className="fill-slate-900 text-[14px] font-bold">
                DataS Telemetry
              </text>
              <text x="46" y="362" className="fill-slate-600 text-[11px]">
                HTTP/MQTT Ring Buffer
              </text>
              <text x="46" y="378" className="fill-slate-500 text-[10px] font-mono">
                Live SSE &amp; Alert Triggers
              </text>
            </g>

            {/* FreeToken */}
            <g onClick={() => setActivePlaneId("freetoken")} className="cursor-pointer">
              <rect
                x="260"
                y="298"
                width="200"
                height="96"
                rx="12"
                fill={activePlaneId === "freetoken" ? "#e0f2fe" : "#ffffff"}
                stroke={activePlaneId === "freetoken" ? "#0284c7" : "#cbd5e1"}
                strokeWidth="2"
              />
              <text x="276" y="322" className="fill-sky-700 text-[10px] font-mono font-bold">
                MOE ENGINE · :1919
              </text>
              <text x="276" y="343" className="fill-slate-900 text-[14px] font-bold">
                FreeToken Co-Executor
              </text>
              <text x="276" y="362" className="fill-slate-600 text-[11px]">
                CPU-GPU MoE (q* Policy)
              </text>
              <text x="276" y="378" className="fill-slate-500 text-[10px] font-mono">
                LRU Expert Cache
              </text>
            </g>

            {/* DataC */}
            <g onClick={() => setActivePlaneId("datac")} className="cursor-pointer">
              <rect
                x="490"
                y="298"
                width="200"
                height="96"
                rx="12"
                fill={activePlaneId === "datac" ? "#e0f2fe" : "#ffffff"}
                stroke={activePlaneId === "datac" ? "#0284c7" : "#cbd5e1"}
                strokeWidth="2"
              />
              <text x="506" y="322" className="fill-sky-700 text-[10px] font-mono font-bold">
                HYGIENE · :8002
              </text>
              <text x="506" y="343" className="fill-slate-900 text-[14px] font-bold">
                DataC Engine
              </text>
              <text x="506" y="362" className="fill-slate-600 text-[11px]">
                Quarantine &amp; 5 Chunkers
              </text>
              <text x="506" y="378" className="fill-slate-500 text-[10px] font-mono">
                Buckets &amp; Vector Staging
              </text>
            </g>
          </svg>
          <p className="mt-2 text-center font-mono text-[11px] text-muted-foreground">
            Interactive diagram — click any service block to inspect details
          </p>
        </div>

        {/* Active Plane Inspector */}
        <div className="lg:col-span-5 rounded-xl border border-border bg-card p-6 space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {ARCHITECTURE_PLANES.map((plane) => (
              <button
                key={plane.id}
                type="button"
                onClick={() => setActivePlaneId(plane.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  plane.id === activePlaneId
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {plane.name}
              </button>
            ))}
          </div>

          <div className="space-y-2 border-t border-border pt-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-foreground">
                {activePlane.name}{" "}
                {activePlane.formerName && (
                  <span className="text-xs font-normal text-muted-foreground">
                    ({activePlane.formerName})
                  </span>
                )}
              </h3>
              <span className="rounded-md bg-accent px-2 py-0.5 font-mono text-xs font-semibold text-accent-foreground">
                {activePlane.port}
              </span>
            </div>
            <p className="font-mono text-xs text-primary">{activePlane.role}</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{activePlane.summary}</p>
          </div>

          <ul className="space-y-2 text-xs text-muted-foreground">
            {activePlane.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-lg bg-slate-950 text-slate-100 p-3 font-mono text-xs flex items-center justify-between">
            <code>{activePlane.cliCommand}</code>
            <span className="text-slate-400 text-[11px]">{activePlane.packagePath}</span>
          </div>
        </div>
      </div>

      {/* How It Works 4-Step Flow */}
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {WORKFLOW_STEPS.map((w) => (
          <div key={w.step} className="rounded-xl border border-border bg-card p-5 space-y-2">
            <span className="font-mono text-xs font-bold text-primary">STEP {w.step}</span>
            <h3 className="font-display text-base font-bold text-foreground">{w.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{w.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
