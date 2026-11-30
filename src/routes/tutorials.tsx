import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check, Copy, Terminal, Clock, Download } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TUTORIAL_MODULES } from "@/data/middleware-data";

export const Route = createFileRoute("/tutorials")({
  head: () => ({
    meta: [
      { title: "Tutorials & Operator Guides — AI Middleware" },
      {
        name: "description",
        content:
          "Step-by-step tutorials for AI Middleware CLI onboarding, reusable recipes, NetworkX task pipelines, AI Gateway (formerly Vidur), FreeToken MoE, and Desktop Studio.",
      },
    ],
  }),
  component: TutorialsPage,
});

function TutorialsPage() {
  const [activeId, setActiveId] = useState<string>(TUTORIAL_MODULES[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeModule = TUTORIAL_MODULES.find((m) => m.id === activeId) ?? TUTORIAL_MODULES[0];

  const handleCopy = async (key: string, command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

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
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              AI Middleware Tutorials
            </h1>
            <p className="max-w-2xl text-sm text-muted-foreground leading-relaxed">
              Practical walkthroughs for installing tiered CLI executables, configuring providers,
              building NetworkX task pipelines, and launching the Desktop Studio Cockpit.
            </p>
          </div>

          <a
            href="/#installers"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Installers</span>
          </a>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
          {/* Sidebar Module Selector */}
          <aside className="lg:col-span-4 space-y-2.5">
            {TUTORIAL_MODULES.map((mod) => {
              const selected = mod.id === activeId;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveId(mod.id)}
                  aria-current={selected ? "step" : undefined}
                  className={`w-full text-left rounded-xl border p-4 transition-colors ${
                    selected
                      ? "border-primary bg-accent/60 ring-1 ring-primary"
                      : "border-border bg-card hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-primary">MODULE {mod.number}</span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {mod.duration}
                    </span>
                  </div>
                  <div className="mt-1.5 font-display text-base font-bold text-foreground">
                    {mod.title}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{mod.summary}</p>
                </button>
              );
            })}
          </aside>

          {/* Active Tutorial Steps */}
          <section
            aria-label={activeModule.title}
            className="lg:col-span-8 rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-8"
          >
            <div className="space-y-2 border-b border-border pb-6">
              <div className="flex items-center gap-2 font-mono text-xs text-primary">
                <span>MODULE {activeModule.number}</span>
                <span>·</span>
                <span>{activeModule.duration}</span>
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
                return (
                  <div key={key} className="space-y-2.5">
                    <h3 className="font-display text-base font-bold text-foreground">
                      {step.heading}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.detail}</p>
                    {step.command && (
                      <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-950 px-4 py-3 font-mono text-xs text-slate-100">
                        <div className="flex items-center gap-2.5 overflow-x-auto">
                          <Terminal className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                          <code>{step.command}</code>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(key, step.command!)}
                          aria-label={`Copy command for ${step.heading}`}
                          className="shrink-0 rounded p-1 text-slate-400 hover:text-white"
                        >
                          {copiedKey === key ? (
                            <Check className="h-4 w-4 text-emerald-400" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
