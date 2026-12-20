const fs = require("fs");
const path = require("path");

// Run from the ai-middleware-landing-page repo; the skills repo must sit beside it
// (../ai-middleware-skills), as in the AI Middleware workspace layout.
const landing = path.resolve(__dirname, "..");
const skillsJson = path.resolve(landing, "..", "ai-middleware-skills", "skills.json");
const src = JSON.parse(fs.readFileSync(skillsJson, "utf8"));
const cats = [...new Set(src.skills.map((s) => s.category))];
const esc = (s) => JSON.stringify(s);

const SCIENTIFIC_SUITE = new Set([
  "scientific-orbital-mechanics",
  "scientific-aerodynamics-cfd",
  "scientific-signal-and-telemetry",
  "scientific-drug-discovery",
  "scientific-deep-research",
  "spatial-sensor-fusion",
  "geospatial-3d-simulator",
  "parametric-3d-cad-workbench",
  "constraint-gated-decision-brief",
]);

const RELEASE_SUITE = new Set([
  "cross-platform-installer",
  "electron-desktop-ship",
  "repo-history-sanitizer",
  "multi-repo-release-distribution",
]);

function inferGroup(s) {
  if (String(s.path || "").startsWith("plugins/arch-graph-suite")) {
    return "arch-graph-suite";
  }
  if (SCIENTIFIC_SUITE.has(s.slug)) {
    return "scientific-suite";
  }
  if (RELEASE_SUITE.has(s.slug)) {
    return "Release & Packaging";
  }
  if (String(s.slug || "").startsWith("aimiddleware-")) {
    return "AI Middleware CLI";
  }
  return "Standalone";
}

const groups = [
  "arch-graph-suite",
  "scientific-suite",
  "Release & Packaging",
  "AI Middleware CLI",
  "Standalone",
];

let out = "";
out += "export type SkillToolCategory =\n";
out += cats.map((c) => "  | " + esc(c)).join("\n") + ";\n\n";
out += "export type SkillToolGroup =\n";
out += groups.map((g) => "  | " + esc(g)).join("\n") + ";\n\n";
out += `export interface SkillToolItem {
  slug: string;
  name: string;
  category: SkillToolCategory;
  group: SkillToolGroup;
  description: string;
  tags: string[];
  repoUrl: string;
  skillPathUrl: string;
  installCommand: string;
}

export const SKILLS_REPO_URL = "https://github.com/skhy-ai/ai-middleware-skills";

// Synced from ai-middleware-skills/skills.json (${src.skills.length} skills across arch-graph-suite, scientific-suite, Release & Packaging, AI Middleware CLI, and Standalone).
// Regenerate with: node scripts/gen-tools-data.cjs  (reads ../ai-middleware-skills/skills.json)
export const SKILL_TOOLS: SkillToolItem[] = [
`;
for (const s of src.skills) {
  const tags = Array.isArray(s.tags)
    ? s.tags.map((t) => String(t).trim()).filter(Boolean)
    : String(s.tags || "").trim().split(/\s+/).filter(Boolean);
  const group = inferGroup(s);
  out += `  {
    slug: ${esc(s.slug)},
    name: ${esc(s.name)},
    category: ${esc(s.category)},
    group: ${esc(group)},
    description:
      ${esc(s.description)},
    tags: [${tags.map(esc).join(", ")}],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: \`\${SKILLS_REPO_URL}/tree/main/${s.path}\`,
    installCommand: ${esc(s.installCommand)},
  },
`;
}
out += "];\n";

fs.writeFileSync(path.join(landing, "src/data/tools-data.ts"), out);
console.log("wrote", src.skills.length, "skills; categories:", cats.join(" | "));
