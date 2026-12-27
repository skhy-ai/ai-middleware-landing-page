import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";

// Menu bar structure (single source for desktop + mobile):
//   Platform (dropdown) — homepage sections, in page order
//   Tutorials · Tools · Case Study (direct routes)
//   Get Installers (the one primary CTA; also the #installers anchor's entry point)
const PLATFORM_LINKS = [
  { label: "Hot-Swap Showcase", href: "/#hot-swap" },
  { label: "CLI Demo", href: "/#cli-demo" },
  { label: "ROI Calculator", href: "/#roi" },
  { label: "Features & Recipes", href: "/#features" },
  { label: "Architecture", href: "/#architecture" },
  { label: "Desktop Studio", href: "/#desktop-teaser" },
] as const;

const ROUTE_LINKS = [
  { label: "Tutorials", to: "/tutorials" },
  { label: "Tools", to: "/tools" },
  { label: "Pricing", to: "/pricing" },
  { label: "Case Study", to: "/case-studies/skhy-tam" },
  { label: "Live Stats", to: "/stats" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <Link
          to="/"
          className="font-display text-lg font-bold tracking-tight flex items-center gap-2 text-foreground hover:opacity-90"
        >
          <span className="text-primary" aria-hidden="true">
            ◆
          </span>
          <span>AI Middleware</span>
        </Link>

        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-muted-foreground">
          {/* Platform dropdown: homepage sections grouped under one menu */}
          <div className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={platformOpen}
              onClick={() => setPlatformOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
            >
              <span>Platform</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${platformOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {platformOpen && (
              <>
                <button
                  type="button"
                  aria-label="Close Platform menu"
                  className="fixed inset-0 z-10 cursor-default"
                  onClick={() => setPlatformOpen(false)}
                />
                <div
                  role="menu"
                  aria-label="Platform sections"
                  className="absolute right-0 z-20 mt-3 w-56 rounded-none border border-border bg-popover p-1.5 shadow-lg"
                >
                  {PLATFORM_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setPlatformOpen(false)}
                      className="block rounded-none px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </>
            )}
          </div>

          {ROUTE_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="transition-colors hover:text-foreground [&.active]:text-primary [&.active]:font-semibold"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="/#installers"
            className="rounded-none bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Get Installers
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden rounded-none border border-border p-2 text-foreground hover:bg-muted"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4 space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Platform
          </p>
          {PLATFORM_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-sm font-medium text-foreground hover:text-primary"
            >
              {item.label}
            </a>
          ))}
          <div className="border-t border-border/70 pt-3 space-y-3">
            {ROUTE_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block py-1.5 text-sm font-medium text-foreground hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="pt-2">
            <a
              href="/#installers"
              onClick={() => setMobileOpen(false)}
              className="block text-center rounded-none bg-primary px-3 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Get Installers
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
