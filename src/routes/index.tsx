import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, ShieldCheck, Cpu, BookOpen } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ProblemSolutionSection } from "@/components/ProblemSolutionSection";
import { HotSwapShowcaseSection } from "@/components/HotSwapShowcaseSection";
import { CliDemoSection } from "@/components/CliDemoSection";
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
      {
        title:
          "AI Middleware — Host Locally or in Your Private Cloud. Change Models Anytime. Zero Downtime.",
      },
      {
        name: "description",
        content:
          "Host your model locally or in your private cloud environment. Change models anytime without changing model endpoints in your applications — zero downtime, zero-trust architecture across 6 regulated industries. Powered by AI Gateway (formerly Vidur), FreeToken MoE, DataC, and DataS.",
      },
      {
        property: "og:title",
        content: "AI Middleware — Host Locally or in Your Private Cloud. Zero Downtime. Zero Trust.",
      },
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
            name: "SKAND TECHNOLOGIES SDN BHD (AI Middleware)",
            email: "contact@middleware.io",
            url: "https://aimiddleware.io",
            identifier: "202601038169 (1700264-U)",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How do you hot-swap AI models without changing application code in AI Middleware?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Applications invoke stable Task Contracts such as client.execute(task='code.review') or clinical.summarize rather than hardcoded vendor URLs. Operators can switch hosting targets and models (Local FreeToken MoE, Apple Silicon MLX, AWS Bedrock, or vLLM) atomically using `aimiddleware route swap` with zero downtime.",
              },
            },
            {
              "@type": "Question",
              name: "Can Vidur run 100% air-gapped after downloading Hugging Face or Ollama models?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. AI Middleware separates connectivity into `online`, `model-download-only` (blocks inbound non-loopback traffic while allowing Hugging Face and Ollama model downloads), and `air-gapped` (`HF_HUB_OFFLINE=1` plus Windows Defender, macOS pf, or Linux UFW firewall enforcement).",
              },
            },
            {
              "@type": "Question",
              name: "How many agentic skills are available for AI Middleware and how do I install one?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The skhy-ai/ai-middleware-skills repository publishes 30 installable agentic skills — AI Middleware CLI operator skills, the 10-skill arch-graph-suite (graph-first planning, code review, E2E scaffolding, demo video creator), web/security/eval packs, and scientific/domain skills. Install any skill with `aimiddleware skills install <skill-name>`; browse the full catalog with copy-ready commands at aimiddleware.io/tools.",
              },
            },
            {
              "@type": "Question",
              name: "What operating systems and hardware tiers do AI Middleware installers support?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "AI Middleware ships dedicated CLI installers for Windows (Core, Tier 0 CPU, Tier 1 Edge GPU, Tier 2/3 FreeToken MoE, Tier 5/6 Datacenter), macOS Apple Silicon (Core, Tier 0 CPU, Tier 4 MLX), and Linux (x86_64 binaries, .deb, and .tar.gz).",
              },
            },
          ],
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
              <div className="inline-flex items-center gap-2 rounded-none border border-primary/30 bg-accent/80 px-3.5 py-1 font-mono text-xs font-medium text-accent-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                <span>ZERO TRUST · SOVEREIGN INFERENCE · v0.2.0</span>
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
                Host your model locally or in your private cloud environment.{" "}
                <span className="text-primary">Change models anytime</span> without changing model
                endpoints in your applications. Zero downtime. Zero trust architecture.
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                Zero-trust architecture for sovereign AI — modular middleware powered by{" "}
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
                  className="inline-flex items-center gap-2 rounded-none bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Tiered Installers</span>
                </a>
                <Link
                  to="/tutorials"
                  className="inline-flex items-center gap-2 rounded-none border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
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
                <span>30 Agentic Skills</span>
                <span>NetworkX Pipeline DAGs</span>
                <span>Post-Quantum Vault</span>
              </div>
            </div>
          </div>
        </section>

        <ProblemSolutionSection />
        <HotSwapShowcaseSection />
        <CliDemoSection />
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
