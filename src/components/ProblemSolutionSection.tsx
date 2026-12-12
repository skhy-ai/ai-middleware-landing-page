import { Link } from "@tanstack/react-router";
import { ArrowRight, Cpu, GlobeLock, PlugZap, ShieldCheck } from "lucide-react";

interface ProblemSolutionItem {
  id: string;
  icon: typeof ShieldCheck;
  label: string;
  problem: string;
  solution: string;
  href: string;
  isRoute?: boolean;
}

const PROBLEM_SOLUTIONS: ProblemSolutionItem[] = [
  {
    id: "traffic-control",
    icon: ShieldCheck,
    label: "Traffic Control",
    problem: "Uncontrolled AI traffic exposes sensitive data and lacks egress boundaries.",
    solution:
      "Control all inbound and outbound traffic with gateway policies, firewall modes, and audit trails.",
    href: "/#architecture",
  },
  {
    id: "local-airgap",
    icon: GlobeLock,
    label: "Local & Air-Gapped",
    problem: "Cloud-only AI breaks down in regulated, offline, or air-gapped networks.",
    solution:
      "Run models locally on your own hardware or 100% air-gapped with zero external calls.",
    href: "/#installers",
  },
  {
    id: "cloud-agnostic",
    icon: Cpu,
    label: "No Vendor Lock-In",
    problem: "Hardcoded provider APIs lock you into one cloud vendor and generic models.",
    solution:
      "Stay cloud-agnostic, hot-swap runtimes anytime, and bring or fine-tune your own models.",
    href: "/#hot-swap",
  },
  {
    id: "skills-mcp",
    icon: PlugZap,
    label: "Skills & MCP",
    problem: "Wiring agentic skills and MCP servers across environments is slow and fragmented.",
    solution:
      "Add AI Middleware's built-in skills and MCP servers directly from the CLI or Desktop UI.",
    href: "/tools",
    isRoute: true,
  },
];

/**
 * Compact Problem -> Solution overview placed directly after the Hero so visitors
 * immediately grasp what AI Middleware solves and can jump to deeper sections.
 */
export function ProblemSolutionSection() {
  return (
    <section
      id="problems-solved"
      aria-labelledby="problems-solved-heading"
      className="mx-auto max-w-6xl px-6 py-12 border-t border-border scroll-mt-16"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            The Problem We Solve
          </p>
          <h2
            id="problems-solved-heading"
            className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Sovereign AI control—without cloud lock-in
          </h2>
        </div>
        <Link
          to="/tutorials"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline shrink-0"
        >
          <span>Explore all guides</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <ul className="mt-6 divide-y divide-border rounded-none border border-border bg-card">
        {PROBLEM_SOLUTIONS.map((item) => {
          const Icon = item.icon;
          return (
            <li
              key={item.id}
              className="grid gap-3 p-4 sm:p-5 md:grid-cols-[11rem_1fr_auto_1fr_auto] md:items-center md:gap-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-noneg bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs font-semibold text-foreground">
                  {item.label}
                </span>
              </div>

              <p className="text-sm text-muted-foreground leading-snug">
                <span className="mr-1.5 font-mono text-[11px] uppercase tracking-wider text-destructive/80 md:hidden">
                  Problem:
                </span>
                {item.problem}
              </p>

              <ArrowRight
                className="hidden h-4 w-4 shrink-0 text-primary md:block"
                aria-hidden="true"
              />

              <p className="text-sm font-medium text-foreground leading-snug">
                <span className="mr-1.5 font-mono text-[11px] uppercase tracking-wider text-primary md:hidden">
                  Solution:
                </span>
                {item.solution}
              </p>

              <div className="md:text-right">
                {item.isRoute ? (
                  <Link
                    to={item.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline whitespace-nowrap"
                  >
                    <span>Know more</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline whitespace-nowrap"
                  >
                    <span>Know more</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
