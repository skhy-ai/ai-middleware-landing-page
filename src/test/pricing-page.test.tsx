import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

// Navbar and Footer link through the router; plain anchors are enough here.
vi.mock("@tanstack/react-router", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@tanstack/react-router")>();

  return {
    ...actual,
    Link: ({
      to,
      children,
      className,
      onClick,
    }: {
      to: string;
      children: React.ReactNode;
      className?: string;
      onClick?: () => void;
    }) => (
      <a href={to} className={className} onClick={onClick}>
        {children}
      </a>
    ),
  };
});

import { Route } from "@/routes/pricing";
import { CertifyWaitlistForm } from "@/components/CertifyWaitlistForm";
import {
  AGENCY_MAX_CLIENT_NODES,
  CERTIFY_GATEWAY_ADDON_USD,
  CERTIFY_TIER,
  COMMERCIAL_NET_AFTER_SPRINT_CREDIT_USD,
  COMMERCIAL_PRICE_USD,
  PRICING_TIERS,
  SPRINT_PRICE_USD,
  TRIAL_DAYS,
  buildCertifyWaitlistMailtoUrl,
  buildTierEnquiryMailto,
} from "@/data/pricing";

const PricingPage = (Route.options as { component: React.ComponentType }).component;

describe("pricing data", () => {
  it("lists trial + paid tiers with the contracted amounts and no community edition", () => {
    expect(PRICING_TIERS.map((t) => t.id)).toEqual(["trial", "sprint", "commercial", "agency"]);
    const byId = Object.fromEntries(PRICING_TIERS.map((t) => [t.id, t]));

    expect(byId.trial.amountUsd).toBe(0);
    expect(TRIAL_DAYS).toBe(30);
    expect(byId.sprint.amountUsd).toBe(SPRINT_PRICE_USD);
    expect(byId.sprint.priceNote).toContain("RM 20K");
    expect(byId.commercial.amountUsd).toBe(COMMERCIAL_PRICE_USD);
    expect(byId.agency.amountUsd).toBe(12000);
    expect(AGENCY_MAX_CLIENT_NODES).toBe(3);
    expect(COMMERCIAL_NET_AFTER_SPRINT_CREDIT_USD).toBe(13500);
    expect(PRICING_TIERS.some((t) => t.name.toLowerCase().includes("community"))).toBe(false);
  });

  it("keeps Certify as a coming Q1 beta with waitlist pricing", () => {
    expect(CERTIFY_TIER.status).toBe("coming_q1_beta");
    expect(CERTIFY_TIER.amountUsd).toBe(3500);
    expect(CERTIFY_GATEWAY_ADDON_USD).toBe(2500);
    expect(CERTIFY_TIER.ctaHref).toBe("#certify-waitlist");
  });

  it("builds certify waitlist and tier enquiry mailtos", () => {
    const certifyUrl = buildCertifyWaitlistMailtoUrl({ email: "ada@example.com" });
    expect(certifyUrl).toContain("mailto:");
    expect(certifyUrl).toContain(encodeURIComponent("Aimiddleware Certify Q1 Beta Waitlist"));

    const enquiry = buildTierEnquiryMailto("Commercial Sovereign Node License");
    expect(enquiry).toContain("mailto:contact@aimiddleware.io");
    expect(enquiry).toContain(encodeURIComponent("Commercial Sovereign Node License"));
  });
});

describe("Pricing page", () => {
  it("renders every tier, the credit math, certify beta, and FAQ", () => {
    render(<PricingPage />);

    expect(screen.getByText("30-Day Trial")).toBeInTheDocument();
    expect(screen.getByText("30-Day Paid Sovereign Deployment Sprint")).toBeInTheDocument();
    expect(screen.getByText("Commercial Sovereign Node License")).toBeInTheDocument();
    expect(screen.getByText("Agency Partner: Sandbox → Wholesale Bundle")).toBeInTheDocument();
    expect(screen.getAllByText("$4,500").length).toBeGreaterThan(0);
    expect(screen.getAllByText("$18,000/yr").length).toBeGreaterThan(0);
    expect(screen.getAllByText(/\$13,500 net in Year-1/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Coming Q1 Beta/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Join the Certify Q1-beta waitlist/)).toBeInTheDocument();
    expect(screen.getByText(/Is there a free Community Edition\?/)).toBeInTheDocument();
    expect(screen.getAllByText(/SKHY defense models are separate/).length).toBeGreaterThan(0);
    // SOW is linked from the credit banner.
    expect(screen.getByRole("link", { name: /Paid Pilot SOW/ })).toHaveAttribute(
      "href",
      "/docs/paid-pilot-sow.md",
    );
  });
});

describe("Certify waitlist form", () => {
  it("validates the email field before submitting", () => {
    render(<CertifyWaitlistForm />);

    fireEvent.click(screen.getByRole("button", { name: /Join the Certify Waitlist/i }));

    expect(screen.getByText(/Enter your email address|valid email address/)).toBeInTheDocument();
  });
});
