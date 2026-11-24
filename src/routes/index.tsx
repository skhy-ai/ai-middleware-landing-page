import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { 
  interestSchema, 
  roleOptions, 
  WAITLIST_RECIPIENT_EMAIL, 
  LAUNCH_DATE_LABEL, 
  buildWaitlistMailtoUrl, 
  WHATSAPP_CONTACTS,
  type InterestFormValues 
} from "@/lib/interest";
import { 
  Download, 
  Terminal, 
  Copy, 
  Check, 
  Cpu, 
  ShieldCheck, 
  Radio, 
  Brain,
  Package,
  Layers,
  ExternalLink,
  Info,
  GitBranch,
  Mail,
  Sparkles,
  Calendar
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Middleware — Open Source Architecture for Models, Tasks & Agents" },
      { name: "description", content: "Long-horizon multi-agent control plane powered by Vidur (Execution), DataC (Acquisition & Hygiene) and DataS (Telemetry Streaming) — open-source, modular, self-hostable. Coming Dev 7, 2026." },
      { property: "og:title", content: "AI Middleware — Vidur, DataC & DataS" },
      { property: "og:description", content: "Route models, execute 22-domain task pipelines, audit data streams and orchestrate stateful multi-week missions. Join waitlist for Dev 7, 2026." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aimiddleware.io/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://aimiddleware.io/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "AI Middleware",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Linux, macOS, Windows",
          releaseDate: "2026-12-07",
          description:
            "Modular open-source AI middleware framework consisting of Vidur execution gateway, DataC data hygiene, DataS streaming, and aimiddleware orchestrator. Launching Dev 7, 2026.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          author: {
            "@type": "Organization",
            name: "AI Middleware / SKHY Systems",
            email: "babu@skhy.systems",
            url: "https://aimiddleware.io",
          },
          featureList: [
            "Vidur Execution Plane with model registry and 22-domain task pipelines",
            "DataC Acquisition & Hygiene with sandbox quarantine and RAG staging",
            "DataS Real-Time Telemetry with SSE egress and webhook alerts",
            "aimiddleware Control Plane with PostgreSQL checkpointed LangGraph DAG",
            "Decoupled stand-alone executables and unified desktop cockpit",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const features = [
  { tag: "01", title: "Vidur Execution Plane", body: "Model registry, VRAM guard, 22-domain custom Python task pipelines, and MCP server gateway on port 8000." },
  { tag: "02", title: "DataC Acquisition & Hygiene", body: "Scrapes web, PDFs, and RSS feeds with heuristic malware analysis, quarantine sandbox, and RAG vector staging." },
  { tag: "03", title: "DataS Real-Time Telemetry", body: "Dual-ingress HTTP/MQTT circular buffer, live SSE egress, and automated webhook event triggers on threat detection." },
  { tag: "04", title: "aimiddleware Control Plane", body: "Stateful LangGraph DAG state machine with PostgreSQL checkpointing, yield & resume sleep cycles, and HITL approvals." },
  { tag: "05", title: "Standalone Executables", body: "Run each product independently as a headless microservice daemon or launch the unified desktop studio cockpit." },
  { tag: "06", title: "Multi-Modal Modalities", body: "Native routing for text, vision, STFT acoustic spectra, RF telemetry, and 3D CAD/CFD physics workflows." },
];

const hosting = [
  {
    group: "GPU clouds",
    note: "rent by the hour",
    items: ["Lambda Cloud", "RunPod", "CoreWeave", "Together AI", "Nebius", "Vast.ai", "Paperspace"],
  },
  {
    group: "Hyperscalers",
    note: "your existing account",
    items: ["AWS", "Azure", "Google Cloud", "DigitalOcean", "Oracle Cloud", "Hetzner", "OVHcloud"],
  },
  {
    group: "Serverless & containers",
    note: "scale to zero when idle",
    items: ["Google Cloud Run", "AWS Fargate", "Azure Container Apps", "Modal", "Fly.io", "Replicate"],
  },
];

const products = [
  {
    id: "vidur",
    name: "Vidur AI",
    badge: "Execution Gateway",
    port: "Port 8000",
    icon: Cpu,
    role: "The Muscle",
    description: "Hosts model registry, routes tasks to local or cloud GPUs, executes Python task pipelines across 6 clusters, and proxies MCP tools.",
    binary: "vidur-server.exe (Git LFS)",
    command: "pip install aimiddleware-vidur && vidur-server"
  },
  {
    id: "datac",
    name: "DataC",
    badge: "Acquisition & Hygiene",
    port: "Port 8002",
    icon: ShieldCheck,
    role: "The Ears & Memory",
    description: "Continuous scraping of RSS, web, and PDFs with heuristic malware sandbox, quarantine isolation, and episodic vector store indexing.",
    binary: "datac-engine.exe (Git LFS)",
    command: "pip install aimiddleware-datac && datac-engine"
  },
  {
    id: "datas",
    name: "DataS",
    badge: "Streaming Telemetry",
    port: "Port 8001",
    icon: Radio,
    role: "The Nervous System",
    description: "High-speed circular ring buffer for IoT, acoustic, and RF telemetry. Live SSE stream dispatching and event webhooks.",
    binary: "datas-stream.exe (Git LFS)",
    command: "pip install aimiddleware-datas && datas-stream"
  },
  {
    id: "orchestrator",
    name: "aimiddleware",
    badge: "Control Plane",
    port: "Port 8003",
    icon: Brain,
    role: "The Brain",
    description: "Long-horizon multi-agent state machine. Maintains DAGs with state checkpointing, yield & resume sleep cycles, and HITL approvals.",
    binary: "aimiddleware.exe (Git LFS)",
    command: "pip install aimiddleware-orchestrator && aimiddleware server"
  }
];

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29" />
    </svg>
  );
}

function Index() {
  return (
    <div className="min-h-screen overflow-hidden">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="font-display text-lg font-bold flex items-center gap-2">
          <span className="text-primary">◆</span> AI Middleware
        </span>

        {/* WhatsApp Direct Connect Contact Bar (replacing toplist headers) */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-50/80 px-4 py-1.5 text-xs text-emerald-950 shadow-xs">
            <WhatsAppIcon className="h-4 w-4 text-emerald-600 shrink-0" />
            <span className="font-semibold text-emerald-800">WhatsApp to connect:</span>
            {WHATSAPP_CONTACTS.map((c, i) => (
              <span key={c.number} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-emerald-300">·</span>}
                <a
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono hover:text-emerald-700 hover:underline flex items-center gap-1"
                  title={`Connect on WhatsApp (${c.region})`}
                >
                  <span>{c.flag}</span> {c.number}
                </a>
              </span>
            ))}
          </div>

          {/* Medium Screen Compact View */}
          <div className="hidden sm:flex lg:hidden items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50/80 px-3 py-1.5 text-xs text-emerald-950">
            <WhatsAppIcon className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span className="font-semibold text-emerald-800">WhatsApp:</span>
            <a href={WHATSAPP_CONTACTS[0].url} target="_blank" rel="noreferrer" className="font-mono hover:underline">
              {WHATSAPP_CONTACTS[0].flag} {WHATSAPP_CONTACTS[0].number}
            </a>
            <span className="text-emerald-300">·</span>
            <a href={WHATSAPP_CONTACTS[2].url} target="_blank" rel="noreferrer" className="font-mono hover:underline">
              {WHATSAPP_CONTACTS[2].flag} {WHATSAPP_CONTACTS[2].number}
            </a>
          </div>

          {/* Mobile Screen View */}
          <a
            href={WHATSAPP_CONTACTS[0].url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex sm:hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800"
            title="Connect on WhatsApp"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 text-emerald-600" />
            <span>WhatsApp</span>
          </a>

          <a
            href="#waitlist"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Join the Waitlist
          </a>
        </div>
      </nav>

      <header className="relative">
        <div className="hero-glow absolute inset-0" />
        <div className="grid-bg absolute inset-0" />
        <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-20 text-center">
          {/* Coming Soon on Dev 7 2026 Badge */}
          <div className="flex justify-center mb-6">
            <a
              href="#waitlist"
              className="group inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary transition-all hover:bg-primary/20 glow-shadow"
            >
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span>Coming Soon on <strong>Dev 7, 2026</strong></span>
              <span className="text-muted-foreground group-hover:text-primary transition-colors">· Join the Waitlist →</span>
            </a>
          </div>

          <p className="mx-auto mb-6 inline-block rounded-full border border-border bg-card px-4 py-1 font-mono text-xs text-primary">
            vidur · datac · datas · aimiddleware orchestrator
          </p>
          <h1 className="text-6xl font-bold leading-[1.02] tracking-tight md:text-8xl">
            AI middleware<span className="text-primary">.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Long-horizon multi-agent orchestration strictly decoupled from multi-modal execution. 
            Route models to 22 domain skills, stream live telemetry, sanitize incoming data, and drive stateful sleep-wake cycles.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="#waitlist" className="glow-shadow rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground flex items-center gap-2 hover:opacity-90 transition-opacity">
              <Sparkles size={18} /> Join the Waitlist (Dev 7, 2026)
            </a>
            <a href="http://localhost:5173" target="_blank" rel="noreferrer" className="rounded-lg border border-border bg-card px-6 py-3 font-semibold flex items-center gap-2 hover:bg-secondary transition-colors">
              <ExternalLink size={18} /> Launch Desktop Studio Cockpit
            </a>
            <a href="#download" className="rounded-lg border border-border bg-card px-6 py-3 font-semibold flex items-center gap-2 hover:bg-secondary transition-colors">
              <Download size={18} /> Git LFS Releases
            </a>
            <a href="#products" className="rounded-lg border border-border bg-card px-6 py-3 font-semibold hover:bg-secondary transition-colors">
              Explore 4 Products
            </a>
          </div>

          <div className="mx-auto mt-16 max-w-3xl rounded-xl border border-slate-200 bg-slate-50/80 p-6 text-left font-mono text-sm shadow-sm">
            <div className="mb-4 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-500" />
            </div>
            <pre className="overflow-x-auto text-slate-700">{`# Multi-Day Long-Horizon Mission DAG
mission "autonomous-sector-survey":
  control_plane -> `}<span className="text-primary">aimiddleware@port:8003</span>{` [PostgreSQL Checkpointer]
  step 01: plan         task: vidur://meta-planner -> generate JSON DAG
  step 02: aerodynamics task: vidur://openfoam-cfd [OpenFOAM cluster]
  step 03: telemetry    stream: datas://acoustic-stream [SSE Egress :8001]
  step 04: sleep_wake   condition: datas.alert_level == "THREAT_DETECTED"
  step 05: memory_sync  push: datac://episodic-vault [ChromaDB :8002]`}</pre>
          </div>
        </div>
      </header>

      {/* 4 Pillars Architecture Breakdown */}
      <section id="products" className="mx-auto max-w-6xl px-6 py-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-2">Modular System Topology</p>
          <h2 className="text-4xl font-bold md:text-5xl">Four Decoupled Products. One Unified Stack.</h2>
          <p className="mt-4 text-muted-foreground">
            Each product compiles to its own independent executable and microservice daemon, or runs seamlessly inside the unified desktop cockpit.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.id} className="rounded-xl border border-border bg-card p-6 flex flex-col justify-between hover:border-primary/50 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                      <Icon size={22} />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground border border-border rounded px-2 py-0.5">
                      {p.port}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold">{p.name}</h3>
                  <span className="text-xs font-mono text-primary block mt-0.5 mb-3">{p.role}</span>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {p.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border">
                  <span className="text-xs font-mono text-muted-foreground block truncate">
                    exe: {p.binary}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-24 border-t border-border">
        <h2 className="text-4xl font-bold md:text-5xl">One layer. Every moving part.</h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
          {features.map((f) => (
            <div key={f.tag} className="bg-background p-8 transition-colors hover:bg-card">
              <span className="font-mono text-xs text-primary">{f.tag}</span>
              <h3 className="mt-3 text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Download Hub */}
      <DownloadSection />

      {/* Cloud & Hardware Deploy */}
      <section id="deploy" className="mx-auto max-w-6xl px-6 py-24">
        <div className="rounded-2xl border border-border bg-card p-10 md:p-16">
          <h2 className="text-4xl font-bold md:text-5xl">Your models. Your infra.</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Pull any open model from GitHub at any time and run it on your own GPU, a hourly GPU cloud, or a VM in the cloud you already pay for. Expose Task APIs whenever you're ready.
          </p>

          <div className="mt-8 space-y-2 rounded-lg border border-border bg-background p-5 font-mono text-sm">
            <p><span className="text-primary">$</span> aimiddleware pull meta-llama/Llama-3.1-8B-Instruct --host <span className="text-aqua">local:rtx4090</span></p>
            <p><span className="text-primary">$</span> aimiddleware launch --title "Acoustic Sweep" --cluster "01_spatial_and_edge" --skill "physical-sensor-fusion"</p>
            <p><span className="text-primary">$</span> vidur-server --port 8000 --gateway-all</p>
          </div>

          <div className="mt-10 space-y-6">
            {hosting.map((g) => (
              <div key={g.group} className="grid gap-3 md:grid-cols-[200px_1fr] md:items-start">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-primary">{g.group}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{g.note}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((c) => (
                    <span key={c} className="rounded-full border border-border bg-background px-4 py-1.5 text-sm">{c}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ExpressInterest />

      <footer className="mx-auto max-w-6xl border-t border-border px-6 py-10 text-sm text-muted-foreground flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="font-semibold text-foreground flex items-center gap-2 mb-1">
            <span className="text-primary">◆</span> AI Middleware
          </div>
          <div>
            © 2026 AI Middleware Foundation · Launching <strong>Dev 7, 2026</strong> · Email:{" "}
            <a href={`mailto:${WAITLIST_RECIPIENT_EMAIL}`} className="text-primary hover:underline font-semibold">
              {WAITLIST_RECIPIENT_EMAIL}
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6 text-xs">
          <div className="flex items-center gap-1.5 font-medium text-emerald-800">
            <WhatsAppIcon className="h-3.5 w-3.5 text-emerald-600" />
            <span className="font-semibold">WhatsApp to connect:</span>
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-emerald-950">
            {WHATSAPP_CONTACTS.map((c, i) => (
              <span key={c.number} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-muted-foreground/40">·</span>}
                <a
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary hover:underline flex items-center gap-1"
                >
                  <span>{c.flag}</span> {c.number}
                </a>
              </span>
            ))}
          </div>
          <a href="#waitlist" className="text-primary hover:underline font-semibold sm:ml-2">
            Join Waitlist
          </a>
        </div>
      </footer>
    </div>
  );
}

function DownloadSection() {
  const [activeTab, setActiveTab] = useState<"git-lfs" | "powershell" | "bash" | "pip" | "docker">("git-lfs");
  const [copied, setCopied] = useState(false);

  const installSnippets = {
    "git-lfs": "git clone https://github.com/skhy-ai/ai-middleware.git && cd ai-middleware && git lfs install && git lfs pull && python start_aimiddleware.py --all --with-ui",
    powershell: "git clone https://github.com/skhy-ai/ai-middleware.git; cd ai-middleware; git lfs install; git lfs pull; python start_aimiddleware.py --all --with-ui",
    bash: "git clone https://github.com/skhy-ai/ai-middleware.git && cd ai-middleware && git lfs install && git lfs pull && python start_aimiddleware.py --all --with-ui",
    pip: "pip install git+https://github.com/skhy-ai/ai-middleware.git#subdirectory=packages/vidur",
    docker: "docker run -d -p 8000-8003:8000-8003 -p 5173:5173 ghcr.io/skhy-ai/ai-middleware:latest"
  };

  const copyCommand = () => {
    navigator.clipboard.writeText(installSnippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="download" className="mx-auto max-w-6xl px-6 py-24 border-t border-border">
      <div className="rounded-2xl border border-border bg-card p-10 md:p-16 glow-shadow">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Open-Source Distribution</p>
            <span className="rounded bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-400 border border-amber-500/20">
              Git LFS Tracked
            </span>
          </div>
          <h2 className="mt-2 text-4xl font-bold md:text-5xl">Download & Install</h2>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            Install the complete ecosystem on your workstation or server. Standalone platform installers 
            are currently staged as <strong>Git LFS placeholders</strong> in the repository. Full local execution 
            is available right now by cloning the repo with Git LFS or running via the unified launcher.
          </p>
        </div>

        {/* Git LFS Placeholder Notice Banner */}
        <div className="mt-8 rounded-xl border border-amber-500/30 bg-amber-500/10 p-5 text-amber-200">
          <div className="flex items-start gap-3">
            <Info className="text-amber-400 shrink-0 mt-0.5" size={20} />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h4 className="font-semibold text-amber-300 text-sm">Git LFS Staged Placeholders Notice</h4>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold uppercase">
                  Git LFS Staged
                </span>
              </div>
              <p className="text-xs text-amber-200/90 leading-relaxed">
                The binary installers (<code className="font-mono bg-amber-500/20 px-1 py-0.5 rounded text-amber-200">.exe</code>, <code className="font-mono bg-amber-500/20 px-1 py-0.5 rounded text-amber-200">.dmg</code>, <code className="font-mono bg-amber-500/20 px-1 py-0.5 rounded text-amber-200">.AppImage</code>) linked below are currently <strong>Git LFS pointer placeholders</strong> hosted in the GitHub repository. To pull the binary payloads, ensure Git LFS is installed (<code className="font-mono bg-amber-500/20 px-1 py-0.5 rounded text-amber-200">git lfs install</code>) and run <code className="font-mono bg-amber-500/20 px-1 py-0.5 rounded text-amber-200">git lfs pull</code>, or run directly from source via the supervisor script.
              </p>
            </div>
          </div>
        </div>

        {/* Platform Downloads */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-background p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-primary font-bold">WINDOWS</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-secondary text-muted-foreground border border-border">LFS Placeholder</span>
              </div>
              <h3 className="text-lg font-bold mt-1">Windows x64</h3>
              <p className="text-xs text-muted-foreground mt-1">NSIS Setup (.exe) or Portable Zip</p>
            </div>
            <div className="mt-6 flex flex-col gap-2">
              <a 
                href="https://github.com/skhy-ai/ai-middleware/releases/download/v0.2.0/aimiddleware-windows-setup.exe"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground text-center flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
              >
                <Download size={14} /> Download Installer (.exe) [Git LFS]
              </a>
              <a 
                href="https://github.com/skhy-ai/ai-middleware/releases/download/v0.2.0/aimiddleware-windows-x64.zip" 
                target="_blank"
                rel="noreferrer"
                className="text-xs text-muted-foreground text-center hover:underline"
              >
                Download Portable Zip (x64) [Git LFS]
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-background p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-primary font-bold">LINUX</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-secondary text-muted-foreground border border-border">LFS Placeholder</span>
              </div>
              <h3 className="text-lg font-bold mt-1">Linux x86_64</h3>
              <p className="text-xs text-muted-foreground mt-1">AppImage, Debian, or tar.gz</p>
            </div>
            <div className="mt-6 flex flex-col gap-2">
              <a 
                href="https://github.com/skhy-ai/ai-middleware/releases/download/v0.2.0/aimiddleware-linux-x86_64.AppImage"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground text-center flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
              >
                <Download size={14} /> Download AppImage [Git LFS]
              </a>
              <a 
                href="https://github.com/skhy-ai/ai-middleware/releases/download/v0.2.0/aimiddleware-linux-x86_64.tar.gz" 
                target="_blank"
                rel="noreferrer"
                className="text-xs text-muted-foreground text-center hover:underline"
              >
                Download tar.gz Archive [Git LFS]
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-background p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-primary font-bold">MACOS</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-secondary text-muted-foreground border border-border">LFS Placeholder</span>
              </div>
              <h3 className="text-lg font-bold mt-1">macOS (Apple Silicon & Intel)</h3>
              <p className="text-xs text-muted-foreground mt-1">DMG with Metal Acceleration</p>
            </div>
            <div className="mt-6 flex flex-col gap-2">
              <a 
                href="https://github.com/skhy-ai/ai-middleware/releases/download/v0.2.0/aimiddleware-darwin-arm64.dmg"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground text-center flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
              >
                <Download size={14} /> Apple Silicon (.dmg) [Git LFS]
              </a>
              <a 
                href="https://github.com/skhy-ai/ai-middleware/releases/download/v0.2.0/aimiddleware-darwin-x64.dmg" 
                target="_blank"
                rel="noreferrer"
                className="text-xs text-muted-foreground text-center hover:underline"
              >
                Intel Mac (.dmg) [Git LFS]
              </a>
            </div>
          </div>
        </div>

        {/* Quickstart Command Tabs */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <span className="text-sm font-semibold flex items-center gap-2">
              <Terminal size={16} className="text-primary" /> Source &amp; Git LFS Commands
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button 
                onClick={() => setActiveTab("git-lfs")}
                className={`px-3 py-1 text-xs rounded-md font-mono transition-colors ${activeTab === "git-lfs" ? "bg-primary text-primary-foreground font-bold" : "bg-background border border-border text-muted-foreground hover:text-foreground"}`}
              >
                Git LFS (Recommended)
              </button>
              <button 
                onClick={() => setActiveTab("powershell")}
                className={`px-3 py-1 text-xs rounded-md font-mono transition-colors ${activeTab === "powershell" ? "bg-primary text-primary-foreground" : "bg-background border border-border text-muted-foreground hover:text-foreground"}`}
              >
                PowerShell
              </button>
              <button 
                onClick={() => setActiveTab("bash")}
                className={`px-3 py-1 text-xs rounded-md font-mono transition-colors ${activeTab === "bash" ? "bg-primary text-primary-foreground" : "bg-background border border-border text-muted-foreground hover:text-foreground"}`}
              >
                Bash (Linux/Mac)
              </button>
              <button 
                onClick={() => setActiveTab("pip")}
                className={`px-3 py-1 text-xs rounded-md font-mono transition-colors ${activeTab === "pip" ? "bg-primary text-primary-foreground" : "bg-background border border-border text-muted-foreground hover:text-foreground"}`}
              >
                pip
              </button>
              <button 
                onClick={() => setActiveTab("docker")}
                className={`px-3 py-1 text-xs rounded-md font-mono transition-colors ${activeTab === "docker" ? "bg-primary text-primary-foreground" : "bg-background border border-border text-muted-foreground hover:text-foreground"}`}
              >
                Docker
              </button>
            </div>
          </div>

          <div className="relative rounded-lg border border-border bg-background p-4 font-mono text-sm flex items-center justify-between">
            <span className="text-primary select-all overflow-x-auto whitespace-pre-wrap break-all">
              $ {installSnippets[activeTab]}
            </span>
            <button
              onClick={copyCommand}
              className="ml-4 p-2 rounded hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors shrink-0"
              title="Copy Command"
            >
              {copied ? <Check size={16} className="text-primary" /> : <Copy size={16} />}
            </button>
          </div>

          {/* 3-Step Git LFS Setup Flow */}
          <div className="mt-8 grid gap-3 sm:grid-cols-3 pt-6 border-t border-border/60">
            <div className="rounded-lg border border-border/80 bg-background/50 p-4">
              <span className="text-[11px] font-mono text-primary font-bold">STEP 1</span>
              <p className="text-sm font-semibold mt-1">Install Git LFS</p>
              <p className="text-xs text-muted-foreground mt-1">Run <code className="text-primary font-mono">git lfs install</code> once to enable large file tracking on your machine.</p>
            </div>
            <div className="rounded-lg border border-border/80 bg-background/50 p-4">
              <span className="text-[11px] font-mono text-primary font-bold">STEP 2</span>
              <p className="text-sm font-semibold mt-1">Pull Placeholders</p>
              <p className="text-xs text-muted-foreground mt-1">Execute <code className="text-primary font-mono">git lfs pull</code> inside the repository to download binary payloads.</p>
            </div>
            <div className="rounded-lg border border-border/80 bg-background/50 p-4">
              <span className="text-[11px] font-mono text-primary font-bold">STEP 3</span>
              <p className="text-sm font-semibold mt-1">Run Full Stack</p>
              <p className="text-xs text-muted-foreground mt-1">Start all 4 microservices + Studio Cockpit via <code className="text-primary font-mono">python start_aimiddleware.py --all --with-ui</code>.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const emptyValues = { email: "", name: "", role: "", useCase: "" };

type FieldKey = keyof typeof emptyValues;
type FieldErrors = Partial<Record<FieldKey, string>>;

function ExpressInterest() {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [failure, setFailure] = useState("");
  const [submittedData, setSubmittedData] = useState<InterestFormValues | null>(null);

  const setField = (key: keyof typeof emptyValues, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFailure("");

    const parsed = interestSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = (issue.path[0] ?? "email") as FieldKey;
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStatus("sending");

    const payload = {
      email: parsed.data.email,
      name: parsed.data.name || "N/A",
      role: parsed.data.role || "N/A",
      use_case: parsed.data.useCase || "N/A",
      launch_target: LAUNCH_DATE_LABEL,
      _subject: `[AI Middleware Waitlist] New submission from ${parsed.data.name || parsed.data.email} (${LAUNCH_DATE_LABEL})`,
    };

    // Dispatch email notification to babu@skhy.systems via FormSubmit AJAX endpoint
    try {
      await fetch(`https://formsubmit.co/ajax/${WAITLIST_RECIPIENT_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.warn("Direct email dispatch warning:", err);
    }

    setSubmittedData(parsed.data);
    setStatus("sent");
    setValues(emptyValues);
  }

  const fieldClass =
    "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <section id="waitlist" className="mx-auto max-w-6xl px-6 py-24 scroll-mt-12">
      {/* Anchor for backward compatibility with existing links */}
      <span id="interest" className="sr-only" />
      <div className="grid gap-12 md:grid-cols-[1fr_1.05fr] md:items-start">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1 font-mono text-xs text-primary mb-3">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span>COMING SOON · {LAUNCH_DATE_LABEL.toUpperCase()}</span>
          </div>
          <h2 className="mt-2 text-4xl font-bold md:text-5xl">Join the Waitlist.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            AI Middleware is scheduled for official launch on <strong>Dev 7, 2026</strong>. 
            Join the waitlist for priority access to standalone executables (Vidur, DataC, DataS, aimiddleware), cloud provisioning templates, and developer SDKs.
          </p>
          <div className="mt-6 rounded-lg border border-border/80 bg-background/50 p-4 text-xs text-muted-foreground flex items-center gap-3">
            <Mail size={16} className="text-primary shrink-0" />
            <span>
              Waitlist applications are submitted directly to <a href={`mailto:${WAITLIST_RECIPIENT_EMAIL}`} className="text-foreground hover:underline font-semibold">{WAITLIST_RECIPIENT_EMAIL}</a> for launch day invitations.
            </span>
          </div>
          <div className="mt-6 rounded-lg border border-emerald-500/30 bg-emerald-50/70 p-4 text-xs text-emerald-950">
            <div className="flex items-center gap-2 font-semibold text-emerald-900 mb-2">
              <WhatsAppIcon className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Connect on WhatsApp for Instant Inquiries &amp; Architecture:</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-3 font-mono text-xs">
              {WHATSAPP_CONTACTS.map((c) => (
                <a
                  key={c.number}
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 rounded border border-emerald-500/20 bg-white/80 px-2.5 py-1.5 hover:bg-emerald-100/60 hover:text-emerald-900 transition-colors"
                >
                  <span>{c.flag}</span>
                  <span className="truncate">{c.number}</span>
                </a>
              ))}
            </div>
          </div>

          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-3"><span className="text-primary">→</span> Official Day-1 access on Dev 7, 2026</li>
            <li className="flex gap-3"><span className="text-primary">→</span> Direct download links for Vidur, DataC &amp; DataS executables</li>
            <li className="flex gap-3"><span className="text-primary">→</span> Custom task pipeline templates &amp; multi-agent mission presets</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-8 glow-shadow">
          {status === "sent" ? (
            <div className="py-10 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Check size={24} />
              </div>
              <p className="font-display text-2xl font-bold">You're on the waitlist!</p>
              <p className="mt-3 text-sm text-muted-foreground max-w-md mx-auto">
                Thank you! Your waitlist submission for the <strong>Dev 7, 2026</strong> release has been forwarded to <strong>{WAITLIST_RECIPIENT_EMAIL}</strong>.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2 font-mono text-xs text-emerald-800">
                <span className="flex items-center gap-1 font-sans font-semibold">
                  <WhatsAppIcon className="h-3.5 w-3.5 text-emerald-600" /> WhatsApp:
                </span>
                {WHATSAPP_CONTACTS.map((c) => (
                  <a
                    key={c.number}
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    {c.flag} {c.number}
                  </a>
                ))}
              </div>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                {submittedData && (
                  <a
                    href={buildWaitlistMailtoUrl(submittedData)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/20 transition-colors"
                  >
                    <Mail size={15} /> Send Direct Note to {WAITLIST_RECIPIENT_EMAIL}
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-semibold hover:bg-secondary transition-colors"
                >
                  Add Another Colleague
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="interest-email" className="mb-2 block text-sm font-medium">
                  Work email <span className="text-destructive">*</span>
                </label>
                <input
                  id="interest-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={255}
                  placeholder="you@company.com"
                  value={values.email}
                  onChange={(e) => setField("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "interest-email-error" : undefined}
                  className={fieldClass}
                />
                {errors.email && (
                  <p id="interest-email-error" className="mt-2 text-xs text-destructive">{errors.email}</p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="interest-name" className="mb-2 block text-sm font-medium">Name</label>
                  <input
                    id="interest-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    placeholder="Priya Raman"
                    value={values.name}
                    onChange={(e) => setField("name", e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    className={fieldClass}
                  />
                  {errors.name && <p className="mt-2 text-xs text-destructive">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="interest-role" className="mb-2 block text-sm font-medium">What you do</label>
                  <select
                    id="interest-role"
                    name="role"
                    value={values.role}
                    onChange={(e) => setField("role", e.target.value)}
                    className={fieldClass}
                  >
                    <option value="">Select one…</option>
                    {roleOptions.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="interest-usecase" className="mb-2 block text-sm font-medium">
                  What do you want to build?
                </label>
                <textarea
                  id="interest-usecase"
                  name="useCase"
                  rows={4}
                  maxLength={500}
                  placeholder="Autonomous drone flight with ROS2 sensor telemetry, periodic CFD rotor optimization, and episodic memory persistence."
                  value={values.useCase}
                  onChange={(e) => setField("useCase", e.target.value)}
                  aria-invalid={Boolean(errors.useCase)}
                  className={`${fieldClass} resize-none`}
                />
                <div className="mt-2 flex items-center justify-between">
                  {errors.useCase ? (
                    <p className="text-xs text-destructive">{errors.useCase}</p>
                  ) : (
                    <span />
                  )}
                  <span className="font-mono text-xs text-muted-foreground">{values.useCase.length}/500</span>
                </div>
              </div>

              {status === "error" && (
                <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  {failure}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {status === "sending" ? "Joining waitlist & notifying babu@skhy.systems…" : "Join the Waitlist (Dev 7, 2026)"}
              </button>
              <p className="text-xs text-muted-foreground text-center">
                Submissions automatically notify {WAITLIST_RECIPIENT_EMAIL} and reserve your early-access spot.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
