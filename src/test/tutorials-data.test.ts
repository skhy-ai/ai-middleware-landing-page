import { describe, expect, it } from "vitest";

import { TUTORIAL_MODULES } from "@/data/middleware-data";

// Guards tutorial content against drifting from the real CLI:
// the interactive wizard is a 5-hub menu (not the old 13-option list),
// chat slash commands match aimiddleware's /help output, and Module 08
// keeps the subcommand reference + troubleshooting coverage.
describe("Tutorial modules", () => {
  it("contains 8 sequentially numbered modules with unique ids", () => {
    expect(TUTORIAL_MODULES).toHaveLength(8);
    expect(TUTORIAL_MODULES.map((m) => m.number)).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
    ]);
    const ids = TUTORIAL_MODULES.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives every module at least 3 steps with heading and detail", () => {
    for (const mod of TUTORIAL_MODULES) {
      expect(mod.steps.length).toBeGreaterThanOrEqual(3);
      for (const step of mod.steps) {
        expect(step.heading.trim().length).toBeGreaterThan(0);
        expect(step.detail.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("documents the current 5-hub wizard menu, not the stale 13-option menu", () => {
    const cmdCenter = TUTORIAL_MODULES[0]?.steps[0]?.expectedOutput ?? "";
    expect(cmdCenter).toContain("[5] Advanced Setup & Infrastructure");
    expect(cmdCenter).toContain("[1] Quickstart Model -> Chat & Recipes");
    expect(cmdCenter).not.toContain("[12]");
    expect(cmdCenter).not.toContain("Select option [0-12]");
  });

  it("includes the full chat slash-command cheat sheet in Module 05", () => {
    const mod05 = TUTORIAL_MODULES.find((m) => m.number === "05");
    const outputs = (mod05?.steps ?? []).map((s) => s.expectedOutput ?? "").join("\n");
    expect(outputs).toContain("/skill add <slug>");
    expect(outputs).toContain("/mcp call <srv> <tool> [json]");
    expect(outputs).toContain("/traces");
    expect(outputs).toContain("/load <id_or_index>");
  });

  it("covers CLI reference and troubleshooting in Module 08", () => {
    const mod08 = TUTORIAL_MODULES.find((m) => m.number === "08");
    expect(mod08).toBeDefined();
    const commands = (mod08?.steps ?? []).map((s) => s.command ?? "").join("\n");
    expect(commands).toContain("--help");
    expect(commands).toContain("tier-detect");
    const outputs = (mod08?.steps ?? []).map((s) => s.expectedOutput ?? "").join("\n");
    expect(outputs).toContain("model-download-only");
    expect(outputs).toContain("AIMIDDLEWARE_NO_AUTO_DAEMON");
  });
});
