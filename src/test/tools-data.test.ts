import { describe, expect, it } from "vitest";

import { SKILLS_REPO_URL, SKILL_TOOLS } from "@/data/tools-data";

// Guards the /tools catalog against drift from ai-middleware-skills/skills.json.
// Regenerate src/data/tools-data.ts with: node scripts/gen-tools-data.cjs
describe("Skills tools catalog", () => {
  it("lists all 34 installable skills with unique slugs and groups", () => {
    expect(SKILL_TOOLS).toHaveLength(34);
    const slugs = SKILL_TOOLS.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const groups = new Set(SKILL_TOOLS.map((t) => t.group));
    expect([...groups].sort()).toEqual(
      [
        "AI Middleware CLI",
        "Release & Packaging",
        "Standalone",
        "arch-graph-suite",
        "scientific-suite",
      ].sort(),
    );
  });

  it("gives every skill a copy-ready CLI install command", () => {
    for (const tool of SKILL_TOOLS) {
      expect(tool.installCommand).toBe(`aimiddleware skills install ${tool.slug}`);
    }
  });

  it("links every skill to its real path in the skills repo", () => {
    for (const tool of SKILL_TOOLS) {
      expect(tool.skillPathUrl.startsWith(`${SKILLS_REPO_URL}/tree/main/`)).toBe(true);
      expect(tool.skillPathUrl).toContain(tool.slug);
    }
    // Bundled-plugin skills live under plugins/, not skills/.
    const demo = SKILL_TOOLS.find((t) => t.slug === "demo-video-creator");
    expect(demo?.skillPathUrl).toContain("/plugins/arch-graph-suite/skills/demo-video-creator");
    const archInit = SKILL_TOOLS.find((t) => t.slug === "arch-graph-init");
    expect(archInit?.skillPathUrl).toContain("/plugins/arch-graph-suite/skills/arch-graph-init");
  });

  it("covers every skills.json category so no filter tab is empty", () => {
    const categories = new Set(SKILL_TOOLS.map((t) => t.category));
    expect([...categories].sort()).toEqual(
      [
        "AI & Eval",
        "CLI & Ops",
        "Docs & Pitch",
        "Media & Demo",
        "Scientific & Domain",
        "Security & Ops",
        "Web & Growth",
      ].sort(),
    );
  });
});
