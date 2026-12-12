import { useEffect, useMemo, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Terminal,
  Camera,
  Film,
  ArrowDown,
  Download,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Workflow,
  Cpu,
} from "lucide-react";
import cliRecordingData from "@/data/cli-recording.json";

type DemoTab = "playback" | "snapshots" | "video";
type CategoryKey = "all" | "setup-security" | "tasks-recipes" | "mcp-hub";

export interface CliScene {
  id: string;
  category: string;
  title: string;
  command: string;
  summary: string;
  screenshot: string;
  durationMs: number;
  exitCode: number;
  output: string;
}

const ALL_SCENES: CliScene[] = cliRecordingData.scenes;

const CATEGORY_TABS: { id: CategoryKey; label: string; icon: typeof Terminal }[] = [
  { id: "all", label: "All Workflows", icon: Terminal },
  { id: "setup-security", label: "Setup & Security", icon: ShieldCheck },
  { id: "tasks-recipes", label: "Tasks & Recipes", icon: Workflow },
  { id: "mcp-hub", label: "MCP & Hub", icon: Cpu },
];

export function CliDemoSection() {
  const [activeTab, setActiveTab] = useState<DemoTab>("playback");
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [activeSceneId, setActiveSceneId] = useState<string>(ALL_SCENES[0]?.id ?? "command-center");
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [typedCmdLen, setTypedCmdLen] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);

  const visibleScenes = useMemo(
    () =>
      activeCategory === "all"
        ? ALL_SCENES
        : ALL_SCENES.filter((s) => s.category === activeCategory),
    [activeCategory],
  );

  const activeScene =
    visibleScenes.find((s) => s.id === activeSceneId) ?? visibleScenes[0] ?? ALL_SCENES[0];

  useEffect(() => {
    if (!activeScene || activeTab !== "playback" || !isPlaying) return;

    const lines = activeScene.output.split(/\r?\n/);
    const totalCmd = activeScene.command.length;
    const totalLines = lines.length;

    const timer = setInterval(() => {
      if (typedCmdLen < totalCmd) {
        setTypedCmdLen((prev) => Math.min(totalCmd, prev + 2 * speed));
      } else if (visibleLines < totalLines) {
        setVisibleLines((prev) => Math.min(totalLines, prev + 2 * speed));
      } else {
        setTimeout(() => {
          const curIdx = visibleScenes.findIndex((s) => s.id === activeScene.id);
          const nextScene = visibleScenes[(curIdx + 1) % visibleScenes.length] ?? visibleScenes[0];
          if (nextScene) {
            setActiveSceneId(nextScene.id);
          }
          setTypedCmdLen(0);
          setVisibleLines(0);
        }, 2200 / speed);
        clearInterval(timer);
      }
    }, 35);

    return () => clearInterval(timer);
  }, [activeScene, activeTab, isPlaying, speed, typedCmdLen, visibleLines, visibleScenes]);

  if (!activeScene) {
    return null;
  }

  const selectCategory = (cat: CategoryKey) => {
    setActiveCategory(cat);
    const nextList =
      cat === "all" ? ALL_SCENES : ALL_SCENES.filter((s) => s.category === cat);
    const first = nextList[0];
    if (first && !nextList.some((s) => s.id === activeSceneId)) {
      setActiveSceneId(first.id);
      if (isPlaying) {
        setTypedCmdLen(0);
        setVisibleLines(0);
      } else {
        setTypedCmdLen(first.command.length);
        setVisibleLines(first.output.split(/\r?\n/).length);
      }
    }
  };

  const selectScene = (scene: CliScene) => {
    setActiveSceneId(scene.id);
    if (isPlaying) {
      setTypedCmdLen(0);
      setVisibleLines(0);
    } else {
      setTypedCmdLen(scene.command.length);
      setVisibleLines(scene.output.split(/\r?\n/).length);
    }
  };

  const handleRestart = () => {
    setTypedCmdLen(0);
    setVisibleLines(0);
    setIsPlaying(true);
  };

  const allLines = activeScene.output.split(/\r?\n/);
  const renderedOutput = allLines
    .slice(0, isPlaying ? visibleLines : allLines.length)
    .join("\n");

  return (
    <section
      id="cli-demo"
      className="mx-auto max-w-6xl px-6 py-20 border-t border-border scroll-mt-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Recorded Pre-Install Preview · {ALL_SCENES.length} Live Workflows
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            See the CLI Execute Live <span className="text-primary">Before You Install</span>
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Captured directly from real{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded-none">aimiddleware</code>{" "}
            CLI executions—hardware-tier onboarding, model search &amp; sizing fit, local weight
            downloading, Quantum Vault sealing, custom tasks, recipes, MCP compute, and firewall
            governance.
          </p>
        </div>

        <a
          href="#installers"
          className="inline-flex items-center gap-2 rounded-noneg bg-foreground px-4 py-2.5 text-xs font-semibold text-background hover:opacity-90 self-start shrink-0"
        >
          <span>Skip to Tiered Installers</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* View Mode Tabs + Playback Controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-none border border-border bg-card p-1 gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("playback")}
            className={`inline-flex items-center gap-1.5 rounded-noneg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === "playback"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>Interactive Recording</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("snapshots")}
            className={`inline-flex items-center gap-1.5 rounded-noneg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === "snapshots"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Camera className="h-3.5 w-3.5" />
            <span>CLI Snapshots ({ALL_SCENES.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("video")}
            className={`inline-flex items-center gap-1.5 rounded-noneg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === "video"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            <span>Recorded Video (.webm)</span>
          </button>
        </div>

        {activeTab === "playback" && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-noneg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isPlaying ? "Pause" : "Play"}</span>
            </button>
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 rounded-noneg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay</span>
            </button>
            <button
              type="button"
              onClick={() => setSpeed((s) => (s === 1 ? 2 : 1))}
              className="rounded-noneg border border-border bg-card px-2.5 py-1.5 font-mono text-xs font-semibold text-primary hover:bg-muted"
            >
              {speed}x
            </button>
          </div>
        )}
      </div>

      {/* Category Filter + Scene Pills */}
      {activeTab !== "video" && (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_TABS.map((cat) => {
              const Icon = cat.icon;
              const selected = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => selectCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-none px-3 py-1 text-xs font-semibold transition-colors ${
                    selected
                      ? "bg-foreground text-background"
                      : "border border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2">
            {visibleScenes.map((sc, idx) => {
              const active = sc.id === activeScene.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => selectScene(sc)}
                  className={`rounded-noneg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-primary bg-accent text-accent-foreground ring-1 ring-primary"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="font-mono text-primary mr-1.5">
                    {String(idx + 1).padStart(2, "0")}.
                  </span>
                  {sc.title}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Stage Content */}
      <div className="mt-5">
        {activeTab === "playback" && (
          <div className="rounded-none border border-slate-800 bg-slate-950 shadow-lg overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-none bg-rose-500" />
                <span className="h-2.5 w-2.5 rounded-none bg-amber-500" />
                <span className="h-2.5 w-2.5 rounded-none bg-emerald-500" />
                <span className="ml-2 font-mono text-xs text-slate-300 font-semibold">
                  aimiddleware CLI · {activeScene.title}
                </span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 className="h-3 w-3" /> exit {activeScene.exitCode}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {activeScene.durationMs}ms
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-relaxed text-slate-200 min-h-[380px] max-h-[460px] overflow-y-auto">
              <div className="flex items-center flex-wrap gap-1.5 pb-3 border-b border-slate-800/80">
                <span className="text-sky-400 font-bold">operator@sovereign:~$</span>
                <span className="text-white font-semibold">
                  {activeScene.command.slice(0, isPlaying ? typedCmdLen : activeScene.command.length)}
                </span>
                {isPlaying && (
                  <span
                    className="inline-block h-4 w-2 bg-sky-400 animate-pulse"
                    aria-hidden="true"
                  />
                )}
              </div>
              <pre className="mt-3 whitespace-pre-wrap break-words text-slate-300 font-mono text-xs sm:text-[12.5px]">
                {renderedOutput}
              </pre>
            </div>

            <div className="border-t border-slate-800 bg-slate-900/70 px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span>{activeScene.summary}</span>
              <button
                type="button"
                onClick={() => setActiveTab("snapshots")}
                className="font-mono text-sky-400 hover:underline text-[11px]"
              >
                Inspect PNG Snapshot →
              </button>
            </div>
          </div>
        )}

        {activeTab === "snapshots" && (
          <div className="rounded-none border border-border bg-card shadow-sm overflow-hidden">
            <div className="bg-slate-950 p-3 sm:p-5 flex justify-center">
              <img
                src={activeScene.screenshot}
                alt={`AI Middleware CLI snapshot: ${activeScene.title}`}
                className="w-full max-w-5xl rounded-noneg border border-slate-800 object-contain shadow-md"
              />
            </div>
            <div className="border-t border-border bg-secondary/40 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="font-display text-sm font-bold text-foreground">{activeScene.title}</p>
                <p className="text-xs text-muted-foreground">{activeScene.summary}</p>
              </div>
              <a
                href={activeScene.screenshot}
                download
                className="inline-flex items-center gap-1.5 rounded-noneg border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
              >
                <Download className="h-3.5 w-3.5 text-primary" />
                <span>Download Snapshot PNG</span>
              </a>
            </div>
          </div>
        )}

        {activeTab === "video" && (
          <div className="rounded-none border border-border bg-card shadow-sm overflow-hidden">
            <div className="bg-slate-950 p-3 sm:p-4">
              <video
                src="/recordings/aimiddleware-cli-demo.webm"
                poster={ALL_SCENES[0]?.screenshot ?? "/screenshots/cli-onboarding-sizing.png"}
                controls
                playsInline
                className="w-full rounded-noneg border border-slate-800"
              >
                Your browser does not support embedded WebM recordings.
              </video>
            </div>
            <div className="border-t border-border bg-secondary/40 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="font-display text-sm font-bold text-foreground">
                  Full {ALL_SCENES.length}-Feature Recorded CLI Walkthrough (Onboarding, Model Sizing &amp; Download, Vault, Tasks, Recipes, MCP &amp; Firewall)
                </p>
                <p className="text-xs text-muted-foreground">
                  Recorded cleanly in headless Chromium from live captured CLI outputs.
                </p>
              </div>
              <a
                href="/recordings/aimiddleware-cli-demo.webm"
                download
                className="inline-flex items-center gap-1.5 rounded-noneg border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
              >
                <Download className="h-3.5 w-3.5 text-primary" />
                <span>Download Recording (.webm)</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
