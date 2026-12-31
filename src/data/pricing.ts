import { WAITLIST_RECIPIENT_EMAIL, type InterestFormValues } from "@/lib/interest";

/**
 * Single source of truth for public pricing.
 * Mirrors `pricing_tiers()` in ai-middleware-core
 * (packages/vidur/src/vidur/licensing.py) so the website and the issued
 * AIMK license tokens always quote the same numbers.
 *
 * There is deliberately NO community/free edition: the software is
 * proprietary commercial software, evaluated on a 30-day trial and then
 * kept running on a paid tier.
 */
export const TRIAL_DAYS = 30;
export const SPRINT_PRICE_USD = 4500;
export const COMMERCIAL_PRICE_USD = 18000;
export const AGENCY_SANDBOX_PRICE_USD = 3000;
export const AGENCY_PRICE_USD = 12000;
export const AGENCY_MAX_CLIENT_NODES = 3;
export const CERTIFY_PRICE_USD = 3500;
export const CERTIFY_GATEWAY_ADDON_USD = 2500;

/** Year-1 Commercial price after the 100% sprint credit is applied Day-1. */
export const COMMERCIAL_NET_AFTER_SPRINT_CREDIT_USD = COMMERCIAL_PRICE_USD - SPRINT_PRICE_USD;

/** Sales enquiries (mirrors the footer contact address). */
export const SALES_CONTACT_EMAIL = "contact@aimiddleware.io";

export type PricingTierStatus = "active" | "coming_q1_beta";

export interface PricingTier {
  id: "trial" | "sprint" | "commercial" | "agency" | "certify";
  name: string;
  tagline: string;
  priceLabel: string;
  priceNote?: string;
  amountUsd: number;
  status: PricingTierStatus;
  badge?: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
}

export function buildTierEnquiryMailto(tierName: string): string {
  const subject = encodeURIComponent(`AI Middleware — ${tierName} enquiry`);
  const body = encodeURIComponent(
    `Hi AI Middleware team,\n\nI would like to discuss: ${tierName}.\n\nOrganisation:\nNodes / hardware tier:\nTimeline:\n`,
  );
  return `mailto:${SALES_CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "trial",
    name: "30-Day Trial",
    tagline: "Evaluate the full control plane on your own hardware",
    priceLabel: "$0",
    priceNote: "no payment details required",
    amountUsd: 0,
    status: "active",
    description:
      "Full-featured evaluation of Vidur AI Gateway, DataC, DataS, and the Orchestrator on your own infrastructure — including air-gapped installs. The trial is time-boxed and stops at day 30 unless you convert to a paid tier.",
    features: [
      "All four planes: Gateway (:8000), DataS (:8001), DataC (:8002), Orchestrator (:8003)",
      "30-day anti-tamper trial timer from first install",
      "Air-gapped / model-download-only network modes",
      "Post-quantum credential vault and EULA acceptance at install",
      "Hard stop at day 30 — convert to keep running",
    ],
    ctaLabel: "Download Installers",
    ctaHref: "/#installers",
  },
  {
    id: "sprint",
    name: "30-Day Paid Sovereign Deployment Sprint",
    tagline: "We deploy your sovereign node with you — risk-free",
    priceLabel: "$4,500",
    priceNote: "direct · ≈ RM 20K / ₹3.8L reference pricing",
    amountUsd: SPRINT_PRICE_USD,
    status: "active",
    badge: "100% credited to Year-1",
    description:
      "A focused 30-day deployment sprint: install, air-gap hardening, model/host routing, and acceptance testing on your hardware, with our engineers alongside yours.",
    features: [
      "Everything in the Trial, plus hands-on deployment support",
      "100% of the $4,500 credited Day-1 toward Year-1 Commercial fees",
      "100% money-back technical SLA against the objective air-gap/latency acceptance criteria in the Paid Pilot SOW",
      "Signed sprint AIMK license token (30 days)",
      "Clean conversion path: sprint → Commercial at $13,500 net Year-1",
    ],
    ctaLabel: "Book a Sprint",
    ctaHref: buildTierEnquiryMailto("30-Day Paid Sovereign Deployment Sprint"),
    highlighted: true,
  },
  {
    id: "commercial",
    name: "Commercial Sovereign Node License",
    tagline: "The production license for a sovereign AI node",
    priceLabel: "$18,000/yr",
    priceNote: `$13,500 net Year-1 after the $${SPRINT_PRICE_USD.toLocaleString()} sprint credit`,
    amountUsd: COMMERCIAL_PRICE_USD,
    status: "active",
    badge: "Most deployed",
    description:
      "Annual per-node license for production sovereign deployments — air-gapped or connected — activated by a signed AIMK token and the EULA accepted at install.",
    features: [
      "Production use on licensed node(s) for the paid annual term",
      "$13,500 net in Year-1 when converting from a Sprint (100% credit)",
      "Air-gapped sovereign operation with OS firewall lockdown",
      "Signed, machine-bindable AIMK license token (365 days)",
      "Rolling chat context bounded by each model's context window",
    ],
    ctaLabel: "Talk to Sales",
    ctaHref: buildTierEnquiryMailto("Commercial Sovereign Node License"),
  },
  {
    id: "agency",
    name: "Agency Partner: Sandbox → Wholesale Bundle",
    tagline: "Deliver sovereign nodes for up to 3 clients",
    priceLabel: "$3,000 sandbox",
    priceNote: "→ $12,000/yr wholesale bundle · 15–20% rev-share",
    amountUsd: AGENCY_PRICE_USD,
    status: "active",
    description:
      "For agencies and system integrators: start with a paid sandbox, then move to the wholesale bundle covering up to three client nodes on revenue-share terms.",
    features: [
      "$3,000 partner sandbox to qualify and build delivery capability",
      "$12,000/yr wholesale bundle after sandbox conversion",
      "Up to 3 client nodes included",
      "15–20% revenue share on client billing",
      "Partner prospectus and tracks on the /partner page",
    ],
    ctaLabel: "Become a Partner",
    ctaHref: "/partner",
  },
];

export const CERTIFY_TIER: PricingTier = {
  id: "certify",
  name: "Aimiddleware Certify",
  tagline: "Certified hardware & gateway conformance — Q1 beta",
  priceLabel: "$3,500",
  priceNote: "standalone sprint · +$2,500 Gateway add-on",
  amountUsd: CERTIFY_PRICE_USD,
  status: "coming_q1_beta",
  badge: "Coming Q1 Beta",
  description:
    "A conformance sprint that certifies your hardware/gateway stack against the AI Middleware runtime: VRAM acceleration checks, air-gap verification, and latency baselines. Gateway add-on covers Vidur gateway certification.",
  features: [
    "$3,500 standalone certification sprint",
    "+$2,500 Aimiddleware Gateway add-on",
    "Q1 beta cohort — waitlist open now",
  ],
  ctaLabel: "Join the Certify Waitlist",
  ctaHref: "#certify-waitlist",
};

export interface PricingFaq {
  question: string;
  answer: string;
}

export const PRICING_FAQS: PricingFaq[] = [
  {
    question: "Is there a free Community Edition?",
    answer:
      "No. AI Middleware is proprietary commercial software with no community edition and no AGPL license. You evaluate on the 30-day Trial ($0), then keep the node running on a paid Sprint, Commercial, or Agency license.",
  },
  {
    question: "How does the sprint credit work?",
    answer:
      "100% of the $4,500 Paid Sovereign Deployment Sprint fee is credited Day-1 toward Year-1 Commercial fees. Converting within the sprint term means the $18,000/yr Commercial Sovereign Node License costs $13,500 net in Year-1.",
  },
  {
    question: "What does the 100% money-back technical SLA cover?",
    answer:
      "The sprint carries a money-back technical SLA tied to objective acceptance criteria in the Paid Pilot SOW — verified air-gap behaviour (no unauthorized egress) and agreed latency baselines on your hardware. If the criteria are not met after the cure process in the SOW, the sprint fee is refundable.",
  },
  {
    question: "What happens when the 30-day trial ends?",
    answer:
      "The trial timer (with clock-tamper protection) hard-stops execution at day 30. Your sessions, models, and data remain on disk; installing a paid AIMK token resumes operation immediately — and sprint fees already paid are credited as above.",
  },
  {
    question: "Can agencies resell or host this for clients?",
    answer:
      "Only under the Agency Partner terms: a $3,000 sandbox, then the $12,000/yr wholesale bundle covering up to 3 client nodes with 15–20% revenue share. Redistribution outside a licensed agency bundle is not permitted under the EULA.",
  },
  {
    question: "Are SKHY defense models included in these licenses?",
    answer:
      "No. Proprietary SKHY defense models are separate from AI Middleware core and are not licensed under the Trial, Sprint, Commercial, or Agency tiers. The core runtime is licensable as priced here; defense-model assets remain SKHY confidential/proprietary (see NOTICE in the core repository).",
  },
];

/** Builds a pre-filled mailto link for the Certify Q1-beta waitlist. */
export function buildCertifyWaitlistMailtoUrl(values: InterestFormValues): string {
  const subject = encodeURIComponent(`Aimiddleware Certify Q1 Beta Waitlist (${values.email})`);
  const body = encodeURIComponent(
    `Hi AI Middleware team,\n\nI joined the Aimiddleware Certify waitlist (Q1 beta).\n\nMy Details:\n- Email: ${values.email}\n- Name: ${values.name || "N/A"}\n- Role: ${values.role || "N/A"}\n- Hardware / gateway to certify: ${values.useCase || "N/A"}\n\nPlease include the $3,500 standalone sprint and +$2,500 Gateway add-on details.`,
  );
  return `mailto:${WAITLIST_RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
}

export const CERTIFY_WAITLIST_SUBJECT_PREFIX = "[Aimiddleware Certify Waitlist]";
