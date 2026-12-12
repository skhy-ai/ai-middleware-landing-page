const fs = require("fs");
const path = require("path");

// Run from the ai-middleware-landing-page repo; the skills repo must sit beside it
// (../ai-middleware-skills), as in the AI Middleware workspace layout.
const landing = path.resolve(__dirname, "..");
const skillsJson = path.resolve(landing, "..", "ai-middleware-skills", "skills.json");
const src = JSON.parse(fs.readFileSync(skillsJson, "utf8"));
const cats = [...new Set(src.skills.map((s) => s.category))];
const esc = (s) => JSON.stringify(s);

let out = "";
out += "export type SkillToolCategory =\n";
out += cats.map((c) => "  | " + esc(c)).join("\n") + ";\n\n";
out += `export interface SkillToolItem {
  slug: string;
  name: string;
  category: SkillToolCategory;
  description: string;
  tags: string[];
  repoUrl: string;
  skillPathUrl: string;
  installCommand: string;
}

export const SKILLS_REPO_URL = "https://github.com/skhy-ai/ai-middleware-skills";

// Synced from ai-middleware-skills/skills.json (${src.skills.length} skills, incl. the 10-skill arch-graph-suite plugin bundle).
// Regenerate with: node scripts/gen-tools-data.cjs  (reads ../ai-middleware-skills/skills.json)
export const SKILL_TOOLS: SkillToolItem[] = [
`;
for (const s of src.skills) {
  const tags = String(s.tags || "").trim().split(/\s+/).filter(Boolean);
  out += `  {
    slug: ${esc(s.slug)},
    name: ${esc(s.name)},
    category: ${esc(s.category)},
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
