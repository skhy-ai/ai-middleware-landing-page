import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Hot-Swap", href: "/#hot-swap" },
  { label: "CLI Demo", href: "/#cli-demo" },
  { label: "Installers", href: "/#installers" },
  { label: "Need", href: "/#need" },
  { label: "Features", href: "/#features" },
  { label: "Architecture", href: "/#architecture" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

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
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-foreground">
              {item.label}
            </a>
          ))}
          <Link
            to="/case-studies/skhy-tam"
            className="transition-colors hover:text-foreground [&.active]:text-primary [&.active]:font-semibold"
          >
            Case Study
          </Link>
          <Link
            to="/tutorials"
            className="transition-colors hover:text-foreground [&.active]:text-primary [&.active]:font-semibold"
          >
            Tutorials
          </Link>
          <Link
            to="/tools"
            className="transition-colors hover:text-foreground [&.active]:text-primary [&.active]:font-semibold"
          >
            Tools
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="/#roi"
            className="rounded-lg border border-border px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
          >
            ROI Calculator
          </a>
          <a
            href="/#installers"
            className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Get Installers
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden rounded-lg border border-border p-2 text-foreground hover:bg-muted"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4 space-y-3">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-sm font-medium text-foreground hover:text-primary"
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/case-studies/skhy-tam"
            onClick={() => setMobileOpen(false)}
            className="block py-1.5 text-sm font-medium text-foreground hover:text-primary"
          >
            Case Studies
          </Link>
          <Link
            to="/tutorials"
            onClick={() => setMobileOpen(false)}
            className="block py-1.5 text-sm font-medium text-foreground hover:text-primary"
          >
            Tutorials
          </Link>
          <Link
            to="/tools"
            onClick={() => setMobileOpen(false)}
            className="block py-1.5 text-sm font-medium text-foreground hover:text-primary"
          >
            Tools
          </Link>
          <div className="pt-2 flex gap-2">
            <a
              href="/#roi"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center rounded-lg border border-border px-3 py-2 text-xs font-semibold text-foreground"
            >
              ROI Calculator
            </a>
            <a
              href="/#installers"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground"
            >
              Get Installers
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
