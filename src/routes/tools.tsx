import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Check, Copy, ExternalLink, Search, Terminal, Wrench } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SKILL_TOOLS, SKILLS_REPO_URL, type SkillToolCategory } from "@/data/tools-data";

export const Route = createFileRoute("/tools")({
  head: () => ({
    meta: [
      { title: "Tools & Agentic Skills — AI Middleware" },
      {
        name: "description",
        content:
          "Browse and install all 30 SKHY-authored agentic skills — AI Middleware CLI ops, the 10-skill arch-graph-suite, web/security/eval, docs, and scientific/domain packs — via `aimiddleware skills install`.",
      },
      { property: "og:title", content: "Tools & Agentic Skills — AI Middleware" },
      {
        property: "og:description",
        content:
          "Browse and install 30 agentic skills (CLI & Ops, Web & Growth, Security, AI & Eval, Docs, Scientific) from skhy-ai/ai-middleware-skills.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aimiddleware.io/tools" },
    ],
    links: [{ rel: "canonical", href: "https://aimiddleware.io/tools" }],
  }),
  component: ToolsPage,
});

const CATEGORIES: Array<"All" | SkillToolCategory> = [
  "All",
  "CLI & Ops",
  "Web & Growth",
  "Security & Ops",
  "AI & Eval",
  "Docs & Pitch",
  "Media & Demo",
  "Scientific & Domain",
];

function ToolsPage() {
  const [category, setCategory] = useState<"All" | SkillToolCategory>("All");
  const [query, setQuery] = useState("");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SKILL_TOOLS.filter((tool) => {
      if (category !== "All" && tool.category !== category) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.slug.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const handleCopy = async (slug: string, command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedSlug(slug);
      window.setTimeout(() => {
        setCopiedSlug((prev) => (prev === slug ? null : prev));
      }, 1800);
    } catch {
      setCopiedSlug(null);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-6xl px-6 py-14 space-y-10">
        <section className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-none border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
            <Wrench className="h-3.5 w-3.5" />
            <span>skhy-ai/ai-middleware-skills · {SKILL_TOOLS.length} skills</span>
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2 max-w-2xl">
              <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Tools &amp; Agentic Skills
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground">
                All {SKILL_TOOLS.length} separately published skills built by SKHY — AI Middleware
                CLI operator skills, the 10-skill{" "}
                <code className="rounded-none bg-muted px-1.5 py-0.5 text-xs font-mono text-foreground">
                  arch-graph-suite
                </code>{" "}
                (graph-first planning, code review &amp; E2E bridge),{" "}
                <code className="rounded-none bg-muted px-1.5 py-0.5 text-xs font-mono text-foreground">
                  demo-video-creator
                </code>
                , web/security/eval packs, and scientific/domain skills. Install any tool straight
                from the repo using{" "}
                <code className="rounded-none bg-muted px-1.5 py-0.5 text-xs font-mono text-foreground">
                  aimiddleware skills install &lt;skill-name&gt;
                </code>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SKILLS_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-noneg border border-border px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
              >
                <span>View Skills Repo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="/#installers"
                className="inline-flex items-center gap-2 rounded-noneg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Install AI Middleware CLI</span>
              </a>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-y border-border/70 py-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`rounded-noneg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills, tags, CLI..."
              aria-label="Search skills"
              className="w-full rounded-noneg border border-border bg-card pl-9 pr-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
        </section>

        {filteredTools.length === 0 ? (
          <div className="rounded-none border border-border bg-card p-10 text-center text-sm text-muted-foreground">
            No skills match your current filter. Try clearing the search or switching categories.
          </div>
        ) : (
          <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool) => {
              const isCopied = copiedSlug === tool.slug;
              return (
                <article
                  key={tool.slug}
                  className="flex flex-col justify-between rounded-none border border-border bg-card p-6 shadow-sm transition-colors hover:border-primary/50"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-none bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
                        {tool.category}
                      </span>
                      <a
                        href={tool.skillPathUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                        aria-label={`View ${tool.name} on GitHub`}
                      >
                        <span>SKILL.md</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>

                    <div>
                      <h2 className="font-display text-lg font-bold text-foreground">
                        {tool.name}
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        {tool.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {tool.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-none border border-border/80 bg-muted/50 px-2 py-0.5 text-[11px] font-mono text-muted-foreground"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border/60 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Terminal className="h-3 w-3 text-primary" />
                        Install via AI Middleware CLI
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 rounded-noneg border border-border bg-background px-3 py-2">
                      <code className="truncate text-[11px] font-mono text-foreground">
                        {tool.installCommand}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopy(tool.slug, tool.installCommand)}
                        aria-label={`Copy install command for ${tool.name}`}
                        className="shrink-0 inline-flex items-center gap-1 rounded-none border border-border px-2 py-1 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-500" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
