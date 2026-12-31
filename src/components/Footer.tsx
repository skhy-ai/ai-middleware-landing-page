import { Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { WHATSAPP_CONTACTS } from "@/lib/interest";

// Footer contact address (distinct from the waitlist form recipient in lib/interest).
const FOOTER_CONTACT_EMAIL = "contact@aimiddleware.io";

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2 space-y-3">
            <div className="font-display text-lg font-bold flex items-center gap-2">
              <span className="text-primary" aria-hidden="true">
                ◆
              </span>
              <span>AI Middleware</span>
            </div>
            <p className="max-w-md text-sm text-muted-foreground leading-relaxed">
              Sovereign, modular multi-agent middleware powered by{" "}
              <strong className="font-medium text-foreground">AI Gateway</strong> (formerly Vidur),{" "}
              <strong className="font-medium text-foreground">FreeToken</strong>,{" "}
              <strong className="font-medium text-foreground">DataC</strong>,{" "}
              <strong className="font-medium text-foreground">DataS</strong>, and{" "}
              <strong className="font-medium text-foreground">Knowledge Graph</strong>.
            </p>
            <div className="pt-1 flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-primary shrink-0" />
              <a
                href={`mailto:${FOOTER_CONTACT_EMAIL}`}
                className="font-mono text-foreground hover:text-primary hover:underline"
              >
                {FOOTER_CONTACT_EMAIL}
              </a>
            </div>
            <div className="pt-3 text-xs text-muted-foreground space-y-0.5 leading-relaxed">
              <p className="font-semibold text-foreground">SKAND TECHNOLOGIES SDN BHD</p>
              <p>1-19-03, Menara Bangkok Bank, Laman Sentral Berjaya</p>
              <p>No. 105, Jalan Ampang</p>
              <p>50450 Kuala Lumpur, Malaysia</p>
              <p className="font-mono text-[11px] pt-0.5">Reg: 202601038169 (1700264-U)</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Platform
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/#need" className="hover:text-foreground transition-colors">
                  Need &amp; 6 Industries
                </a>
              </li>
              <li>
                <a href="/#roi" className="hover:text-foreground transition-colors">
                  2026 ROI Calculator
                </a>
              </li>
              <li>
                <a href="/#features" className="hover:text-foreground transition-colors">
                  Recipes &amp; Task Pipelines
                </a>
              </li>
              <li>
                <a href="/#architecture" className="hover:text-foreground transition-colors">
                  AI Gateway Architecture
                </a>
              </li>
              <li>
                <a href="/#installers" className="hover:text-foreground transition-colors">
                  OS &amp; Tier Installers
                </a>
              </li>
              <li>
                <Link to="/tutorials" className="hover:text-foreground transition-colors">
                  Tutorials &amp; Guides
                </Link>
              </li>
              <li>
                <Link to="/tools" className="hover:text-foreground transition-colors">
                  Tools &amp; 30 Agentic Skills
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-foreground transition-colors">
                  Pricing &amp; Licenses
                </Link>
              </li>
              <li>
                <Link to="/partner" className="hover:text-foreground transition-colors">
                  Partner Prospectus
                </Link>
              </li>
              <li>
                <Link to="/stats" className="hover:text-foreground transition-colors">
                  Live Stats &amp; Downloads
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/skhy-ai/ai-middleware-landing-page/issues/new"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  Open an Issue
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Direct Contact (WhatsApp)
            </h3>
            <ul className="space-y-2.5 text-sm">
              {WHATSAPP_CONTACTS.map((c) => (
                <li key={c.number}>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-none border border-emerald-500/25 bg-emerald-50/70 px-3 py-1.5 text-xs text-emerald-950 transition-colors hover:bg-emerald-100/80"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    <span>{c.flag}</span>
                    <span className="font-mono font-medium">{c.number}</span>
                    <span className="text-emerald-700">({c.region})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>
            © 2026 AI Middleware / SKAND TECHNOLOGIES SDN BHD (202601038169 / 1700264-U).
            Proprietary commercial licensing — see{" "}
            <Link to="/pricing" className="hover:text-foreground underline">
              Pricing
            </Link>
            .
          </p>
          <p className="font-mono">v0.2.0 · Released Dec 15, 2026</p>
        </div>
      </div>
    </footer>
  );
}
