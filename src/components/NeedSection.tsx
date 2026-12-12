import {
  HeartPulse,
  Landmark,
  ShieldAlert,
  Radar,
  Rocket,
  BookOpenCheck,
  Lock,
  Cpu,
  CheckCircle2,
} from "lucide-react";
import { INDUSTRIES } from "@/data/middleware-data";

const INDUSTRY_ICONS: Record<string, typeof HeartPulse> = {
  healthcare: HeartPulse,
  fintech: Landmark,
  cyber: ShieldAlert,
  spatial: Radar,
  aerospace: Rocket,
  knowledge: BookOpenCheck,
};

export function NeedSection() {
  return (
    <section id="need" className="mx-auto max-w-6xl px-6 py-20 border-t border-border scroll-mt-16">
      <div className="max-w-3xl space-y-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
          Need &amp; Motivation
        </p>
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Why data &amp; inference must stay under your control
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed">
          Sending raw enterprise data to opaque third-party endpoints creates unacceptable
          compliance, latency, and unit-cost exposure. AI Middleware decouples{" "}
          <strong className="font-medium text-foreground">data hygiene</strong> from{" "}
          <strong className="font-medium text-foreground">model execution</strong> so regulated
          teams control where data is chunked, which model runs it, and when a human approves.
        </p>
      </div>

      {/* 3 Core Control Pillars */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="overflow-hidden rounded-none border border-border bg-secondary/50 flex flex-col">
          <img
            src="/images/need-data-hygiene.jpg"
            alt="Zero-Egress Data Hygiene and Post-Quantum Vault isolation"
            className="h-44 w-full object-cover border-b border-border/70"
            loading="lazy"
          />
          <div className="p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Lock className="h-4 w-4 text-primary" />
              <span>Zero-Egress Data Hygiene</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              DataC quarantines untrusted files, chunks context windows locally, and stores
              credentials in a Hybrid Post-Quantum Vault (ML-KEM-768 + AES-256-GCM).
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-none border border-border bg-secondary/50 flex flex-col">
          <img
            src="/images/need-sovereign-routing.jpg"
            alt="Sovereign Inference Routing across local GPUs, Apple MLX, CPU, and private VPC"
            className="h-44 w-full object-cover border-b border-border/70"
            loading="lazy"
          />
          <div className="p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Cpu className="h-4 w-4 text-primary" />
              <span>Sovereign Inference Routing</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              AI Gateway routes tasks across local FreeToken MoE, Apple MLX, OpenVINO CPU, or your
              own cloud VPC—never locking workflows into a single vendor.
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-none border border-border bg-secondary/50 flex flex-col">
          <img
            src="/images/need-hitl-audit.jpg"
            alt="Deterministic Long-Horizon DAG Audit and Human-In-The-Loop approvals"
            className="h-44 w-full object-cover border-b border-border/70"
            loading="lazy"
          />
          <div className="p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span>Deterministic Long-Horizon Audit</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              Every DAG step is checkpointed in SQLite/PostgreSQL with cryptographic
              Human-In-The-Loop (HITL) approvals for high-consequence actions.
            </p>
          </div>
        </div>
      </div>

      {/* 6 Industries Grid */}
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map((ind) => {
          const Icon = INDUSTRY_ICONS[ind.id] ?? ShieldAlert;
          const isHealthcare = ind.id === "healthcare";
          return (
            <article
              key={ind.id}
              className={`flex flex-col justify-between rounded-none border p-6 transition-colors ${
                isHealthcare
                  ? "border-primary/40 bg-accent/40 shadow-xs"
                  : "border-border bg-card hover:border-primary/30"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-noneg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-none border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                    {ind.recipeId}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-foreground">{ind.name}</h3>

                <div className="mt-3 space-y-2.5 text-xs leading-relaxed">
                  <p className="text-muted-foreground">
                    <strong className="font-semibold text-foreground">Data Control: </strong>
                    {ind.whyControlData}
                  </p>
                  <p className="text-muted-foreground">
                    <strong className="font-semibold text-foreground">Inference Control: </strong>
                    {ind.whyControlInference}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-border/70 space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {ind.domains.map((d) => (
                    <span
                      key={d}
                      className="rounded-none bg-muted px-2 py-0.5 text-[11px] font-medium text-foreground"
                    >
                      {d}
                    </span>
                  ))}
                </div>
                <p className="font-mono text-[11px] text-primary">
                  {ind.complianceDrivers.join(" · ")}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
