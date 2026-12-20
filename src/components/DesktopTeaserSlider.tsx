import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Monitor,
  Sparkles,
  LayoutDashboard,
  Cpu,
  Route,
  MessageSquareCode,
  Cloud,
  Database,
  Rocket,
} from "lucide-react";

const SLIDES = [
  {
    id: "dashboard",
    title: "Telemetry Dashboard",
    caption:
      "Microservices topology health for planes :8000–:8003, live VRAM utilization, and cumulative 2026 ROI savings.",
    src: "/screenshots/desktop-dashboard.png",
    icon: LayoutDashboard,
  },
  {
    id: "models",
    title: "Models & VRAM",
    caption:
      "Unified HuggingFace & provider catalog with instant hardware-tier feasibility checks.",
    src: "/screenshots/desktop-models.png",
    icon: Cpu,
  },
  {
    id: "routing",
    title: "Task Routing Matrix",
    caption: "22-domain intelligent routing across FreeToken MoE, MLX, OpenVINO, and cloud burst.",
    src: "/screenshots/desktop-routing.png",
    icon: Route,
  },
  {
    id: "chat",
    title: "Intelligence Hub",
    caption:
      "Sovereign multi-turn chat with on-demand local model loading, attachable agent skills, and auto-compacting context.",
    src: "/screenshots/desktop-chat.png",
    icon: MessageSquareCode,
  },
  {
    id: "cloud",
    title: "Cloud Compute Fleet",
    caption:
      "VM and serverless provisioning across AWS, Azure, and GCP — Bedrock, Vertex AI, and Azure AI serverless endpoints at $0.00/hr idle.",
    src: "/screenshots/desktop-cloud.png",
    icon: Cloud,
  },
  {
    id: "datac",
    title: "DataC Hygiene + DataS Live",
    caption:
      "Acquire, adaptively chunk, and quarantine data with live DataS telemetry, Open-Meteo, USGS, Frankfurter, and Hacker News feeds.",
    src: "/screenshots/desktop-datac.png",
    icon: Database,
  },
  {
    id: "onboarding",
    title: "Setup Cockpit",
    caption:
      "One-minute onboarding: pick your role, size frontier models to your hardware tier, attach skills, and connect providers.",
    src: "/screenshots/desktop-onboarding.png",
    icon: Rocket,
  },
] as const;

export function DesktopTeaserSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SLIDES[activeIndex] ?? SLIDES[0];

  if (!current) {
    return null;
  }

  const prev = () => setActiveIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setActiveIndex((i) => (i + 1) % SLIDES.length);

  return (
    <section
      id="desktop-teaser"
      className="mx-auto max-w-6xl px-6 py-20 border-t border-border scroll-mt-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-2 rounded-none border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>DESKTOP STUDIO TEASER · JAN 15, 2027</span>
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Preview the AI Middleware Desktop Cockpit
          </h2>
          <p className="text-sm text-muted-foreground">
            Full API parity with the CLI in a native React + Electron operational cockpit.
          </p>
        </div>

        <a
          href="#waitlist"
          className="inline-flex items-center gap-2 rounded-none bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90 self-start"
        >
          <Monitor className="h-4 w-4" />
          <span>Join Jan 15, 2027 Desktop Waitlist</span>
        </a>
      </div>

      {/* Interactive Slider Frame */}
      <div className="mt-8 rounded-none border border-border bg-card shadow-sm overflow-hidden">
        {/* Top Window Chrome + View Selector Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-secondary/40 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-none bg-rose-500/80" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-none bg-amber-500/80" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-none bg-emerald-500/80" aria-hidden="true" />
            <span className="ml-2 font-mono text-xs text-muted-foreground">
              AI Middleware Studio · {current.title}
            </span>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Desktop UI views"
          >
            {SLIDES.map((slide, idx) => {
              const Icon = slide.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`inline-flex items-center gap-1.5 rounded-none px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-background/70 text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{slide.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Screenshot Viewport */}
        <div className="relative bg-slate-950">
          <img
            src={current.src}
            alt={`AI Middleware Desktop Studio — ${current.title}`}
            className="w-full h-auto max-h-[540px] object-contain mx-auto select-none"
          />

          <button
            type="button"
            onClick={prev}
            aria-label="Previous Desktop UI screenshot"
            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-none border border-white/15 bg-slate-900/80 text-white backdrop-blur hover:bg-slate-800 transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next Desktop UI screenshot"
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-none border border-white/15 bg-slate-900/80 text-white backdrop-blur hover:bg-slate-800 transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Caption & Slide Dots */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-border bg-card px-5 py-3.5">
          <div className="space-y-0.5">
            <div className="text-sm font-semibold text-foreground">{current.title}</div>
            <p className="text-xs text-muted-foreground">{current.caption}</p>
          </div>

          <div className="flex items-center gap-2">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${slide.title}`}
                className={`h-2 rounded-none transition-all ${
                  idx === activeIndex
                    ? "w-6 bg-primary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
