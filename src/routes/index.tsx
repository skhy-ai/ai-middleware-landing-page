import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, ShieldCheck, Cpu, BookOpen } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HotSwapShowcaseSection } from "@/components/HotSwapShowcaseSection";
import { NeedSection } from "@/components/NeedSection";
import { RoiCalculator } from "@/components/RoiCalculator";
import { FeaturesSection } from "@/components/FeaturesSection";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { InstallersSection } from "@/components/InstallersSection";
import { DesktopTeaserSlider } from "@/components/DesktopTeaserSlider";
import { WaitlistSection } from "@/components/WaitlistSection";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Middleware — Sovereign Control Plane, AI Gateway & Multi-Agent Pipelines" },
      {
        name: "description",
        content:
          "Control your data and inference across 6 regulated industries including healthcare. Powered by AI Gateway (formerly Vidur), FreeToken MoE, DataC, DataS, and Knowledge Graph.",
      },
      { property: "og:title", content: "AI Middleware — Sovereign Data & Inference Control" },
      {
        property: "og:description",
        content:
          "Route models through AI Gateway, run reusable recipes and NetworkX task pipelines, calculate 2026 ROI, and download tiered OS installers.",
      },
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
          operatingSystem: "Windows, Linux, macOS",
          releaseDate: "2026-12-07",
          description:
            "Modular, hardware-aware AI middleware framework featuring AI Gateway (formerly Vidur), FreeToken MoE, DataC data hygiene, DataS streaming, Knowledge Graph, and aimiddleware orchestrator.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          author: {
            "@type": "Organization",
            name: "AI Middleware / SKHY Systems",
            email: "babu@skhy.systems",
            url: "https://aimiddleware.io",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden hero-glow">
          <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <div className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent/80 px-3.5 py-1 font-mono text-xs font-medium text-accent-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                <span>SOVEREIGN DATA &amp; INFERENCE · v0.2.0</span>
              </div>

              <h1 className="font-display text-5xl font-bold tracking-tight sm:text-7xl">
                Control Your Data &amp; AI Inference Across{" "}
                <span className="text-primary">6 Industries</span>.
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                Sovereign, modular middleware powered by{" "}
                <strong className="font-semibold text-foreground">AI Gateway</strong> (formerly
                Vidur), <strong className="font-semibold text-foreground">FreeToken MoE</strong>,{" "}
                <strong className="font-semibold text-foreground">DataC</strong> (Data Collection),{" "}
                <strong className="font-semibold text-foreground">DataS</strong> (Data Streaming),
                and <strong className="font-semibold text-foreground">Knowledge Graph</strong>—built
                for healthcare, fintech, cyber, edge autonomy, aerospace, and knowledge synthesis.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#installers"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Tiered Installers</span>
                </a>
                <Link
                  to="/tutorials"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  <BookOpen className="h-4 w-4 text-primary" />
                  <span>Read Tutorials</span>
                </Link>
                <a
                  href="#roi"
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-primary hover:underline"
                >
                  <span>Calculate 2026 ROI</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="pt-4 flex flex-wrap gap-6 text-xs font-mono text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5 text-primary" />
                  Tier 0A–Tier 6 Hardware Bundles
                </span>
                <span>11 Auto-Discovered Recipes</span>
                <span>NetworkX Pipeline DAGs</span>
                <span>Post-Quantum Vault</span>
              </div>
            </div>
          </div>
        </section>

        <HotSwapShowcaseSection />
        <InstallersSection />
        <NeedSection />
        <RoiCalculator />
        <FeaturesSection />
        <ArchitectureSection />
        <DesktopTeaserSlider />
        <WaitlistSection />
      </main>

      <Footer />
    </div>
  );
}
