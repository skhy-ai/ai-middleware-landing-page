export type SkillToolCategory =
  | "Media & Demo"
  | "CLI & Ops"
  | "Web & Growth"
  | "Security & Ops"
  | "AI & Eval"
  | "Docs & Pitch"
  | "Scientific & Domain";

export type SkillToolGroup =
  | "arch-graph-suite"
  | "scientific-suite"
  | "Release & Packaging"
  | "AI Middleware CLI"
  | "Standalone";

export interface SkillToolItem {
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

// Synced from ai-middleware-skills/skills.json (40 skills across arch-graph-suite, scientific-suite, Release & Packaging, AI Middleware CLI, and Standalone).
// Regenerate with: node scripts/gen-tools-data.cjs  (reads ../ai-middleware-skills/skills.json)
export const SKILL_TOOLS: SkillToolItem[] = [
  {
    slug: "demo-video-creator",
    name: "Demo Video Creator",
    category: "Media & Demo",
    group: "arch-graph-suite",
    description:
      "Interactive demo video creator for CLI, Electron, and Web apps. Uses arch-graph-suite (docs/architecture/graph.json & ARCHITECTURE.md) for up-to-date file discovery, runs live DOM analysis, captures real CLI logs, and records scrolling .webm demos.",
    tags: ["playwright", "video", "cli", "dom-audit", "arch-graph-suite"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/plugins/arch-graph-suite/skills/demo-video-creator`,
    installCommand: "aimiddleware skills install demo-video-creator",
  },
  {
    slug: "cross-platform-installer",
    name: "Cross-Platform Installer",
    category: "CLI & Ops",
    group: "Release & Packaging",
    description:
      "Multi-agent cross-platform installer skill for any code repository. Inspects languages and dependency tiers, discovers services and listen ports, enforces OS firewall policies, scaffolds native installers (NSIS, pkg, deb, zip/tar.gz) with signing and SBOM, and smoke-verifies artifacts.",
    tags: ["installer", "cross-platform", "nsis", "pkg", "deb", "sbom", "firewall"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/cross-platform-installer`,
    installCommand: "aimiddleware skills install cross-platform-installer",
  },
  {
    slug: "ai-search-seo-geo",
    name: "AI Search, SEO & GEO Discovery",
    category: "Web & Growth",
    group: "Standalone",
    description:
      "Audit and optimize web repositories for traditional SEO and AI search/GEO discovery (GPTBot, PerplexityBot, ClaudeBot, llms.txt, JSON-LD, canonicals, and stale domains).",
    tags: ["seo", "geo", "llms-txt", "json-ld", "robots"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/ai-search-seo-geo`,
    installCommand: "aimiddleware skills install ai-search-seo-geo",
  },
  {
    slug: "repo-history-sanitizer",
    name: "Repository History Sanitizer",
    category: "CLI & Ops",
    group: "Release & Packaging",
    description:
      "Scan staged files and unpushed git commits for oversized binary blobs (>50 MB) and accidental secret/key leaks, with safe history cleanup and Git LFS hardening.",
    tags: ["git", "lfs", "secrets", "cleanup"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/repo-history-sanitizer`,
    installCommand: "aimiddleware skills install repo-history-sanitizer",
  },
  {
    slug: "cloud-security-posture-audit",
    name: "Cloud & Web Security Posture Audit",
    category: "Security & Ops",
    group: "Standalone",
    description:
      "Audit web, Electron, and cloud repos for CSP weaknesses, wildcard CORS, permissive IAM policies, hardcoded credentials, and DNS SPF/DMARC/TXT verification.",
    tags: ["security", "csp", "dns", "iam", "cors"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/cloud-security-posture-audit`,
    installCommand: "aimiddleware skills install cloud-security-posture-audit",
  },
  {
    slug: "i18n-theme-parity",
    name: "i18n, Theme & Asset Integrity Parity",
    category: "Web & Growth",
    group: "Standalone",
    description:
      "Audit frontend apps for multi-language JSON key parity across locales, dark/light theme contrast & token consistency, and broken local image references.",
    tags: ["i18n", "theme", "accessibility", "assets"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/i18n-theme-parity`,
    installCommand: "aimiddleware skills install i18n-theme-parity",
  },
  {
    slug: "llm-eval-probe-architect",
    name: "LLM Eval & Probe Suite Architect",
    category: "AI & Eval",
    group: "Standalone",
    description:
      "Design and scaffold multi-modal LLM & agent evaluation suites across text, vision, multi-turn conversation, and LLM-as-a-judge probe modes.",
    tags: ["eval", "llm-judge", "probes", "testing"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/llm-eval-probe-architect`,
    installCommand: "aimiddleware skills install llm-eval-probe-architect",
  },
  {
    slug: "electron-desktop-ship",
    name: "Electron Desktop Parity & Shipping",
    category: "CLI & Ops",
    group: "Release & Packaging",
    description:
      "End-to-end Electron + React/Vite shipping workflow: backend-to-UI API parity audit, contextIsolation + CSP hardening, Playwright E2E, and packaging.",
    tags: ["electron", "desktop", "csp", "playwright"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/electron-desktop-ship`,
    installCommand: "aimiddleware skills install electron-desktop-ship",
  },
  {
    slug: "repo-to-whitepaper-pitch",
    name: "Repo to Whitepaper & Executive Pitch",
    category: "Docs & Pitch",
    group: "Standalone",
    description:
      "Distill any codebase, README, and ADRs into an executive 2-pager, investor pitch, or printer-friendly HTML/PDF whitepaper with @media print CSS.",
    tags: ["whitepaper", "pitch", "print-css", "docs"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/repo-to-whitepaper-pitch`,
    installCommand: "aimiddleware skills install repo-to-whitepaper-pitch",
  },
  {
    slug: "geospatial-3d-simulator",
    name: "Geospatial & 3D Simulator Engineering",
    category: "Scientific & Domain",
    group: "scientific-suite",
    description:
      "Architecture, UI hygiene, and validation workflow for multi-entity 2D/3D geospatial maps (Leaflet/MapLibre) and 3D globe/orbital/fleet telemetry simulators (Three.js), including filter bars, read-only STL preview insets, and HUD clearance.",
    tags: ["leaflet", "threejs", "simulator", "performance", "stl-preview"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/geospatial-3d-simulator`,
    installCommand: "aimiddleware skills install geospatial-3d-simulator",
  },
  {
    slug: "parametric-3d-cad-workbench",
    name: "Parametric 3D CAD Web Workbench",
    category: "Scientific & Domain",
    group: "scientific-suite",
    description:
      "Build and audit domain-agnostic parametric 3D CAD web workbenches using offline-vendored Three.js: geometry sliders, cutaway/wireframe modes, binary/ASCII STL and JSON export, ?params= URL hydration, 0-D telemetry HUD, and path-safe static serving.",
    tags: ["cad", "threejs", "stl", "workbench", "parametric"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/parametric-3d-cad-workbench`,
    installCommand: "aimiddleware skills install parametric-3d-cad-workbench",
  },
  {
    slug: "constraint-gated-decision-brief",
    name: "Constraint-Gated Decision Matrix & Dual-Audience Brief",
    category: "Docs & Pitch",
    group: "scientific-suite",
    description:
      "Structure multi-candidate engineering tradeoff pipelines with static catalogs decoupled from solvers, hard physical feasibility gates, system-level resource margins, plain-English disqualification reasons, and vendor-redacted exec briefs vs technical BOMs.",
    tags: ["decision-matrix", "feasibility", "bom", "executive-brief", "audit"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/constraint-gated-decision-brief`,
    installCommand: "aimiddleware skills install constraint-gated-decision-brief",
  },
  {
    slug: "aimiddleware-setup-and-tiers",
    name: "AI Middleware Setup & Tiers",
    category: "CLI & Ops",
    group: "AI Middleware CLI",
    description:
      "Detect local hardware tiers, toggle CPU-only OpenVINO auto-conversion, inspect Vidur/DataS/DataC/Orchestrator health, and configure hyperscaler CLIs.",
    tags: ["cli", "hardware-tier", "openvino", "telemetry"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/aimiddleware-setup-and-tiers`,
    installCommand: "aimiddleware skills install aimiddleware-setup-and-tiers",
  },
  {
    slug: "aimiddleware-network-firewall",
    name: "AI Middleware Network & Firewall",
    category: "CLI & Ops",
    group: "AI Middleware CLI",
    description:
      "Switch Vidur connectivity modes (air-gapped, model-download-only, online) and manage OS-native firewall rules across AI Middleware ports.",
    tags: ["cli", "air-gapped", "firewall", "security"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/aimiddleware-network-firewall`,
    installCommand: "aimiddleware skills install aimiddleware-network-firewall",
  },
  {
    slug: "aimiddleware-vault-and-keys",
    name: "AI Middleware Vault & Keys",
    category: "CLI & Ops",
    group: "AI Middleware CLI",
    description:
      "Seal, unlock, lock, and inspect the Hybrid Post-Quantum Vault and local provider credentials securely from the terminal.",
    tags: ["cli", "post-quantum", "vault", "credentials"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/aimiddleware-vault-and-keys`,
    installCommand: "aimiddleware skills install aimiddleware-vault-and-keys",
  },
  {
    slug: "aimiddleware-recipes-and-data",
    name: "AI Middleware Recipes & Data Planes",
    category: "CLI & Ops",
    group: "AI Middleware CLI",
    description:
      "Discover and run reusable DataC/DataS recipes, inspect NetworkX task pipeline DAGs, and manage custom tasks via aimiddleware.",
    tags: ["cli", "recipes", "networkx", "datac-datas"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/aimiddleware-recipes-and-data`,
    installCommand: "aimiddleware skills install aimiddleware-recipes-and-data",
  },
  {
    slug: "aimiddleware-hub-chat-mcp",
    name: "AI Middleware Hub Chat & MCP",
    category: "CLI & Ops",
    group: "AI Middleware CLI",
    description:
      "Run Intelligence Hub chat sessions, attach agentic skills, manage MCP tool servers, and install skills directly from skhy-ai/ai-middleware-skills.",
    tags: ["cli", "chat", "mcp", "skills"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/aimiddleware-hub-chat-mcp`,
    installCommand: "aimiddleware skills install aimiddleware-hub-chat-mcp",
  },
  {
    slug: "scientific-drug-discovery",
    name: "Scientific Drug Discovery (QSAR)",
    category: "Scientific & Domain",
    group: "scientific-suite",
    description:
      "Tool-agnostic molecular QSAR modeling, SMILES curation, Lipinski/Veber ADMET descriptor screening, and candidate ranking.",
    tags: ["scientific", "qsar", "rdkit", "admet"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/scientific-drug-discovery`,
    installCommand: "aimiddleware skills install scientific-drug-discovery",
  },
  {
    slug: "scientific-deep-research",
    name: "Scientific Deep Research",
    category: "Scientific & Domain",
    group: "scientific-suite",
    description:
      "Autonomous multi-source scientific literature synthesis, citation verification, and structured hypothesis generation.",
    tags: ["scientific", "literature", "citations", "research"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/scientific-deep-research`,
    installCommand: "aimiddleware skills install scientific-deep-research",
  },
  {
    slug: "scientific-orbital-mechanics",
    name: "Scientific Orbital Mechanics",
    category: "Scientific & Domain",
    group: "scientific-suite",
    description:
      "Astrodynamics, orbital trajectory propagation, Hohmann transfer delta-v budgeting, and satellite pass analysis.",
    tags: ["scientific", "aerospace", "poliastro", "orbits"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/scientific-orbital-mechanics`,
    installCommand: "aimiddleware skills install scientific-orbital-mechanics",
  },
  {
    slug: "scientific-aerodynamics-cfd",
    name: "Scientific Aerodynamics & CFD",
    category: "Scientific & Domain",
    group: "scientific-suite",
    description:
      "Aerodynamic lift/drag polar sweeps, compressible flow regime checks, and SU2 solver optimization workflows.",
    tags: ["scientific", "cfd", "su2", "aerodynamics"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/scientific-aerodynamics-cfd`,
    installCommand: "aimiddleware skills install scientific-aerodynamics-cfd",
  },
  {
    slug: "spatial-sensor-fusion",
    name: "Spatial Vision & Sensor Fusion",
    category: "Scientific & Domain",
    group: "scientific-suite",
    description:
      "Edge computer vision (YOLO) and multi-sensor physical fusion (RF, acoustic, radar, EO/IR) for real-time threat awareness.",
    tags: ["spatial", "sensor-fusion", "yolo", "sapient"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/spatial-sensor-fusion`,
    installCommand: "aimiddleware skills install spatial-sensor-fusion",
  },
  {
    slug: "ai-provider-gateway-routing",
    name: "AI Provider Gateway & Routing",
    category: "AI & Eval",
    group: "Standalone",
    description:
      "Design and audit multi-provider LLM gateways: normalize adapters, enforce model healthchecks and deprecation fallbacks, and validate timeout/circuit-breaker budgets.",
    tags: ["gateway", "routing", "healthcheck", "fallback"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/ai-provider-gateway-routing`,
    installCommand: "aimiddleware skills install ai-provider-gateway-routing",
  },
  {
    slug: "commerce-marketplace-checkout",
    name: "Commerce, Marketplace & Order Pipeline",
    category: "Web & Growth",
    group: "Standalone",
    description:
      "Audit and build e-commerce catalogs, preset-to-SKU configurator bridges, multi-location order pipelines, and checkout validation.",
    tags: ["commerce", "catalog", "sku", "orders"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/commerce-marketplace-checkout`,
    installCommand: "aimiddleware skills install commerce-marketplace-checkout",
  },
  {
    slug: "docs-hub-and-pdf-viewer",
    name: "Documentation Hub & Clickable PDF Viewer",
    category: "Docs & Pitch",
    group: "Standalone",
    description:
      "Build and audit searchable documentation portals, ADR hubs, and clickable PDF deep-link viewers (#page=N) with broken-link detection.",
    tags: ["docs", "pdf", "adr", "links"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/docs-hub-and-pdf-viewer`,
    installCommand: "aimiddleware skills install docs-hub-and-pdf-viewer",
  },
  {
    slug: "supabase-auth-email-migration",
    name: "Supabase Migrations, RLS & Auth Email Hardening",
    category: "Security & Ops",
    group: "Standalone",
    description:
      "Audit Supabase/Postgres SQL migrations for zero-downtime expand/contract safety and Row-Level Security (RLS), Auth email redirects, and CSP alignment.",
    tags: ["supabase", "postgres", "rls", "auth", "migrations"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/supabase-auth-email-migration`,
    installCommand: "aimiddleware skills install supabase-auth-email-migration",
  },
  {
    slug: "arch-graph-init",
    name: "Architecture Graph Initialization",
    category: "CLI & Ops",
    group: "arch-graph-suite",
    description:
      "One-time polyglot graph initialization (graph.json, ARCHITECTURE.md, FLOWS.md, interactive UML explorer.html), root setup, docstring seeding, and user sign-off.",
    tags: ["architecture", "graph", "uml", "sequence-diagram", "init"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/plugins/arch-graph-suite/skills/arch-graph-init`,
    installCommand: "aimiddleware skills install arch-graph-init",
  },
  {
    slug: "arch-graph-planner",
    name: "Architecture Graph-First Planner",
    category: "CLI & Ops",
    group: "arch-graph-suite",
    description:
      "Token-efficient graph-first planning with incremental hash sync, exact method line ranges, bounded read-segment fallback, UML sequence/class flows, and subagent delegation.",
    tags: ["architecture", "graph", "planning", "uml", "sequence-diagram"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/plugins/arch-graph-suite/skills/arch-graph-planner`,
    installCommand: "aimiddleware skills install arch-graph-planner",
  },
  {
    slug: "arch-graph-review",
    name: "Architecture Graph Sync, Review & Orphan Gate",
    category: "CLI & Ops",
    group: "arch-graph-suite",
    description:
      "Post-edit incremental graph/UML sync, bounded read-segment comment/ADR checks, plan diffing, orphan-code confirmation gate, and subagent code review.",
    tags: ["architecture", "code-review", "orphans", "uml", "docs"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/plugins/arch-graph-suite/skills/arch-graph-review`,
    installCommand: "aimiddleware skills install arch-graph-review",
  },
  {
    slug: "arch-graph-code-review-and-quality",
    name: "Architecture Graph Triage & Code Review",
    category: "CLI & Ops",
    group: "arch-graph-suite",
    description:
      "Generates Fix vs. Do-Not-Fix triage artifacts from graph.json and packages bounded slices for code-review-and-quality.",
    tags: ["architecture", "code-review", "triage", "cycles", "orphans"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/plugins/arch-graph-suite/skills/arch-graph-code-review-and-quality`,
    installCommand: "aimiddleware skills install arch-graph-code-review-and-quality",
  },
  {
    slug: "e2e-test-scaffold-and-autofix",
    name: "E2E Test Scaffold, Failure Triage & Autofix",
    category: "CLI & Ops",
    group: "arch-graph-suite",
    description:
      "Generic cross-OS (Windows, macOS, Linux) E2E test scaffolding, dependency bootstrap, structured test-failure logging (logs/test_failures.jsonl), and root-cause autofix workflow for CLI, Desktop/Electron, Web, and API repositories.",
    tags: ["testing", "e2e", "playwright", "pytest", "cli", "autofix", "cross-platform"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/plugins/arch-graph-suite/skills/e2e-test-scaffold-and-autofix`,
    installCommand: "aimiddleware skills install e2e-test-scaffold-and-autofix",
  },
  {
    slug: "e2e-test-arch-review-bridge",
    name: "E2E Test to Architecture Review Bridge",
    category: "CLI & Ops",
    group: "arch-graph-suite",
    description:
      "Sub-skill that bridges E2E/unit test results and failure triage logs into arch-graph-code-review-and-quality, automatically running arch-graph-init if docs/architecture/graph.json is missing or incremental sync if present.",
    tags: ["testing", "architecture", "code-review", "triage", "arch-graph"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/plugins/arch-graph-suite/skills/e2e-test-arch-review-bridge`,
    installCommand: "aimiddleware skills install e2e-test-arch-review-bridge",
  },
  {
    slug: "multi-repo-release-distribution",
    name: "Multi-Repo Release & Landing Distribution",
    category: "CLI & Ops",
    group: "Release & Packaging",
    description:
      "End-to-end multi-repo release and landing-page distribution workflow for massive cross-platform installers: preflight checks, artifact harvesting and >2 GB splitting, hybrid GitHub Releases + Git LFS worktree staging, HEAD-verified download links, and PR promotion.",
    tags: ["release", "github-releases", "git-lfs", "worktree", "installers", "landing-page"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/multi-repo-release-distribution`,
    installCommand: "aimiddleware skills install multi-repo-release-distribution",
  },
  {
    slug: "scientific-signal-and-telemetry",
    name: "Scientific Signal & Telemetry Diagnostics",
    category: "Scientific & Domain",
    group: "scientific-suite",
    description:
      "Tool-agnostic spectral vibration FFT diagnostics, Nyquist/aliasing verification, and deterministic SI/aerospace unit conversion for experimental telemetry and HIL runs.",
    tags: ["fft", "signal-processing", "telemetry", "units", "vibration", "nyquist"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/skills/scientific-signal-and-telemetry`,
    installCommand: "aimiddleware skills install scientific-signal-and-telemetry",
  },
  {
    slug: "arch-graph-implementation",
    name: "Architecture Graph-Guided Implementation (Stage 3)",
    category: "CLI & Ops",
    group: "arch-graph-suite",
    description:
      "Thin Stage 3 orchestrator executing approved file:start-end slices from tasks/plan.md and tasks/todo.md after Gate 2 approval, running incremental graph sync and handing off to arch-graph-review.",
    tags: ["architecture", "implementation", "arch-graph-suite", "slices"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/plugins/arch-graph-suite/skills/arch-graph-implementation`,
    installCommand: "aimiddleware skills install arch-graph-implementation",
  },
  {
    slug: "rlhf-feedback-flywheel",
    name: "Live RLHF & Batch Fine-Tuning Flywheel",
    category: "AI & Eval",
    group: "Standalone",
    description:
      "Enterprise batch fine-tuning and live RLHF feedback loop orchestrating Langfuse traces, DVC datasets, LLaMA-Factory/TRL (SFT/LoRA/DPO/GRPO), and HITL-gated LiteLLM canary promotion.",
    tags: ["rlhf", "dpo", "grpo", "llama-factory", "trl", "langfuse", "dvc"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/long-horizon-multi-agents/reinforcement-human-in-loop/rlhf-feedback-flywheel`,
    installCommand: "aimiddleware skills install rlhf-feedback-flywheel",
  },
  {
    slug: "object-detection-cycle",
    name: "Object Detection Auto-Box & YOLO Cycle",
    category: "Scientific & Domain",
    group: "Standalone",
    description:
      "End-to-end object detection training cycle reusing OpenCV, GroundingDINO/SAM2 auto-bounding-box pre-labeling, Label Studio HITL review, FiftyOne/DVC curation, and Ultralytics YOLO export.",
    tags: ["vision", "yolo", "groundingdino", "sam2", "label-studio", "fiftyone"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/long-horizon-multi-agents/vision/object-detection-cycle`,
    installCommand: "aimiddleware skills install object-detection-cycle",
  },
  {
    slug: "doppler-mfcc-cycle",
    name: "Audio Classification & Doppler Velocity Cycle",
    category: "Scientific & Domain",
    group: "Standalone",
    description:
      "Audio classification and Doppler-shift velocity estimation training cycle reusing Librosa MFCC, SciPy FFT Doppler shift deduction, DVC versioning, and SpeechBrain/AST fine-tuning.",
    tags: ["audio", "doppler", "mfcc", "librosa", "speechbrain", "ast"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/long-horizon-multi-agents/acoustic/doppler-mfcc-cycle`,
    installCommand: "aimiddleware skills install doppler-mfcc-cycle",
  },
  {
    slug: "rf-tfft-cycle",
    name: "RF Signal TFFT Waterfall & Augmentation Cycle",
    category: "Scientific & Domain",
    group: "Standalone",
    description:
      "RF spectrum signal classification and augmentation cycle reusing SigMF, SciPy STFT/TFFT waterfall slicing, TorchSig RF augmentations (AWGN, CFO, Doppler, fading), and PyTorch/TorchSig training.",
    tags: ["rf", "tfft", "waterfall", "torchsig", "sigmf", "augmentation"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/long-horizon-multi-agents/physical-sensor-fusion/rf-tfft-cycle`,
    installCommand: "aimiddleware skills install rf-tfft-cycle",
  },
  {
    slug: "llm-rag-qa-finetune",
    name: "LLM Fine-Tuning via RAG Synthetic Q&A Cycle",
    category: "AI & Eval",
    group: "Standalone",
    description:
      "Domain LLM fine-tuning cycle using Docling/Unstructured parsing, Ragas/LlamaIndex synthetic Q&A generation with faithfulness filtering, DVC versioning, and LLaMA-Factory/TRL LoRA SFT.",
    tags: ["llm", "rag", "qa-generation", "docling", "ragas", "lora"],
    repoUrl: SKILLS_REPO_URL,
    skillPathUrl: `${SKILLS_REPO_URL}/tree/main/long-horizon-multi-agents/common/llm-rag-qa-finetune`,
    installCommand: "aimiddleware skills install llm-rag-qa-finetune",
  },
];
