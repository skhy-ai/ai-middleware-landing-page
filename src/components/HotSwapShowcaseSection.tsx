import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  RefreshCw,
  Cpu,
  Shield,
  Zap,
  Terminal,
  Check,
  Copy,
  Lock,
  ArrowRightLeft,
  ArrowRight,
  Server,
  Laptop,
  ShieldAlert,
} from "lucide-react";
import { HOT_SWAP_TARGETS, SKHY_TAM_CASE_STUDY, type HotSwapTarget } from "@/data/middleware-data";

type TaskKey = "code.review" | "clinical.summarize" | "data.extract";

const TASK_OPTIONS: { id: TaskKey; label: string; desc: string }[] = [
  { id: "code.review", label: "code.review", desc: "Autonomous vulnerability & syntax audit" },
  { id: "clinical.summarize", label: "clinical.summarize", desc: "HIPAA-compliant EHR clinical chart summary" },
  { id: "data.extract", label: "data.extract", desc: "Structured telemetry & financial ledger parsing" },
];

function getHostIcon(id: string) {
  if (id === "freetoken") return Laptop;
  if (id === "apple-mlx") return Cpu;
  if (id === "aws-bedrock") return Shield;
  if (id === "doubleword") return Zap;
  return Server;
}

export function HotSwapShowcaseSection() {
  const [selectedTargetId, setSelectedTargetId] = useState<string>("freetoken");
  const [selectedTask, setSelectedTask] = useState<TaskKey>("code.review");
  const [copied, setCopied] = useState(false);

  const activeTarget: HotSwapTarget | undefined =
    HOT_SWAP_TARGETS.find((t) => t.id === selectedTargetId) ?? HOT_SWAP_TARGETS[0];

  if (!activeTarget) {
    return null;
  }

  const HostIcon = getHostIcon(activeTarget.id);

  const cliCommand =
    activeTarget.cliCommand?.replace("code.review", selectedTask) ??
    `aimiddleware route swap --task ${selectedTask} --host ${activeTarget.id} --model ${activeTarget.model}`;

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(cliCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Non-secure context fallback
    }
  };

  return (
    <section id="hot-swap" className="mx-auto max-w-6xl px-6 py-20 border-t border-border scroll-mt-16">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 rounded-none border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
          <ArrowRightLeft className="h-3.5 w-3.5" />
          <span>TASK CONTRACT ABSTRACTION · ZERO CODE EDITS</span>
        </div>
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Host-Swap Your Models. <span className="text-primary">Keep Your Code Untouched.</span>
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Decouple your application workflows from model providers. Your apps call stable tasks (e.g.{" "}
          <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded-none text-foreground">
            {selectedTask}
          </code>
          )—never vendor SDKs or hardcoded URLs. When you migrate from local GPU to AWS Bedrock or
          high-throughput endpoints, switch instantly with zero downtime and zero code rewrites.
        </p>
      </div>

      {/* Task Selector Tabs */}
      <div className="mt-8 flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground mr-2">
          Stable Task:
        </span>
        {TASK_OPTIONS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSelectedTask(t.id)}
            className={`rounded-noneg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
              selectedTask === t.id
                ? "border-primary bg-primary text-primary-foreground shadow-sm"
                : "border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Interactive 2-Column Playground */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12 items-stretch">
        {/* Left Column: Frozen Application Layer */}
        <div className="lg:col-span-6 flex flex-col justify-between rounded-none border border-border bg-slate-950 p-6 text-slate-100 shadow-sm">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-none bg-emerald-500 animate-pulse" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Your Application Code (Frozen)
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-none bg-emerald-950/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300 border border-emerald-800/50">
                <Lock className="h-3 w-3" /> Zero Vendor SDK Lock-In
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Applications call the high-level task contract. No API keys, model names, or IP
              addresses exist in your code.
            </p>

            {/* Simulated Code Block */}
            <div className="rounded-noneg bg-slate-900 border border-slate-800 p-4 font-mono text-xs text-slate-200 overflow-x-auto space-y-1">
              <div className="text-slate-500"># 1. Connect to local or VPC Gateway</div>
              <div>
                <span className="text-sky-400">from</span> aimiddleware{" "}
                <span className="text-sky-400">import</span> TaskClient
              </div>
              <div className="pt-1">
                client = TaskClient(endpoint=
                <span className="text-amber-300">&quot;http://127.0.0.1:8000&quot;</span>)
              </div>
              <div className="text-slate-500 pt-3">
                # 2. Stable contract: code never changes when models swap
              </div>
              <div>
                response = client.execute(
              </div>
              <div className="pl-4">
                task=<span className="text-emerald-400">&quot;{selectedTask}&quot;</span>,
              </div>
              <div className="pl-4">
                payload=&#123;&quot;prompt&quot;: <span className="text-amber-300">&quot;Process mission telemetry...&quot;</span>&#125;,
              </div>
              <div>)</div>
              <div className="text-slate-500 pt-2"># Return deterministic JSON payload</div>
              <div>print(response.content)</div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Status: Contract Intact</span>
            <span className="text-emerald-400">0 Pipeline Edits Required</span>
          </div>
        </div>

        {/* Right Column: Live Hosting Target Hot-Swap */}
        <div className="lg:col-span-6 flex flex-col justify-between rounded-none border border-primary/30 bg-card p-6 shadow-sm space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-noneg bg-primary/10 text-primary">
                  <RefreshCw className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                  Switch Hosting &amp; Model Target
                </span>
              </div>
              <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                Instant Re-Route (0ms Downtime)
              </span>
            </div>

            {/* Target Buttons */}
            <div className="grid grid-cols-2 gap-2">
              {HOT_SWAP_TARGETS.map((target) => {
                const active = target.id === activeTarget.id;
                const Icon = getHostIcon(target.id);
                return (
                  <button
                    key={target.id}
                    type="button"
                    onClick={() => setSelectedTargetId(target.id)}
                    aria-pressed={active}
                    className={`text-left rounded-noneg border p-2.5 transition-all ${
                      active
                        ? "border-primary bg-accent ring-1 ring-primary shadow-sm"
                        : "border-border bg-background hover:bg-muted/60"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="font-semibold text-xs text-foreground truncate">
                        {target.label}
                      </span>
                    </div>
                    {target.badge && (
                      <span className="mt-1 block text-[10px] font-mono text-muted-foreground truncate">
                        {target.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Telemetry Strip */}
            <div className="rounded-none border border-border bg-secondary/50 p-4 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-border/60 pb-2">
                <span className="text-muted-foreground">ACTIVE TARGET:</span>
                <span className="font-bold text-foreground flex items-center gap-1.5">
                  <HostIcon className="h-3.5 w-3.5 text-primary" />
                  {activeTarget.hosting}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div>
                  <span className="text-muted-foreground block">ROUTED MODEL:</span>
                  <span className="font-semibold text-foreground truncate block" title={activeTarget.model}>
                    {activeTarget.model}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground block">INFERENCE ENGINE:</span>
                  <span className="font-semibold text-sky-600 dark:text-sky-400 truncate block">
                    {activeTarget.engine}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground block">LATENCY (TTFT):</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    {activeTarget.latency}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground block">EGRESS COST:</span>
                  <span className="font-semibold text-foreground">
                    {activeTarget.egressCost ?? "$0.00 (Zero Egress)"}
                  </span>
                </div>
                <div className="col-span-2 pt-1 border-t border-border/40">
                  <span className="text-muted-foreground block">COMPLIANCE &amp; BOUNDARY:</span>
                  <span className="font-semibold text-foreground">
                    {activeTarget.privacy ?? "Air-Gapped Sovereign"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Copyable CLI Command */}
          <div className="rounded-noneg bg-slate-950 p-3 font-mono text-xs text-slate-100 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <Terminal className="h-3 w-3 text-primary" /> CLI Hot-Swap One-Liner
              </span>
              <button
                type="button"
                onClick={copyCommand}
                aria-label="Copy CLI route command"
                className="hover:text-white flex items-center gap-1 text-[10px]"
              >
                {copied ? (
                  <Check className="h-3 w-3 text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <code className="block truncate text-slate-200 select-all">
              {cliCommand}
            </code>
          </div>
        </div>
      </div>

      {/* Real-World Case Study Teaser: SKHY Threat Awareness Manager */}
      <div className="mt-6 rounded-none border border-sky-500/30 bg-sky-950/15 dark:bg-sky-950/30 p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-4">
          {SKHY_TAM_CASE_STUDY.sensors[0] && (
            <img
              src={SKHY_TAM_CASE_STUDY.sensors[0].imageUrl}
              alt="SKHY-A7 Acoustic Sentinel"
              className="h-16 w-20 rounded-noneg border border-border object-contain bg-slate-950 p-1 shrink-0"
            />
          )}
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>Real-World Case Study · SKHY Threat Awareness Manager</span>
            </div>
            <p className="text-xs sm:text-sm text-foreground font-semibold">
              How SKHY hot-swaps acoustic (`SKHY-A7` / `A16`), RF (`MOBISENSE`), and optical threat APIs across air-gapped field boxes and VPC GPUs.
            </p>
          </div>
        </div>
        <Link
          to="/case-studies/skhy-tam"
          className="inline-flex items-center gap-2 rounded-noneg bg-foreground px-4 py-2.5 text-xs font-semibold text-background hover:opacity-90 shrink-0"
        >
          <span>View SKHY TAM Case Study</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}