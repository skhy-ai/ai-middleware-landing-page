export interface IndustryMotivation {
  id: string;
  clusterId: string;
  name: string;
  recipeId: string;
  whyControlData: string;
  whyControlInference: string;
  domains: string[];
  complianceDrivers: string[];
}

export interface RoiTierBenchmark {
  id: "small" | "medium" | "frontier_moe" | "frontier_pro";
  label: string;
  parameterRange: string;
  apiReference: string;
  promptPer1M: number;
  completionPer1M: number;
  standardCloudGpu: string;
  standardCloudHourly: number;
  freetokenCloudGpu: string;
  freetokenCloudHourly: number;
  recommendedTierBundle: string;
}

export interface ArchitecturePlane {
  id: string;
  name: string;
  formerName?: string;
  role: string;
  port: string;
  packagePath: string;
  cliCommand: string;
  summary: string;
  highlights: string[];
}

export interface InstallerTier {
  id:
    | "core"
    | "tier0-cpu"
    | "tier1-edge-gpu"
    | "tier2-3-freetoken"
    | "tier4-apple-mlx"
    | "tier5-6-datacenter";
  name: string;
  hardwareTarget: string;
  engines: string;
  windowsExe: string;
  windowsBat: string;
  unixSh: string;
  cliFlag: string;
}

export interface TutorialModule {
  id: string;
  number: string;
  title: string;
  duration: string;
  summary: string;
  steps: {
    heading: string;
    detail: string;
    command?: string;
  }[];
}

export const INDUSTRIES: IndustryMotivation[] = [
  {
    id: "healthcare",
    clusterId: "03_scientific_discovery",
    name: "Healthcare & Life Sciences",
    recipeId: "scientific_discovery",
    whyControlData:
      "Patient records (PHI), clinical trial cohorts, and proprietary molecular structures cannot leave regulated boundaries or leak into third-party model training logs.",
    whyControlInference:
      "Clinical RAG, drug-target docking, and diagnostic triage require deterministic model routing, full audit trails, and zero-egress local or VPC execution.",
    domains: ["Clinical & Medical RAG", "Molecular Docking", "Drug Discovery", "Geochemistry"],
    complianceDrivers: ["HIPAA / HITECH", "21 CFR Part 11", "GDPR Health Data"],
  },
  {
    id: "fintech",
    clusterId: "04_fintech_and_enterprise",
    name: "Fintech & Enterprise Operations",
    recipeId: "fintech_enterprise",
    whyControlData:
      "General ledgers, payroll, tax filings, and payment telemetry contain PII and material non-public financial data subject to strict residency rules.",
    whyControlInference:
      "Multi-jurisdiction tax logic and risk scoring demand pinned model versions, Human-In-The-Loop (HITL) approval gates, and predictable unit economics.",
    domains: ["Payments & Risk", "Multi-Jurisdiction Tax", "Payroll", "Fleet Logistics"],
    complianceDrivers: ["PCI-DSS", "SOC 2 Type II", "SOX Auditability"],
  },
  {
    id: "cyber",
    clusterId: "02_engineering_and_cyber",
    name: "Engineering & Cyber Operations",
    recipeId: "engineering_cyber",
    whyControlData:
      "Proprietary source repositories, vulnerability disclosures, and internal network topologies become high-value attack surfaces when sent to external APIs.",
    whyControlInference:
      "Autonomous DevSecOps and remediation pipelines require sandboxed execution, heuristic malware quarantine (DataC), and cryptographic HITL sign-off.",
    domains: [
      "Autonomous Code Synthesis",
      "DevSecOps",
      "Vulnerability Scanning",
      "3D/UI Engineering",
    ],
    complianceDrivers: ["ISO 27001", "Zero-Trust Egress", "NIST 800-53"],
  },
  {
    id: "spatial",
    clusterId: "01_spatial_and_edge",
    name: "Spatial & Edge Autonomy",
    recipeId: "spatial_edge",
    whyControlData:
      "Continuous ROS2 telemetry, STFT acoustic spectra, and RF sensor feeds are too high-bandwidth and latency-sensitive for round-trip cloud uploads.",
    whyControlInference:
      "Edge robotics and field defense must operate air-gapped or over intermittent links using local VRAM-guarded models and circular ring buffers.",
    domains: ["Acoustic DSP", "Vision (SAM2 / YOLO)", "RF Signal Intel", "Edge Robotics"],
    complianceDrivers: ["Air-Gapped Operation", "Sub-50ms Local Loop", "Edge VRAM Guard"],
  },
  {
    id: "aerospace",
    clusterId: "06_aerospace_and_astrodynamics",
    name: "Aerospace & Astrodynamics",
    recipeId: "aerospace_astrodynamics",
    whyControlData:
      "TLE ephemeris propagation, propulsion specs, and CFD simulation meshes are governed by strict export-control and sovereign IP mandates.",
    whyControlInference:
      "Long-horizon mission planning spans days or weeks—requiring checkpointed Yield-and-Sleep state machines that survive restarts without context drift.",
    domains: ["Orbital Mechanics", "TLE Ephemeris", "Aerodynamics", "Propulsion CFD"],
    complianceDrivers: ["ITAR / EAR", "Long-Horizon Checkpoints", "Deterministic Replay"],
  },
  {
    id: "knowledge",
    clusterId: "05_knowledge_and_media",
    name: "Knowledge & Media Synthesis",
    recipeId: "knowledge_media",
    whyControlData:
      "Institutional research, unreleased media assets, and proprietary curricula lose competitive moat when ingested into shared commercial model weights.",
    whyControlInference:
      "Ontology-grounded Knowledge Graphs prevent hallucination drift across massive document corpora and multi-stage media pipelines.",
    domains: ["Knowledge Graph Ontologies", "Technical Media", "Storyboarding", "Curriculum Synthesis"],
    complianceDrivers: ["IP Sovereignty", "Context-Window Chunking", "Verifiable Citations"],
  },
];

// Mirrors packages/vidur/src/vidur/savings_tracker.py (Dec 2026 benchmarks)
export const ROI_BENCHMARKS: RoiTierBenchmark[] = [
  {
    id: "small",
    label: "Edge / CPU-Only (<20B)",
    parameterRange: "3B – 14B",
    apiReference: "Claude Haiku 5.5 / Gemini 3.5 Flash-Lite / GPT-6 Luna",
    promptPer1M: 0.1,
    completionPer1M: 0.5,
    standardCloudGpu: "1x NVIDIA L4 / RTX 4080 (24GB)",
    standardCloudHourly: 0.75,
    freetokenCloudGpu: "Consumer iGPU / Host RAM",
    freetokenCloudHourly: 0.15,
    recommendedTierBundle: "tier0-cpu / tier1-edge-gpu",
  },
  {
    id: "medium",
    label: "Daily Driver / Coding (20B–70B)",
    parameterRange: "20B – 70B",
    apiReference: "Gemini 4 Hydrogen / GPT-6.2 Sol / Claude Sonnet 5.5",
    promptPer1M: 1.5,
    completionPer1M: 7.5,
    standardCloudGpu: "1x NVIDIA A100 (80GB SXM)",
    standardCloudHourly: 2.5,
    freetokenCloudGpu: "1x GPU (16GB) + 64GB Host RAM",
    freetokenCloudHourly: 0.65,
    recommendedTierBundle: "tier2-3-freetoken",
  },
  {
    id: "frontier_moe",
    label: "Heavy Agentic MoE (80B–320B MoE)",
    parameterRange: "80B – 320B MoE",
    apiReference: "Claude Sonnet 5.5 / Gemini 4 Neon / GPT-6.2 Sol",
    promptPer1M: 3.0,
    completionPer1M: 15.0,
    standardCloudGpu: "8x NVIDIA A100 / H100 (80GB)",
    standardCloudHourly: 20.0,
    freetokenCloudGpu: "1x RTX 5090 (32GB) + 192GB Host RAM",
    freetokenCloudHourly: 2.0,
    recommendedTierBundle: "tier2-3-freetoken / tier4-apple-mlx",
  },
  {
    id: "frontier_pro",
    label: "Frontier Open-Weight (480B–753B MoE)",
    parameterRange: "480B – 753B MoE",
    apiReference: "Claude Opus 5.5 / Gemini 4 Carbon / GPT-6.2 Astra",
    promptPer1M: 4.0,
    completionPer1M: 20.0,
    standardCloudGpu: "8x NVIDIA H200 / B200",
    standardCloudHourly: 24.0,
    freetokenCloudGpu: "1x RTX PRO 6000 (96GB) + 512GB ECC RAM",
    freetokenCloudHourly: 3.5,
    recommendedTierBundle: "tier5-6-datacenter",
  },
];

export const ARCHITECTURE_PLANES: ArchitecturePlane[] = [
  {
    id: "ai-gateway",
    name: "AI Gateway",
    formerName: "formerly Vidur",
    role: "Execution Plane & Model Router",
    port: ":8000",
    packagePath: "packages/vidur",
    cliCommand: "vidur-server",
    summary:
      "Unified inference gateway with model registry, dynamic VRAM safety guard, 22-domain task pipelines, MCP tool proxy, and 2026 ROI telemetry.",
    highlights: [
      "Routes across local FreeToken/OpenVINO/MLX & cloud APIs (Anthropic, OpenAI, Gemini, Bedrock)",
      "NetworkX DiGraph task pipelines with sequential execution under VRAM constraints",
      "Hybrid Post-Quantum Vault (ML-KEM-768 + X25519 + AES-256-GCM) for credentials",
    ],
  },
  {
    id: "orchestrator",
    name: "aimiddleware Control Plane",
    role: "Cognitive Brain & DAG State Machine",
    port: ":8003",
    packagePath: "packages/orchestrator",
    cliCommand: "aimiddleware server",
    summary:
      "LangGraph-backed Directed Acyclic Graph (DAG) orchestrator with SQLite/PostgreSQL checkpointing, Yield-and-Sleep cycles, and HITL gates.",
    highlights: [
      "PENDING → EXECUTING → SLEEPING / AWAITING_HITL → COMPLETED lifecycle",
      "Yield-and-Sleep suspends multi-week missions with zero polling overhead",
      "Cryptographic Human-In-The-Loop approvals for high-consequence actions",
    ],
  },
  {
    id: "freetoken",
    name: "FreeToken MoE Engine",
    role: "Default Hybrid CPU-GPU Co-Executor",
    port: ":1919",
    packagePath: "FreeToken-main",
    cliCommand: "aimiddleware ft",
    summary:
      "Bandwidth-adaptive CPU-GPU Mixture-of-Experts (q* policy) co-executor with LRU expert caching—running 80B–753B MoE models without 8x H100 clusters.",
    highlights: [
      "OpenAI & Anthropic-compatible local REST endpoint",
      "Downsizes 8x H100 cloud workloads to single-GPU + host RAM topologies",
      "Auto-detected by Hardware Tier Engine (Tier 0A–Tier 6)",
    ],
  },
  {
    id: "datac",
    name: "DataC",
    role: "Acquisition & Hygiene Plane",
    port: ":8002",
    packagePath: "packages/datac",
    cliCommand: "datac-engine",
    summary:
      "Continuous ingestion from folders, S3 buckets, RSS, web, and PDFs with heuristic malware quarantine and context-window chunking.",
    highlights: [
      "5 context-window chunking strategies for clean RAG staging",
      "Automatic quarantine sandbox before vector store indexing",
      "Bucket-to-pipeline endpoints (aimiddleware pipeline from-bucket)",
    ],
  },
  {
    id: "datas",
    name: "DataS",
    role: "Real-Time Telemetry & Nervous System",
    port: ":8001",
    packagePath: "packages/datas",
    cliCommand: "datas-stream",
    summary:
      "High-throughput circular ring buffer for IoT, ROS2, acoustic, and RF telemetry with live SSE egress and event-driven alert webhooks.",
    highlights: [
      "Dual-ingress HTTP/MQTT circular buffer",
      "Live Server-Sent Events (/stream/subscribe) to Desktop Studio",
      "Fires webhook wakeups to resume sleeping Orchestrator missions",
    ],
  },
  {
    id: "knowledge-graph",
    name: "Knowledge Graph & Desktop Studio",
    role: "Knowledge Plane & Operational Cockpit",
    port: ":8088 / :5173",
    packagePath: "packages/knowledge-graph & packages/desktop-ui",
    cliCommand: "aimiddleware kg / npm run ui:desktop",
    summary:
      "LLM-generated ontology hypergraphs with local SQLite/JSON-LD fallback paired with an Electron/React operational cockpit.",
    highlights: [
      "Live GPU/VRAM telemetry, recipe replay, and Knowledge Graph explorer",
      "Full API parity between Desktop UI and aimiddleware CLI",
      "Runs standalone in browser (:5173) or native Electron window",
    ],
  },
];

const GITHUB_LFS_CLI_BASE =
  "https://media.githubusercontent.com/media/skhy-ai/ai-middleware-landing-page/main/public/downloads/cli";

export const INSTALLER_TIERS: InstallerTier[] = [
  {
    id: "core",
    name: "Core Bundle",
    hardwareTarget: "Any OS · Control Plane + Feature Engineering (no heavy ML engine)",
    engines: "AI Gateway, DataC, DataS, Orchestrator, NetworkX, NumPy/SciPy/Pandas",
    windowsExe: `${GITHUB_LFS_CLI_BASE}/aimiddleware.exe`,
    windowsBat: "/downloads/tiers/core/install_core.bat",
    unixSh: "/downloads/tiers/core/install_core.sh",
    cliFlag: "--bundle core",
  },
  {
    id: "tier0-cpu",
    name: "Tier 0 · CPU-Only",
    hardwareTarget: "Tier 0A/0B/0C · Laptops & Workstations without discrete GPU",
    engines: "llama.cpp, OpenVINO (opt-in), ONNX Runtime",
    windowsExe: `${GITHUB_LFS_CLI_BASE}/tier0-cpu/aimiddleware-tier0-cpu.exe`,
    windowsBat: "/downloads/tiers/tier0-cpu/install_tier0-cpu.bat",
    unixSh: "/downloads/tiers/tier0-cpu/install_tier0-cpu.sh",
    cliFlag: "--bundle tier0-cpu",
  },
  {
    id: "tier1-edge-gpu",
    name: "Tier 1 · Edge GPU (8GB)",
    hardwareTarget: "Tier 1A/1B · Entry & Legacy 8GB VRAM GPUs",
    engines: "FreeToken MoE + Faster-Whisper + Torch CUDA",
    windowsExe: `${GITHUB_LFS_CLI_BASE}/tier1-edge-gpu/aimiddleware-tier1-edge-gpu.exe`,
    windowsBat: "/downloads/tiers/tier1-edge-gpu/install_tier1-edge-gpu.bat",
    unixSh: "/downloads/tiers/tier1-edge-gpu/install_tier1-edge-gpu.sh",
    cliFlag: "--bundle tier1-edge-gpu",
  },
  {
    id: "tier2-3-freetoken",
    name: "Tier 2/3 · FreeToken Powerhouse",
    hardwareTarget: "16GB–32GB+ GPU + 64GB–192GB Host RAM",
    engines: "FreeToken Hybrid CPU-GPU MoE (q* policy + LRU cache)",
    windowsExe: `${GITHUB_LFS_CLI_BASE}/tier2-3-freetoken/aimiddleware-tier2-3-freetoken.exe`,
    windowsBat: "/downloads/tiers/tier2-3-freetoken/install_tier2-3-freetoken.bat",
    unixSh: "/downloads/tiers/tier2-3-freetoken/install_tier2-3-freetoken.sh",
    cliFlag: "--bundle tier2-3-freetoken",
  },
  {
    id: "tier4-apple-mlx",
    name: "Tier 4 · Apple Silicon MLX",
    hardwareTarget: "Apple M1/M2/M3/M4 Unified Memory",
    engines: "Apple MLX + mlx-lm + Metal acceleration",
    windowsExe: `${GITHUB_LFS_CLI_BASE}/tier4-apple-mlx/aimiddleware-tier4-apple-mlx.exe`,
    windowsBat: "/downloads/tiers/tier4-apple-mlx/install_tier4-apple-mlx.bat",
    unixSh: "/downloads/tiers/tier4-apple-mlx/install_tier4-apple-mlx.sh",
    cliFlag: "--bundle tier4-apple-mlx",
  },
  {
    id: "tier5-6-datacenter",
    name: "Tier 5/6 · Datacenter & Multi-GPU",
    hardwareTarget: "RTX PRO 6000 / H100 / H200 / B200 Clusters",
    engines: "FreeToken / vLLM / SGLang high-throughput serving",
    windowsExe: `${GITHUB_LFS_CLI_BASE}/tier5-6-datacenter/aimiddleware-tier5-6-datacenter.exe`,
    windowsBat: "/downloads/tiers/tier5-6-datacenter/install_tier5-6-datacenter.bat",
    unixSh: "/downloads/tiers/tier5-6-datacenter/install_tier5-6-datacenter.sh",
    cliFlag: "--bundle tier5-6-datacenter",
  },
];

export const WHEEL_DOWNLOAD_URL = "/downloads/dist/ai_middleware-0.2.0-py3-none-any.whl";

export const OS_SCRIPTS = {
  windows: {
    label: "Windows 10/11",
    installerScript: "/downloads/scripts/install_windows.ps1",
    quickCommand: "powershell -ExecutionPolicy Bypass -File install_windows.ps1",
    note: "Native standalone .exe binaries per tier + PowerShell PATH installer.",
  },
  linux: {
    label: "Linux (x86_64 / ARM64)",
    installerScript: "/downloads/scripts/install_linux.sh",
    quickCommand: "bash install_linux.sh",
    note: "Installs isolated .venv, wheel from public dist, and aimiddleware CLI onto PATH.",
  },
  macos: {
    label: "macOS (Apple Silicon / Intel)",
    installerScript: "/downloads/scripts/install_macos.sh",
    quickCommand: "bash install_macos.sh",
    note: "Supports Tier 4 Apple MLX unified memory acceleration via tier4-apple-mlx.",
  },
} as const;

export const TUTORIAL_MODULES: TutorialModule[] = [
  {
    id: "quickstart",
    number: "01",
    title: "CLI Quickstart, Onboarding & Post-Quantum Vault",
    duration: "5 min",
    summary:
      "Install the tiered aimiddleware CLI, configure LLM providers & cloud accounts, and seal credentials in the Hybrid Post-Quantum Vault.",
    steps: [
      {
        heading: "1. Install from public dist wheel or standalone executable",
        detail:
          "Download the pre-built wheel or tier-specific executable from the Installers section. Running aimiddleware with no arguments opens the interactive command center.",
        command: "pip install ai_middleware-0.2.0-py3-none-any.whl && aimiddleware",
      },
      {
        heading: "2. Run the interactive onboarding wizard",
        detail:
          "Configure Anthropic, OpenAI, Gemini, Bedrock, Hugging Face, or Doubleword plus cloud targets and SQLite/PostgreSQL/Supabase storage.",
        command: "aimiddleware onboard",
      },
      {
        heading: "3. Inspect hardware tier & seal credentials",
        detail:
          "Verify live CPU, RAM, VRAM pool ratio, and service ports (:8000–:8003), then seal secrets with ML-KEM-768 + X25519 + AES-256-GCM.",
        command: "aimiddleware status && aimiddleware vault seal",
      },
    ],
  },
  {
    id: "recipes-pipelines",
    number: "02",
    title: "Reusable Recipes & NetworkX Task Pipelines",
    duration: "8 min",
    summary:
      "Execute any of the 11 auto-discovered industry & modality recipes, generate custom recipes, and inspect NetworkX dependency DAGs.",
    steps: [
      {
        heading: "1. List and run a built-in industry recipe",
        detail:
          "Recipes are reusable templates in scripts/recipes/. Each run creates an isolated project in projects/<id>/project.json with a unique Step 0 Project Name.",
        command: "aimiddleware recipe list && aimiddleware recipe run scientific_discovery",
      },
      {
        heading: "2. Create a custom recipe or bucket pipeline",
        detail:
          "Use the interactive recipe generator or turn a DataC ingestion bucket directly into a callable AI Gateway Task Pipeline endpoint.",
        command:
          "aimiddleware recipe create && aimiddleware pipeline from-bucket --name clinical_rag --bucket medical_pdfs",
      },
      {
        heading: "3. Inspect the NetworkX DAG execution graph",
        detail:
          "View task dependencies and verify sequential vs. parallel execution mode under single-GPU VRAM constraints.",
        command: "aimiddleware pipeline-graph clinical_rag",
      },
    ],
  },
  {
    id: "ai-gateway-chat",
    number: "03",
    title: "AI Gateway, FreeToken MoE & Interactive Chat",
    duration: "6 min",
    summary:
      "Search both Hugging Face Hub and validated cloud providers, check local RAM/VRAM feasibility, and chat with downloaded models on demand.",
    steps: [
      {
        heading: "1. Search unified model catalog & check local compute",
        detail:
          "AI Gateway (formerly Vidur) combines Hugging Face weights with validated provider specs and evaluates FreeToken hybrid feasibility.",
        command:
          "aimiddleware models search qwen && aimiddleware models check-compute Qwen/Qwen3-32B",
      },
      {
        heading: "2. Load downloaded models on demand via CLI chat",
        detail:
          "Launch interactive chat to switch between active and downloaded local models without restarting the gateway.",
        command: "aimiddleware chat",
      },
      {
        heading: "3. Manage task-to-model routing & CPU OpenVINO",
        detail:
          "Reassign any task to a local or cloud model, or toggle CPU-only OpenVINO auto-conversion for Tier 0 workstations.",
        command:
          "aimiddleware tasks edit my_task --model claude-sonnet-5-5 && aimiddleware openvino --enable",
      },
    ],
  },
  {
    id: "full-stack-studio",
    number: "04",
    title: "Full-Stack Launch & Desktop Studio Cockpit",
    duration: "5 min",
    summary:
      "Start all 4 backend microservices (:8000–:8003) and connect the Operational Cockpit in browser or native Electron mode.",
    steps: [
      {
        heading: "1. Launch backend microservices + Operational Cockpit",
        detail:
          "Starts AI Gateway (:8000), DataS (:8001), DataC (:8002), and Orchestrator (:8003) alongside the React 19 cockpit on :5173.",
        command: "python start_aimiddleware.py --all --with-ui",
      },
      {
        heading: "2. Or launch as a native Electron Desktop window",
        detail:
          "Auto-probes running local daemons and provides live GPU/VRAM telemetry, Knowledge Graph viewer, and HITL mission approvals.",
        command: "python start_aimiddleware.py --all --with-app",
      },
      {
        heading: "3. Verify persistent daemons & port shifting",
        detail:
          "Active ports are persisted in .aimiddleware_daemons.json so CLI and Desktop UI stay synchronized across restarts.",
        command: "aimiddleware serve --with-ui",
      },
    ],
  },
];
