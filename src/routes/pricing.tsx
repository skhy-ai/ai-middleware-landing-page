import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Check, FileText, ShieldCheck } from "lucide-react";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { CertifyWaitlistForm } from "@/components/CertifyWaitlistForm";
import {
  CERTIFY_TIER,
  COMMERCIAL_NET_AFTER_SPRINT_CREDIT_USD,
  COMMERCIAL_PRICE_USD,
  PRICING_FAQS,
  PRICING_TIERS,
  SPRINT_PRICE_USD,
  TRIAL_DAYS,
  type PricingTier,
} from "@/data/pricing";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Trial, Sprint, Commercial & Agency Licenses — AI Middleware" },
      {
        name: "description",
        content:
          "AI Middleware pricing: start with a free 30-day trial, deploy with a $4,500 Paid Sovereign Deployment Sprint (100% credited to Year-1, money-back technical SLA), scale on the $18,000/yr Commercial Sovereign Node License, or partner at $12,000/yr wholesale. Aimiddleware Certify Q1 beta waitlist open.",
      },
      {
        property: "og:title",
        content: "Pricing — Trial, Sprint, Commercial & Agency Licenses — AI Middleware",
      },
      {
        property: "og:description",
        content:
          "No community edition: evaluate free for 30 days, then run on a paid sovereign license. Sprint fees credit 100% toward Year-1 Commercial ($13,500 net).",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aimiddleware.io/pricing" },
    ],
    links: [{ rel: "canonical", href: "https://aimiddleware.io/pricing" }],
  }),
  component: PricingPage,
});

function TierCard({ tier }: { tier: PricingTier }) {
  return (
    <article
      className={`flex flex-col rounded-none border bg-card p-6 ${
        tier.highlighted ? "border-primary shadow-lg" : "border-border"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-bold leading-snug">{tier.name}</h3>
        {tier.badge && (
          <span className="shrink-0 rounded-none bg-primary/10 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
            {tier.badge}
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{tier.tagline}</p>

      <p className="mt-5">
        <span className="font-display text-3xl font-bold tracking-tight">{tier.priceLabel}</span>
        {tier.priceNote && (
          <span className="mt-1 block text-xs text-muted-foreground">{tier.priceNote}</span>
        )}
      </p>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{tier.description}</p>

      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {tier.features.map((feature) => (
          <li key={feature} className="flex gap-2.5">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href={tier.ctaHref}
        className={`mt-6 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90 ${
          tier.highlighted
            ? "bg-primary text-primary-foreground"
            : "border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20"
        }`}
      >
        {tier.ctaLabel}
      </a>
    </article>
  );
}

function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <header className="space-y-4 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Pricing
          </p>
          <h1 className="mx-auto max-w-3xl font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Start free for {TRIAL_DAYS} days. Stay sovereign on a paid license.
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground">
            AI Middleware is proprietary commercial software — there is no community edition and no
            AGPL license. Evaluate the full control plane on the {TRIAL_DAYS}-day trial, then keep
            your node running on a Sprint, Commercial, or Agency license activated by a signed AIMK
            token.
          </p>
        </header>

        {/* Active tiers */}
        <section aria-label="Pricing tiers" className="mt-12 grid gap-6 md:grid-cols-2">
          {PRICING_TIERS.map((tier) => (
            <TierCard key={tier.id} tier={tier} />
          ))}
        </section>

        {/* Sprint credit math */}
        <section
          aria-label="Sprint credit example"
          className="mt-10 rounded-none border border-primary/40 bg-primary/5 px-6 py-6"
        >
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-base">
            <BadgeCheck className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <span>
              <strong>How the credit works:</strong> Sprint ${SPRINT_PRICE_USD.toLocaleString()} →
              Year-1 Commercial ${COMMERCIAL_PRICE_USD.toLocaleString()} − $
              {SPRINT_PRICE_USD.toLocaleString()} credit ={" "}
              <strong>
                ${COMMERCIAL_NET_AFTER_SPRINT_CREDIT_USD.toLocaleString()} net in Year-1
              </strong>
              . The sprint also carries a 100% money-back technical SLA against the air-gap/latency
              criteria in the Paid Pilot SOW.
            </span>
          </p>
          <p className="mt-4">
            <a
              href="/docs/paid-pilot-sow.md"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Read the 2-page Paid Pilot SOW (scope, acceptance criteria, refund SLA)
            </a>
          </p>
        </section>

        {/* Aimiddleware Certify — coming Q1 beta */}
        <section
          id="certify-waitlist"
          aria-label="Aimiddleware Certify waitlist"
          className="mt-12 scroll-mt-20 rounded-none border border-border bg-card"
        >
          <div className="grid gap-10 p-8 md:grid-cols-[1fr_1.05fr] md:items-start">
            <div className="space-y-4">
              <span className="inline-flex rounded-none bg-primary/10 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                Coming Q1 Beta
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight">
                {CERTIFY_TIER.name}
              </h2>
              <p className="text-base text-muted-foreground">
                {CERTIFY_TIER.tagline} —{" "}
                <strong className="text-foreground">{CERTIFY_TIER.priceLabel}</strong> standalone
                sprint, +$2,500 Gateway add-on.
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {CERTIFY_TIER.description}
              </p>
              <ul className="space-y-2.5 text-sm">
                {CERTIFY_TIER.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-none border border-border bg-background p-6">
              <h3 className="mb-5 font-display text-xl font-bold">
                Join the Certify Q1-beta waitlist
              </h3>
              <CertifyWaitlistForm />
            </div>
          </div>
        </section>

        {/* How licensing works */}
        <section aria-label="How licensing works" className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-none border border-border bg-card p-6">
            <h3 className="font-display text-base font-bold">30-day trial timer</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              The trial starts at first install and is protected against clock rollback. At day{" "}
              {TRIAL_DAYS} execution stops until a paid token is installed — your data stays put.
            </p>
          </div>
          <div className="rounded-none border border-border bg-card p-6">
            <h3 className="font-display text-base font-bold">Signed AIMK token + EULA</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Paid tiers activate with a cryptographically signed license token. Installers present
              the EULA before installing; acceptance is recorded on the machine.
            </p>
          </div>
          <div className="rounded-none border border-border bg-card p-6">
            <h3 className="font-display text-base font-bold">Sovereign by design</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Run fully air-gapped after model download, with loopback binding and OS firewall
              lockdown. Rolling chat context stays within each model&apos;s context window.
            </p>
          </div>
        </section>

        {/* Licensing reconciliation */}
        <section
          aria-label="Licensing clarification"
          className="mt-10 flex items-start gap-3 rounded-none border border-border bg-secondary/40 px-5 py-4 text-sm leading-relaxed text-muted-foreground"
        >
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p>
            <strong className="text-foreground">Licensing clarification:</strong> AI Middleware core
            is proprietary commercial software sold on the tiers above. Proprietary SKHY defense
            models are separate assets — they are <em>not</em> licensed under the Trial, Sprint,
            Commercial, or Agency tiers, and remain SKHY confidential/proprietary. This resolves any
            contradiction with mutual-NDA discussions: the runtime is buyable here; defense models
            are not part of the offering.
          </p>
        </section>

        {/* FAQ */}
        <section aria-label="Pricing FAQ" className="mt-12">
          <h2 className="font-display text-3xl font-bold tracking-tight">
            Frequently asked questions
          </h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {PRICING_FAQS.map((faq) => (
              <div key={faq.question} className="py-5">
                <h3 className="font-semibold">{faq.question}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
