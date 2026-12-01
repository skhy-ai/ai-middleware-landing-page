import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ShieldAlert,
  ArrowLeft,
  ArrowRight,
  Radio,
  Cpu,
  Terminal,
  Copy,
  Check,
  ExternalLink,
  RefreshCw,
  Lock,
  Activity,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SKHY_TAM_CASE_STUDY } from "@/data/middleware-data";

export const Route = createFileRoute("/case-studies/skhy-tam")({
  head: () => ({
    meta: [
      { title: "Case Study: SKHY Threat Awareness Manager — AI Middleware" },
      {
        name: "description",
        content:
          "How SKHY Threat Awareness Manager uses AI Middleware and Vidur Task APIs to hot-swap acoustic, RF, and video threat classification models between air-gapped field nodes and sovereign cloud clusters.",
      },
      { property: "og:title", content: "Case Study: SKHY Threat Awareness Manager — AI Middleware" },
      {
        property: "og:description",
        content:
          "Multi-domain acoustic (SKHY-A7, SKHY-A16), RF (SKHY-MOBISENSE), and EO threat C2 powered by Vidur Task API hot-swapping.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://aimiddleware.io/case-studies/skhy-tam" },
      { property: "og:image", content: "https://aimiddleware.io/images/skhy-tam/skhy-mobisense-mast.png" },
    ],
    links: [{ rel: "canonical", href: "https://aimiddleware.io/case-studies/skhy-tam" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: "How SKHY Threat Awareness Manager Uses AI Middleware for Task API Hot-Swapping",
          description:
            "Case study detailing how SKHY Threat Awareness Manager routes acoustic, RF interference, and optical trajectory inference via AI Middleware without code rewrites.",
          url: "https://aimiddleware.io/case-studies/skhy-tam",
          image: "https://aimiddleware.io/images/skhy-tam/skhy-mobisense-mast.png",
          publisher: {
            "@type": "Organization",
            name: "SKAND TECHNOLOGIES SDN BHD",
            url: "https://aimiddleware.io",
          },
        }),
      },
    ],
  }),
  component: SkhyTamCaseStudyPage,
});

function SkhyTamCaseStudyPage() {
  const [selectedProfileId, setSelectedProfileId] = useState<string>(
    SKHY_TAM_CASE_STUDY.deploymentProfiles[0]?.id ?? "",
  );
  const [copied, setCopied] = useState(false);

  const activeProfile =
    SKHY_TAM_CASE_STUDY.deploymentProfiles.find((p) => p.id === selectedProfileId) ??
    SKHY_TAM_CASE_STUDY.deploymentProfiles[0];

  if (!activeProfile) {
    return null;
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeProfile.cliCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be blocked in non-HTTPS contexts
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-6xl px-6 py-14 space-y-16">
        {/* Top Breadcrumb + Hero */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to AI Middleware Overview</span>
            </Link>
            <a
              href={SKHY_TAM_CASE_STUDY.sourcePortalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-xs font-semibold text-foreground hover:bg-muted"
            >
              <span>Launch skhytam.netlify.app</span>
              <ExternalLink className="h-3.5 w-3.5 text-primary" />
            </a>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                <ShieldAlert className="h-4 w-4" />
                <span>PRODUCTION CASE STUDY · DEFENSE &amp; PERIMETER C2</span>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={SKHY_TAM_CASE_STUDY.logoUrl}
                  alt="SKHY Systems Threat Awareness Manager Logo"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="h-12 w-12 rounded-lg border border-border object-cover shadow-sm shrink-0"
                />
                <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                  {SKHY_TAM_CASE_STUDY.title}
                </h1>
              </div>

              <p className="text-base font-medium text-primary">
                {SKHY_TAM_CASE_STUDY.subtitle}
              </p>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {SKHY_TAM_CASE_STUDY.summary}
              </p>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-lg border border-border bg-card p-3">
                  <span className="font-mono text-[10px] uppercase text-muted-foreground block">
                    Detection Domains
                  </span>
                  <span className="font-display text-lg font-bold text-foreground">
                    Acoustic + RF + EO
                  </span>
                </div>
                <div className="rounded-lg border border-border bg-card p-3">
                  <span className="font-mono text-[10px] uppercase text-muted-foreground block">
                    Hot-Swap Downtime
                  </span>
                  <span className="font-display text-lg font-bold text-emerald-600 dark:text-emerald-400">
                    0 ms (Atomic)
                  </span>
                </div>
                <div className="rounded-lg border border-border bg-card p-3">
                  <span className="font-mono text-[10px] uppercase text-muted-foreground block">
                    Field Isolation
                  </span>
                  <span className="font-display text-lg font-bold text-sky-600 dark:text-sky-400">
                    Air-Gapped Ready
                  </span>
                </div>
              </div>
            </div>

            {/* Embedded SKHY SIGNAL Introduction YouTube Video */}
            <div className="lg:col-span-6 space-y-2">
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-slate-950 shadow-lg">
                <iframe
                  className="h-full w-full"
                  src={SKHY_TAM_CASE_STUDY.youtubeEmbedUrl}
                  title="SKHY SIGNAL Threat Awareness Manager Introduction"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
                <span>Video Source: SKHY SIGNAL Tactical Introduction (skhytam.netlify.app)</span>
                <a
                  href={SKHY_TAM_CASE_STUDY.youtubeWatchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary hover:underline inline-flex items-center gap-1"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Host-Swap Inside Threat Awareness Manager */}
        <section className="rounded-2xl border border-primary/25 bg-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-primary">
                <RefreshCw className="h-3.5 w-3.5" />
                <span>How TAM Abstracts Sensor Inference via Vidur</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                One Frozen Tactical Map · Dynamic Edge-to-Cloud Model Routing
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Inside SKHY Threat Awareness Manager, the C2 UI configures a single{" "}
                <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">
                  vidurEndpoint
                </code>{" "}
                (<code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">http://localhost:8000</code>). Switch deployment profiles below to inspect how TAM shifts models without touching a line of Leaflet map or sensor fusion code.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {SKHY_TAM_CASE_STUDY.deploymentProfiles.map((prof) => {
              const active = prof.id === activeProfile.id;
              return (
                <button
                  key={prof.id}
                  type="button"
                  onClick={() => setSelectedProfileId(prof.id)}
                  className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {prof.label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Frozen Task Endpoints Table */}
            <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-slate-950 p-5 text-slate-100 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-mono text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5" /> Frozen TAM Task APIs (Unchanged)
                </span>
                <span className="font-mono text-[11px] text-slate-400">vidurEndpoint: :8000</span>
              </div>
              <div className="space-y-2 font-mono text-xs">
                {SKHY_TAM_CASE_STUDY.taskContracts.map((tc) => (
                  <div
                    key={tc.task}
                    className="rounded-lg bg-slate-900/90 border border-slate-800 px-3 py-2 flex flex-col gap-0.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-emerald-400 font-semibold">{tc.task}</span>
                      <span className="text-[10px] text-slate-400 truncate">{tc.endpoint}</span>
                    </div>
                    <span className="text-[11px] text-slate-400 font-sans">{tc.description}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Target Telemetry + CLI Swap */}
            <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-border bg-secondary/40 p-5 space-y-4">
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <span className="font-bold text-primary uppercase">Active Runtime Target</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                    <Activity className="h-3.5 w-3.5" /> {activeProfile.latency}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[11px]">HOST INFRASTRUCTURE:</span>
                  <span className="font-semibold text-foreground">{activeProfile.host}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[11px]">INFERENCE ENGINE:</span>
                  <span className="font-semibold text-sky-600 dark:text-sky-400">
                    {activeProfile.engine}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[11px]">SWAPPED MODEL(S):</span>
                  <span className="font-semibold text-foreground">{activeProfile.model}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[11px]">
                    NETWORK &amp; FIREWALL POLICY:
                  </span>
                  <span className="font-semibold text-foreground">
                    {activeProfile.networkPolicy}
                  </span>
                </div>
              </div>

              <div className="rounded-lg bg-slate-950 p-3 font-mono text-xs text-slate-100 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Terminal className="h-3 w-3 text-primary" /> Execute in Field Terminal
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 text-[10px] hover:text-white"
                  >
                    {copied ? (
                      <Check className="h-3 w-3 text-emerald-400" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <code className="block break-all text-slate-200">{activeProfile.cliCommand}</code>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Sensor Edge Hardware Photostream & Task Bindings */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-primary">
              <Radio className="h-3.5 w-3.5" />
              <span>Multi-Domain Sensor Hardware</span>
            </div>
            <h2 className="font-display text-3xl font-bold">
              Edge Acoustic &amp; Hybrid RF Sentinels Managed via AI Middleware
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {SKHY_TAM_CASE_STUDY.sensors.map((sensor) => (
              <article
                key={sensor.id}
                className="flex flex-col rounded-xl border border-border bg-card overflow-hidden shadow-sm"
              >
                <div className="aspect-[4/3] bg-slate-950 overflow-hidden flex items-center justify-center p-3">
                  <img
                    src={sensor.imageUrl}
                    alt={sensor.name}
                    onError={(e) => {
                      if (e.currentTarget.src !== sensor.fallbackUrl) {
                        e.currentTarget.src = sensor.fallbackUrl;
                      }
                    }}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex-1 p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent-foreground">
                      <Cpu className="h-3 w-3 text-primary" /> {sensor.category}
                    </span>
                    <h3 className="font-display text-lg font-bold text-foreground">{sensor.name}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{sensor.details}</p>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-border">
                    <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[11px]">
                      {sensor.rangeSpecs.map((spec) => (
                        <div key={spec.label} className="rounded bg-secondary/60 px-2 py-1">
                          <span className="block text-[9px] text-muted-foreground uppercase">
                            {spec.label}
                          </span>
                          <span className="font-bold text-foreground">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                    <div className="font-mono text-[10px] text-primary truncate">
                      Bound Task API: {sensor.routedTaskApi}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-xl border border-border bg-secondary/40 p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-display text-xl font-bold">
              Deploy the same Hot-Swap Control Plane in your stack
            </h3>
            <p className="text-xs text-muted-foreground">
              Download the standalone CLI Setup Wizard or explore the interactive tutorials.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/tutorials"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-xs font-semibold text-foreground hover:bg-muted"
            >
              <span>Interactive Tutorials</span>
            </Link>
            <a
              href="/#installers"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
            >
              <span>Get Tiered Installers</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
