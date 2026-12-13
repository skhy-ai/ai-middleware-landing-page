import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Terminal,
  Clock,
  Download,
  Play,
  CheckCircle2,
  Circle,
  Lightbulb,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TUTORIAL_MODULES, type TutorialModule } from "@/data/middleware-data";

export const Route = createFileRoute("/tutorials")({
  head: () => ({
    meta: [
      { title: "Interactive Tutorials & Operator Guides — AI Middleware" },
      {
        name: "description",
        content:
          "Interactive step-by-step tutorials for AI Middleware CLI onboarding, DataC (Data Collection), DataS (Data Streaming), reusable recipes, NetworkX task pipelines, AI Gateway, and Offline Scientific MCP.",
      },
      { property: "og:title", content: "Interactive Tutorials & Offline Scientific MCP Guides — AI Middleware" },
      {
        property: "og:description",
        content:
          "Learn CLI hardware-tier setup, Post-Quantum Vault, DataC/DataS pipelines, and offline scientific computing via MCP chat.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aimiddleware.io/tutorials" },
    ],
    links: [{ rel: "canonical", href: "https://aimiddleware.io/tutorials" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "AI Middleware Operator Guides: Sovereign Pipelines & Offline Scientific MCP Chat",
          description:
            "8 interactive tutorials covering hardware-tier onboarding, the 5-hub CLI wizard, DataC hygiene, DataS streaming, NetworkX pipelines, route hot-swapping, CLI slash commands, and air-gapped Scientific MCP.",
          url: "https://aimiddleware.io/tutorials",
        }),
      },
    ],
  }),
  component: TutorialsPage,
});

const CATEGORIES: Array<"All" | TutorialModule["category"]> = [
  "All",
  "Setup",
  "Data Planes",
  "Orchestration",
  "Gateway & UI",
  "MCP & Scientific",
];

function TutorialsPage() {
  const [category, setCategory] = useState<"All" | TutorialModule["category"]>("All");
  const [activeId, setActiveId] = useState<string>(TUTORIAL_MODULES[0]?.id ?? "");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [visibleOutputs, setVisibleOutputs] = useState<Record<string, boolean>>({});

  const filteredModules = useMemo(
    () =>
      category === "All"
        ? TUTORIAL_MODULES
        : TUTORIAL_MODULES.filter((m) => m.category === category),
    [category],
  );

  const activeIndex = filteredModules.findIndex((m) => m.id === activeId);
  const activeModule =
    (activeIndex >= 0 ? filteredModules[activeIndex] : filteredModules[0]) ?? TUTORIAL_MODULES[0];

  const totalSteps = useMemo(
    () => TUTORIAL_MODULES.reduce((acc, mod) => acc + mod.steps.length, 0),
    [],
  );
  const completedCount = useMemo(
    () => Object.values(completedSteps).filter(Boolean).length,
    [completedSteps],
  );
  const progressPct = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  if (!activeModule) {
    return null;
  }

  const handleCopy = async (key: string, command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const toggleStepDone = (key: string) => {
    setCompletedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleOutput = (key: string) => {
    setVisibleOutputs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const prevModule = activeIndex > 0 ? filteredModules[activeIndex - 1] : null;
  const nextModule =
    activeIndex >= 0 && activeIndex < filteredModules.length - 1
      ? filteredModules[activeIndex + 1]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-6xl px-6 py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-border">
          <div className="space-y-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Overview</span>
            </Link>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Interactive AI Middleware Tutorials
            </h1>
            <p className="max-w-2xl text-sm text-muted-foreground leading-relaxed">
              Hands-on walkthroughs for tiered CLI onboarding, DataC (Data Collection), DataS (Data
              Streaming), NetworkX task pipelines, AI Gateway routing, and Desktop Studio.
            </p>
          </div>

          <a
            href="/#installers"
            className="inline-flex items-center gap-2 rounded-noneg bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Installers</span>
          </a>
        </div>

        {/* Category Filter + Live Progress Bar */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tutorials by topic">
            {CATEGORIES.map((cat) => {
              const selected = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    const nextList =
                      cat === "All"
                        ? TUTORIAL_MODULES
                        : TUTORIAL_MODULES.filter((m) => m.category === cat);
                    const firstNext = nextList[0];
                    if (firstNext && !nextList.some((m) => m.id === activeId)) {
                      setActiveId(firstNext.id);
                    }
                  }}
                  aria-pressed={selected}
                  className={`rounded-none px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 min-w-[220px]">
            <div className="flex-1 h-2 rounded-none bg-muted overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="font-mono text-xs text-muted-foreground shrink-0">
              {completedCount}/{totalSteps} steps ({progressPct}%)
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 items-start">
          {/* Sidebar Module Selector */}
          <aside className="lg:col-span-4 space-y-2.5">
            {filteredModules.map((mod) => {
              const selected = mod.id === activeModule.id;
              const modDoneCount = mod.steps.filter(
                (_, idx) => completedSteps[`${mod.id}-${idx}`],
              ).length;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveId(mod.id)}
                  aria-current={selected ? "step" : undefined}
                  className={`w-full text-left rounded-none border p-4 transition-colors ${
                    selected
                      ? "border-primary bg-accent/60 ring-1 ring-primary"
                      : "border-border bg-card hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-primary">
                      MODULE {mod.number} · {mod.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {mod.duration}
                    </span>
                  </div>
                  <div className="mt-1.5 font-display text-base font-bold text-foreground">
                    {mod.title}
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span className="line-clamp-1 pr-2">{mod.summary}</span>
                    <span className="font-mono shrink-0 text-primary">
                      {modDoneCount}/{mod.steps.length}
                    </span>
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Active Tutorial Steps */}
          <section
            aria-label={activeModule.title}
            className="lg:col-span-8 rounded-none border border-border bg-card p-6 sm:p-8 space-y-8"
          >
            <div className="space-y-2 border-b border-border pb-6">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-primary">
                <span>MODULE {activeModule.number}</span>
                <span>·</span>
                <span>{activeModule.category}</span>
                <span>·</span>
                <span>{activeModule.duration}</span>
                {activeModule.prerequisites && (
                  <>
                    <span>·</span>
                    <span className="text-muted-foreground">
                      Prereq: {activeModule.prerequisites}
                    </span>
                  </>
                )}
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                {activeModule.title}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {activeModule.summary}
              </p>
            </div>

            <div className="space-y-6">
              {activeModule.steps.map((step, idx) => {
                const key = `${activeModule.id}-${idx}`;
                const isDone = Boolean(completedSteps[key]);
                const showOutput = Boolean(visibleOutputs[key]);
                return (
                  <div
                    key={key}
                    className={`rounded-none border p-5 space-y-3 transition-colors ${
                      isDone
                        ? "border-emerald-500/40 bg-emerald-50/30"
                        : "border-border bg-background"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-bold text-foreground">
                        {step.heading}
                      </h3>
                      <button
                        type="button"
                        onClick={() => toggleStepDone(key)}
                        aria-pressed={isDone}
                        className={`inline-flex items-center gap-1.5 rounded-none px-2.5 py-1 text-[11px] font-semibold shrink-0 transition-colors ${
                          isDone
                            ? "bg-emerald-600 text-white"
                            : "border border-border bg-card text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : (
                          <Circle className="h-3.5 w-3.5" />
                        )}
                        <span>{isDone ? "Completed" : "Mark Done"}</span>
                      </button>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">{step.detail}</p>

                    {step.command && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 rounded-noneg bg-slate-950 px-4 py-3 font-mono text-xs text-slate-100">
                          <div className="flex items-center gap-2.5 overflow-x-auto">
                            <Terminal className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                            <code>{step.command}</code>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {step.expectedOutput && (
                              <button
                                type="button"
                                onClick={() => toggleOutput(key)}
                                aria-expanded={showOutput}
                                className="inline-flex items-center gap-1 rounded-none bg-slate-800 px-2 py-1 text-[11px] font-medium text-sky-300 hover:bg-slate-700"
                              >
                                <Play className="h-3 w-3" />
                                <span>{showOutput ? "Hide Output" : "Run Preview"}</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleCopy(key, step.command!)}
                              aria-label={`Copy command for ${step.heading}`}
                              className="rounded-none p-1 text-slate-400 hover:text-white"
                            >
                              {copiedKey === key ? (
                                <Check className="h-4 w-4 text-emerald-400" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </div>

                        {showOutput && step.expectedOutput && (
                          <pre className="rounded-noneg border border-slate-800 bg-slate-900/95 px-4 py-3 font-mono text-[11px] text-emerald-300 overflow-x-auto leading-relaxed">
                            {step.expectedOutput}
                          </pre>
                        )}
                      </div>
                    )}

                    {step.tip && (
                      <div className="flex items-start gap-2 rounded-noneg bg-accent/60 px-3.5 py-2.5 text-xs text-accent-foreground">
                        <Lightbulb className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{step.tip}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Next / Previous Module Footer */}
            <div className="flex items-center justify-between gap-4 border-t border-border pt-6">
              {prevModule ? (
                <button
                  type="button"
                  onClick={() => setActiveId(prevModule.id)}
                  className="inline-flex items-center gap-2 rounded-noneg border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground hover:bg-muted"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>
                    {prevModule.number}: {prevModule.title}
                  </span>
                </button>
              ) : (
                <span />
              )}

              {nextModule && (
                <button
                  type="button"
                  onClick={() => setActiveId(nextModule.id)}
                  className="inline-flex items-center gap-2 rounded-noneg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
                >
                  <span>
                    Next {nextModule.number}: {nextModule.title}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
