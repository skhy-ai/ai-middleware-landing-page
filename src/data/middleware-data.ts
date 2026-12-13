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
  layerNumber: number;
  name: string;
  formerName?: string;
  role: string;
  port: string;
  packagePath: string;
  cliCommand: string;
  summary: string;
  highlights: string[];
  comingSoon?: string[];
}

export interface HotSwapTarget {
  id: string;
  label: string;
  hosting: string;
  engine: string;
  model: string;
  tunnel: string;
  latency: string;
  egressCost?: string;
  privacy?: string;
  cliCommand?: string;
  badge?: string;
}

export type OsKey = "windows" | "linux" | "macos";

export interface InstallerTier {
  id:
    | "core"
    | "tier0-cpu"
    | "tier1-edge-gpu"
    | "tier2-3-freetoken"
    | "tier4-apple-mlx"
    | "tier5-6-datacenter";
  name: string;
  sizingBadge: string;
  hardwareTarget: string;
  engines: string;
  cloudCliDefault: string;
  supportedOs: OsKey[];
  windowsWizard: string;
  windowsExe: string;
  windowsBat: string;
  macosPkg: string;
  macosBin: string;
  linuxBin: string;
  linuxDeb: string;
  linuxTar: string;
  unixSh: string;
  cliFlag: string;
}

export interface TutorialStep {
  heading: string;
  detail: string;
  command?: string;
  expectedOutput?: string;
  tip?: string;
}

export interface TutorialModule {
  id: string;
  number: string;
  category: "Setup" | "Data Planes" | "Orchestration" | "Gateway & UI" | "MCP & Scientific";
  title: string;
  duration: string;
  prerequisites?: string;
  summary: string;
  steps: TutorialStep[];
}

export interface SkhySensorAsset {
  id: string;
  name: string;
  tagline: string;
  category: string;
  imageUrl: string;
  fallbackUrl: string;
  details: string;
  rangeSpecs: { label: string; value: string }[];
  routedTaskApi: string;
}

export interface SkhyTamDeploymentProfile {
  id: string;
  label: string;
  host: string;
  engine: string;
  model: string;
  networkPolicy: string;
  latency: string;
  cliCommand: string;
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
    domains: [
      "Knowledge Graph Ontologies",
      "Technical Media",
      "Storyboarding",
      "Curriculum Synthesis",
    ],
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

export const HOT_SWAP_TARGETS: HotSwapTarget[] = [
  {
    id: "freetoken",
    label: "Local Workstation (MoE)",
    badge: "Workstation (Tier 2/3)",
    hosting: "Local Workstation · 24GB VRAM + Host RAM",
    engine: "FreeToken Hybrid CPU-GPU MoE",
    model: "Qwen/Qwen3.6-35B-A3B-NVFP4",
    tunnel: "Local Loopback (:1919)",
    latency: "~28ms TTFT",
    egressCost: "$0.00 / 1M tok (Zero Egress)",
    privacy: "100% Air-Gapped Local Hardware",
    cliCommand:
      "aimiddleware route swap --task code.review --host local --model Qwen/Qwen3.6-35B-A3B-NVFP4",
  },
  {
    id: "apple-mlx",
    label: "Apple Silicon (MLX)",
    badge: "Mac M1–M4 (Tier 4)",
    hosting: "MacBook Pro / Mac Studio · Unified Memory",
    engine: "Apple MLX + Metal Acceleration",
    model: "meta-llama/Llama-3.3-70B-Instruct",
    tunnel: "In-Memory Metal Buffer",
    latency: "~34ms TTFT",
    egressCost: "$0.00 / 1M tok (Zero Egress)",
    privacy: "100% On-Device Sovereign Inference",
    cliCommand:
      "aimiddleware route swap --task code.review --host apple-mlx --model meta-llama/Llama-3.3-70B-Instruct",
  },
  {
    id: "aws-bedrock",
    label: "Private Cloud VPC (Bedrock)",
    badge: "HIPAA / ITAR Dedicated",
    hosting: "AWS Private VPC / Dedicated Bedrock",
    engine: "AWS Bedrock Enterprise Gateway",
    model: "anthropic.claude-3-5-sonnet-20241022",
    tunnel: "Private Tailscale Mesh / VPC Endpoint",
    latency: "~110ms TTFT",
    egressCost: "Standard AWS Enterprise Contract",
    privacy: "Zero Data Retention (BAA Signed)",
    cliCommand:
      "aimiddleware route swap --task code.review --host aws-bedrock --model anthropic.claude-3-5-sonnet-20241022",
  },
  {
    id: "doubleword",
    label: "High-Throughput Cloud",
    badge: "Public AI Endpoint",
    hosting: "Cloud AI Infrastructure Cluster",
    engine: "Doubleword High-Throughput Serving",
    model: "deepseek-ai/DeepSeek-V4.1",
    tunnel: "TLS Public API (Quantum Vault Key)",
    latency: "~85ms TTFT",
    egressCost: "Lowest $/Mtok Scale Economics",
    privacy: "Encrypted TLS + PQC Vault Key Management",
    cliCommand:
      "aimiddleware route swap --task code.review --host doubleword --model deepseek-ai/DeepSeek-V4.1",
  },
  {
    id: "gcp-azure",
    label: "Datacenter Cluster (vLLM)",
    badge: "Multi-GPU H100 (Tier 5/6)",
    hosting: "GCP (a2-highgpu) / Azure (NC A100/H100)",
    engine: "vLLM / SGLang Distributed Worker",
    model: "meta-llama/Llama-3.3-70B-Instruct",
    tunnel: "Direct WireGuard / Tailscale Tunnel",
    latency: "~45ms TTFT",
    egressCost: "Dedicated Cloud GPU Hourly",
    privacy: "Enterprise Tenant VPC Isolation",
    cliCommand:
      "aimiddleware route swap --task code.review --host gcp-azure --model meta-llama/Llama-3.3-70B-Instruct",
  },
];

export const ARCHITECTURE_PLANES: ArchitecturePlane[] = [
  {
    id: "pipelines-recipes",
    layerNumber: 5,
    name: "Task Pipelines & Reusable Recipes",
    role: "Top Abstraction Layer · Long-Horizon Composition",
    port: ":8003 / CLI",
    packagePath: "packages/orchestrator & aimiddleware/recipes",
    cliCommand: "aimiddleware recipe run <name>",
    summary:
      "Highest abstraction layer: long-horizon workflows combining DataC hygiene, DataS streaming, and individual Tasks via NetworkX DiGraphs and LangGraph Yield-and-Sleep—decoupled from model versions.",
    highlights: [
      "Long-horizon LangGraph DAGs with Yield-and-Sleep and cryptographic HITL gates",
      "11 auto-discovered industry & modality recipes extending GenericE2ERecipe",
      "Zero pipeline edits required when underlying task models are hot-swapped",
    ],
    comingSoon: [
      "Interactive NetworkX DAG & TrustGraph Visual Explorer UI (v0.5.0)",
      "PostgreSQL/Supabase state migrations, OpenTelemetry tracing & RBAC (v1.0.0)",
    ],
  },
  {
    id: "data-planes",
    layerNumber: 4,
    name: "Data Collection (DataC), Data Streaming (DataS) & Knowledge Graph",
    role: "DataC (:8002), DataS (:8001) & TrustGraph (:8088)",
    port: ":8001 · :8002 · :8088",
    packagePath: "packages/datac & packages/datas",
    cliCommand: "datac-engine / datas-stream",
    summary:
      "DataC handles multi-source acquisition from folders/S3/web/RSS & OPML catalogs/PDFs, quarantines threats, runs feature engineering, and 5 context-window chunkers; DataS handles real-time data streaming via a circular ring buffer and wakes sleeping pipelines; Knowledge Graph builds ontology hypergraphs.",
    highlights: [
      "DataC (Data Collection): Folder/S3/RSS/OPML multi-source ingestion, malware quarantine, feature engineering & multi-modal chunkers",
      "DataS (Data Streaming): Circular telemetry ring buffer, live SSE egress & webhook wakeups",
      "Knowledge Graph: LLM ontology generation + local SQLite/JSON-LD storage",
    ],
    comingSoon: [
      "DataS Background MQTT Broker Subscriber for skhy/sensors/# (v0.3.0)",
      "Per-package unit/integration test suites for DataC & DataS (v0.3.0)",
    ],
  },
  {
    id: "task-routing",
    layerNumber: 3,
    name: "Tasks & Dynamic Task Routing",
    role: "Model-Agnostic Contract · AI Gateway (:8000)",
    port: ":8000",
    packagePath: "packages/vidur/router.py & task_pipeline.py",
    cliCommand: "aimiddleware tasks / auto_route",
    summary:
      "Decouples stable Task APIs from specific models. Swap any task to a newer local or cloud model anytime via routing rules without rewriting Task Pipeline jobs.",
    highlights: [
      "1-to-1 Task-to-Model routing & 1-to-many multi-model pipeline orchestration",
      "Hot-swap models via set_default_route / auto_route with zero pipeline downtime",
      "VRAM Guard + Hybrid Post-Quantum Vault (ML-KEM-768 + AES-256-GCM)",
    ],
    comingSoon: ["Multi-Node Distributed Vidur/FreeToken Clustering & Auto-Failover (v1.0.0)"],
  },
  {
    id: "inference-engines",
    layerNumber: 2,
    name: "Inference Engines & Cloud AI Endpoints",
    role: "Multi-Engine Execution Layer",
    port: ":1919 / HTTPS",
    packagePath: "FreeToken-main & vidur/providers.py",
    cliCommand: "aimiddleware ft / aimiddleware onboard",
    summary:
      "Unified execution across self-hosted local/edge/datacenter inference engines and external high-throughput cloud AI endpoints like Doubleword, Anthropic, OpenAI, Gemini, and Bedrock.",
    highlights: [
      "Local/Edge Engines: FreeToken MoE (:1919), llama.cpp, OpenVINO, ONNX, Apple MLX, vLLM, SGLang",
      "Cloud AI Endpoints: Doubleword (api.doubleword.ai), Anthropic, OpenAI, Gemini, AWS Bedrock, HF",
      "Normalized OpenAI/Anthropic-compatible request/response & 2026 ROI tracking",
    ],
    comingSoon: [
      "Streaming CLI Chat token UX polish & automatic warm-up fallback indicators (v0.5.0)",
    ],
  },
  {
    id: "hosting-tunnels",
    layerNumber: 1,
    name: "Hosting Plane & Network Tunnels",
    role: "Local Hardware or Multi-Cloud + Public/Private Tunnel",
    port: "Local / VPC / Tunnel",
    packagePath: "packages/vidur/cloud & hardware_tiers.py",
    cliCommand: "aimiddleware hosts list / cloud deploy",
    summary:
      "Deploy anywhere from Tier 0A–6 local machines to multi-cloud GPUs across AWS, GCP, and Azure—choosing between Direct Public endpoints or Private Tunnel connectivity.",
    highlights: [
      "Local Hosting: CPU laptops, Edge GPUs, Apple Silicon M1–M4, and multi-GPU workstations",
      "Multi-Cloud Catalog & SSH: AWS (EC2), GCP (GCE), Azure (NC/T4 VMs), Lambda, RunPod, DigitalOcean",
      "Cloud Tunnels: Direct Public IP/Allowlist & Zero-Trust Tailscale Mesh",
    ],
    comingSoon: [
      "WireGuard / AWS PrivateLink / Cloudflare Private Tunnel drivers (Roadmap)",
      "Containerized Docker Compose stack profiles for cloud & local hosts (v0.4.0)",
    ],
  },
];

const GITHUB_RELEASES_BASE =
  "https://github.com/skhy-ai/ai-middleware/releases/download/v0.2.0";
const GITHUB_LFS_CLI_BASE =
  "https://media.githubusercontent.com/media/skhy-ai/ai-middleware-landing-page/main/public/downloads/cli";

// Latest rebuilt v0.2.0 installer availability per tier/OS (post Actions rebuild
// + landing transfer). Download buttons are enabled only where this is true;
// Linux tier1/2-3/5-6 packages exceed the 2GB Release/LFS single-file limit and
// are still being rebuilt as split parts, so they stay disabled until then.
export const LATEST_INSTALLER_AVAILABILITY: Record<
  InstallerTier["id"],
  Record<OsKey, boolean>
> = {
  core: { windows: true, linux: true, macos: true },
  "tier0-cpu": { windows: true, linux: true, macos: true },
  "tier1-edge-gpu": { windows: true, linux: false, macos: false },
  "tier2-3-freetoken": { windows: true, linux: false, macos: false },
  "tier4-apple-mlx": { windows: false, linux: false, macos: true },
  "tier5-6-datacenter": { windows: true, linux: false, macos: false },
};

export function isLatestInstallerAvailable(tierId: InstallerTier["id"], os: OsKey): boolean {
  return LATEST_INSTALLER_AVAILABILITY[tierId][os];
}

export const OS_TIERS: Record<OsKey, InstallerTier["id"][]> = {
  windows: ["core", "tier0-cpu", "tier1-edge-gpu", "tier2-3-freetoken", "tier5-6-datacenter"],
  macos: ["core", "tier0-cpu", "tier4-apple-mlx"],
  linux: ["core", "tier0-cpu", "tier1-edge-gpu", "tier2-3-freetoken", "tier5-6-datacenter"],
};

export const INSTALLER_TIERS: InstallerTier[] = [
  {
    id: "core",
    name: "Core Bundle",
    sizingBadge: "Control Plane · Multi-Cloud",
    hardwareTarget: "Any OS · Control Plane + Feature Engineering (no heavy ML engine)",
    engines: "AI Gateway, DataC, DataS, Orchestrator, NetworkX, NumPy/SciPy/Pandas",
    cloudCliDefault: "aws,gcp,azure,do",
    supportedOs: ["windows", "linux", "macos"],
    windowsWizard: `${GITHUB_RELEASES_BASE}/aimiddleware-core-cli-setup-x64-0.2.0.exe`,
    windowsExe: `${GITHUB_RELEASES_BASE}/aimiddleware.exe`,
    windowsBat: "/downloads/tiers/core/install_core.bat",
    macosPkg: `${GITHUB_RELEASES_BASE}/aimiddleware-core-macos-arm64-0.2.0.pkg`,
    macosBin: `${GITHUB_RELEASES_BASE}/aimiddleware-macos-arm64`,
    linuxBin: `${GITHUB_RELEASES_BASE}/aimiddleware-linux-x86_64`,
    linuxDeb: `${GITHUB_RELEASES_BASE}/aimiddleware-core-linux-amd64-0.2.0.deb`,
    linuxTar: `${GITHUB_RELEASES_BASE}/aimiddleware-core-linux-x86_64-0.2.0.tar.gz`,
    unixSh: "/downloads/tiers/core/install_core.sh",
    cliFlag: "--bundle core --network-mode model-download-only --cloud-clis aws,gcp,azure,do",
  },
  {
    id: "tier0-cpu",
    name: "Tier 0 · CPU-Only",
    sizingBadge: "<20B · 16–128GB RAM",
    hardwareTarget: "Tier 0A/0B/0C · Laptops & Workstations without discrete GPU",
    engines: "llama.cpp, OpenVINO (opt-in), ONNX Runtime",
    cloudCliDefault: "optional",
    supportedOs: ["windows", "linux", "macos"],
    windowsWizard: `${GITHUB_RELEASES_BASE}/aimiddleware-tier0-cpu-cli-setup-x64-0.2.0.exe`,
    windowsExe: `${GITHUB_LFS_CLI_BASE}/tier0-cpu/aimiddleware-tier0-cpu.exe`,
    windowsBat: "/downloads/tiers/tier0-cpu/install_tier0-cpu.bat",
    macosPkg: `${GITHUB_RELEASES_BASE}/aimiddleware-tier0-cpu-macos-arm64-0.2.0.pkg`,
    macosBin: `${GITHUB_LFS_CLI_BASE}/tier0-cpu/aimiddleware-tier0-cpu-macos-arm64`,
    linuxBin: `${GITHUB_LFS_CLI_BASE}/tier0-cpu/aimiddleware-tier0-cpu-linux-x86_64`,
    linuxDeb: `${GITHUB_RELEASES_BASE}/aimiddleware-tier0-cpu-linux-amd64-0.2.0.deb`,
    linuxTar: `${GITHUB_RELEASES_BASE}/aimiddleware-tier0-cpu-linux-x86_64-0.2.0.tar.gz`,
    unixSh: "/downloads/tiers/tier0-cpu/install_tier0-cpu.sh",
    cliFlag: "--bundle tier0-cpu --network-mode model-download-only",
  },
  {
    id: "tier1-edge-gpu",
    name: "Tier 1 · Edge GPU (8GB)",
    sizingBadge: "<20B · 8GB VRAM",
    hardwareTarget: "Tier 1A/1B · Entry & Legacy 8GB VRAM GPUs",
    engines: "FreeToken MoE + Faster-Whisper + Torch CUDA",
    cloudCliDefault: "optional",
    supportedOs: ["windows", "linux"],
    windowsWizard: `${GITHUB_RELEASES_BASE}/aimiddleware-tier1-edge-gpu-cli-setup-x64-0.2.0.exe`,
    windowsExe: `${GITHUB_LFS_CLI_BASE}/tier1-edge-gpu/aimiddleware-tier1-edge-gpu.exe`,
    windowsBat: "/downloads/tiers/tier1-edge-gpu/install_tier1-edge-gpu.bat",
    macosPkg: `${GITHUB_RELEASES_BASE}/aimiddleware-core-macos-arm64-0.2.0.pkg`,
    macosBin: `${GITHUB_RELEASES_BASE}/aimiddleware-macos-arm64`,
    linuxBin: `${GITHUB_LFS_CLI_BASE}/tier1-edge-gpu/aimiddleware-tier1-edge-gpu-linux-x86_64`,
    linuxDeb: `${GITHUB_RELEASES_BASE}/aimiddleware-tier1-edge-gpu-linux-amd64-0.2.0.deb`,
    linuxTar: `${GITHUB_RELEASES_BASE}/aimiddleware-tier1-edge-gpu-linux-x86_64-0.2.0.tar.gz`,
    unixSh: "/downloads/tiers/tier1-edge-gpu/install_tier1-edge-gpu.sh",
    cliFlag: "--bundle tier1-edge-gpu --network-mode model-download-only",
  },
  {
    id: "tier2-3-freetoken",
    name: "Tier 2/3 · FreeToken Powerhouse",
    sizingBadge: "20B–320B MoE · 16–32GB+ VRAM",
    hardwareTarget: "16GB–32GB+ GPU + 64GB–192GB Host RAM",
    engines: "FreeToken Hybrid CPU-GPU MoE (q* policy + LRU cache)",
    cloudCliDefault: "optional",
    supportedOs: ["windows", "linux"],
    windowsWizard: `${GITHUB_RELEASES_BASE}/aimiddleware-tier2-3-freetoken-cli-setup-x64-0.2.0.exe`,
    windowsExe: `${GITHUB_LFS_CLI_BASE}/tier2-3-freetoken/aimiddleware-tier2-3-freetoken.exe`,
    windowsBat: "/downloads/tiers/tier2-3-freetoken/install_tier2-3-freetoken.bat",
    macosPkg: `${GITHUB_RELEASES_BASE}/aimiddleware-tier4-apple-mlx-macos-arm64-0.2.0.pkg`,
    macosBin: `${GITHUB_LFS_CLI_BASE}/tier4-apple-mlx/aimiddleware-tier4-apple-mlx-macos-arm64`,
    linuxBin: `${GITHUB_LFS_CLI_BASE}/tier2-3-freetoken/aimiddleware-tier2-3-freetoken-linux-x86_64`,
    linuxDeb: `${GITHUB_RELEASES_BASE}/aimiddleware-tier2-3-freetoken-linux-amd64-0.2.0.deb`,
    linuxTar: `${GITHUB_RELEASES_BASE}/aimiddleware-tier2-3-freetoken-linux-x86_64-0.2.0.tar.gz`,
    unixSh: "/downloads/tiers/tier2-3-freetoken/install_tier2-3-freetoken.sh",
    cliFlag: "--bundle tier2-3-freetoken --network-mode model-download-only",
  },
  {
    id: "tier4-apple-mlx",
    name: "Tier 4 · Apple Silicon MLX",
    sizingBadge: "80B–320B MoE · M1–M4 Unified",
    hardwareTarget: "Apple M1/M2/M3/M4 Unified Memory",
    engines: "Apple MLX + mlx-lm + Metal acceleration",
    cloudCliDefault: "optional",
    supportedOs: ["macos"],
    windowsWizard: `${GITHUB_RELEASES_BASE}/aimiddleware-core-cli-setup-x64-0.2.0.exe`,
    windowsExe: `${GITHUB_LFS_CLI_BASE}/tier4-apple-mlx/aimiddleware-tier4-apple-mlx.exe`,
    windowsBat: "/downloads/tiers/tier4-apple-mlx/install_tier4-apple-mlx.bat",
    macosPkg: `${GITHUB_RELEASES_BASE}/aimiddleware-tier4-apple-mlx-macos-arm64-0.2.0.pkg`,
    macosBin: `${GITHUB_LFS_CLI_BASE}/tier4-apple-mlx/aimiddleware-tier4-apple-mlx-macos-arm64`,
    linuxBin: `${GITHUB_RELEASES_BASE}/aimiddleware-linux-x86_64`,
    linuxDeb: `${GITHUB_RELEASES_BASE}/aimiddleware-core-linux-amd64-0.2.0.deb`,
    linuxTar: `${GITHUB_RELEASES_BASE}/aimiddleware-core-linux-x86_64-0.2.0.tar.gz`,
    unixSh: "/downloads/tiers/tier4-apple-mlx/install_tier4-apple-mlx.sh",
    cliFlag: "--bundle tier4-apple-mlx --network-mode model-download-only",
  },
  {
    id: "tier5-6-datacenter",
    name: "Tier 5/6 · Datacenter & Multi-GPU",
    sizingBadge: "480B–753B MoE · Multi-GPU / Cloud",
    hardwareTarget: "RTX PRO 6000 / H100 / H200 / B200 Clusters",
    engines: "FreeToken / vLLM / SGLang high-throughput serving",
    cloudCliDefault: "aws,gcp,azure,do",
    supportedOs: ["windows", "linux"],
    windowsWizard: `${GITHUB_RELEASES_BASE}/aimiddleware-tier5-6-datacenter-cli-setup-x64-0.2.0.exe`,
    windowsExe: `${GITHUB_LFS_CLI_BASE}/tier5-6-datacenter/aimiddleware-tier5-6-datacenter.exe`,
    windowsBat: "/downloads/tiers/tier5-6-datacenter/install_tier5-6-datacenter.bat",
    macosPkg: `${GITHUB_RELEASES_BASE}/aimiddleware-core-macos-arm64-0.2.0.pkg`,
    macosBin: `${GITHUB_RELEASES_BASE}/aimiddleware-macos-arm64`,
    linuxBin: `${GITHUB_LFS_CLI_BASE}/tier5-6-datacenter/aimiddleware-tier5-6-datacenter-linux-x86_64`,
    linuxDeb: `${GITHUB_RELEASES_BASE}/aimiddleware-tier5-6-datacenter-linux-amd64-0.2.0.deb`,
    linuxTar: `${GITHUB_RELEASES_BASE}/aimiddleware-tier5-6-datacenter-linux-x86_64-0.2.0.tar.gz`,
    unixSh: "/downloads/tiers/tier5-6-datacenter/install_tier5-6-datacenter.sh",
    cliFlag: "--bundle tier5-6-datacenter --network-mode model-download-only --cloud-clis aws,gcp,azure,do",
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
    note: "Standalone x86_64 binaries, .deb/.tar.gz packages, and isolated .venv installer.",
  },
  macos: {
    label: "macOS (Apple Silicon / Intel)",
    installerScript: "/downloads/scripts/install_macos.sh",
    quickCommand: "bash install_macos.sh",
    note: "Standalone arm64 binaries, .pkg installers, and Apple MLX acceleration via tier4-apple-mlx.",
  },
} as const;

export const TUTORIAL_MODULES: TutorialModule[] = [
  {
    id: "quickstart",
    number: "01",
    category: "Setup",
    title: "CLI Quickstart, Onboarding & Post-Quantum Vault",
    duration: "7 min",
    prerequisites: "Python 3.10–3.12 or standalone tier executable",
    summary:
      "Install the tiered aimiddleware CLI, configure LLM providers & cloud accounts, and seal credentials in the Hybrid Post-Quantum Vault.",
    steps: [
      {
        heading: "1. Install from public dist wheel or standalone executable",
        detail:
          "Download the pre-built wheel or tier-specific executable from the Installers section. Running aimiddleware with no arguments opens the Interactive Command Center: five grouped hubs (quickstart/chat/recipes, models, tasks/vault, diagnostics, advanced setup). On an interactive terminal it auto-starts the background daemons (:8000–:8003) on launch; press [b] in any submenu to go back, [0] to exit.",
        command: "pip install ai_middleware-0.2.0-py3-none-any.whl && aimiddleware",
        expectedOutput: `=======================================================
  AI MIDDLEWARE - INTERACTIVE COMMAND CENTER
=======================================================
  [1] Quickstart Model -> Chat & Recipes (Simplest Start)
  [2] Models, Paths & Cache Cleanup (Search / Delete / HF Cache)
  [3] Tasks, Routing, Projects & Quantum Vault
  [4] Daemons, Status & Diagnostics (Health / Scan Missing APIs / Logs)
  [5] Advanced Setup & Infrastructure (Onboard / Cloud / MCP / Firewall / CLI)
  [0] Exit
-------------------------------------------------------
Select option [0-5]:`,
        tip: "On Windows, double-clicking aimiddleware.exe launches the same interactive menu without activating a virtualenv.",
      },
      {
        heading: "2. Run the interactive onboarding wizard",
        detail:
          "The wizard first detects your hardware tier and prints why it recommends that bundle/engine (plus the recommended local chat model; CPU-only machines are offered OpenVINO conversion). You then pick a workload pattern (interactive vs async/batch — async recommends Doubleword), multi-select LLM services in Step 1/3 (comma-separated numbers, 'b' skips), cloud accounts in Step 2/3, and a database in Step 3/3. Credentials are sealed in the Hybrid Post-Quantum Vault and provider models are synced into the registry. Re-run any time via Hub [5] → [1] to reconfigure.",
        command: "aimiddleware onboard",
        expectedOutput: `[HARDWARE TIER] Tier 2 - 16GB VRAM + 64GB RAM workstation
  Why:              Dedicated GPU + host RAM headroom for hybrid MoE inference
  Primary Engine:   FreeToken MoE
  Tier Bundle:      --bundle tier2-3-freetoken
  Recommended Chat: Qwen/Qwen3.6-35B-A3B-NVFP4

[Step 1/3] Select AI / LLM Services you use (comma-separated, e.g. 1,3 or 'b' to skip):
✓ Provider models registered into model_specs
✓ Credentials encrypted in .ai_middleware.pqc.vault
✓ Database configured (sqlite local / postgresql / supabase)`,
      },
      {
        heading: "3. Inspect hardware tier & seal credentials",
        detail:
          "Verify live CPU, RAM, VRAM pool ratio, and service ports (:8000–:8003), then seal secrets with ML-KEM-768 + X25519 + AES-256-GCM.",
        command: "aimiddleware status && aimiddleware vault seal",
        expectedOutput: `=======================================================
  AI MIDDLEWARE COMMAND CENTER - SYSTEM TELEMETRY
=======================================================
  CPU Load:            24.5% (8 cores)
  System RAM:          14.20 / 64.0 GB (22.2%)
  Dynamic VRAM Pool:   0.50 / 16.00 GB (3.1%)
  FreeToken Total Mem: 38.40 GB (VRAM + Available RAM)
-------------------------------------------------------
  MICROSERVICES TOPOLOGY & HEALTH
-------------------------------------------------------
  :8000  🟢 [ONLINE]   Vidur AI Execution Gateway                 (18.2 ms)
  :8001  🟢 [ONLINE]   DataS Telemetry & Streaming Engine         (12.4 ms)
  :8002  🟢 [ONLINE]   DataC Acquisition & Hygiene Engine         (11.8 ms)
  :8003  🟢 [ONLINE]   aimiddleware Orchestrator Control Plane    (4.1 ms)
-------------------------------------------------------
  CONFIGURED KEYS, CLOUD & QUANTUM VAULT
-------------------------------------------------------
  🟢 [CONFIGURED] anthropic          (anthropic_onboard)
  🟢 [CONFIGURED] doubleword         (doubleword-default)
  🟢 [UNLOCKED]     Quantum Vault (ML-KEM-768-Hybrid-SHA3 + X25519 + AES-256-GCM)
=======================================================
{
  "sealed": true,
  "algorithm": "ML-KEM-768-Hybrid-SHA3 + X25519 + AES-256-GCM",
  "vault_file": ".ai_middleware.pqc.vault"
}`,
      },
      {
        heading: "4. Tour the five hubs (where everything lives)",
        detail:
          "Every interactive flow is one of five hubs — learn this map once and you never hunt for a command again. Type [b] (or back / 0) at any submenu prompt to return to the previous menu, and Invalid option: ... simply re-asks. Hub [5] → [6] also offers a raw subcommand prompt (aimiddleware> ...) where any one-shot CLI command can be typed inside the wizard.",
        command: "aimiddleware  # choose [1]-[5], then press b to go back",
        expectedOutput: `[1] Quickstart: load local model & chat · interactive chat · run recipe · create recipe
[2] Models: list registered · search/download/host · inspect paths & HF cache · delete model · test health
[3] Tasks (list/add/edit/delete/DAG graph) · saved projects · Quantum Vault (lock/unlock/inspect/reveal/keys)
[4] Diagnostics: system status & plane health · stop/restart daemons · scan missing APIs · CLI interaction logs
[5] Advanced: onboarding wizard · cloud options · MCP & Skills gateway · network/firewall · install to PATH · raw subcommand`,
        tip: "New to the CLI? Start at Hub [1] → [1] Quickstart (loads a local model and opens chat) — see Module 08 for the equivalent one-shot subcommands if you prefer scripting.",
      },
    ],
  },
  {
    id: "datac-collection",
    number: "02",
    category: "Data Planes",
    title: "DataC (Data Collection): Buckets, Quarantine & Chunking",
    duration: "6 min",
    prerequisites: "Module 01 completed",
    summary:
      "Collect documents from local folders, S3 buckets, web URLs, RSS feeds & OPML catalogs, and PDFs through DataC's heuristic malware quarantine, feature engineering, and 5 context-window chunkers.",
    steps: [
      {
        heading: "1. List DataC buckets & inspect chunking strategies",
        detail:
          "DataC organizes collected sources into isolated buckets under data/buckets/<bucket>/ and provides 5 context-window chunkers for clean RAG staging.",
        command: "aimiddleware datac buckets && aimiddleware datac strategies",
        expectedOutput: `{
  "buckets": [
    {
      "name": "default",
      "type": "local_bucket",
      "path": "data/buckets/default",
      "file_count": 0,
      "total_bytes": 0
    },
    {
      "name": "medical_rag",
      "type": "local_bucket",
      "path": "data/buckets/medical_rag",
      "file_count": 12,
      "total_bytes": 482910
    }
  ]
}
{
  "strategies": [
    { "id": "recursive_character", "name": "Recursive Character" },
    { "id": "markdown_structure", "name": "Markdown Structure" },
    { "id": "semantic_similarity", "name": "Semantic Similarity" },
    { "id": "sentence_window", "name": "Sentence Window" },
    { "id": "fixed_token", "name": "Fixed Token" }
  ],
  "recommended_params": {
    "context_window": 8192,
    "chunk_size_tokens": 655,
    "chunk_size_chars": 2620,
    "chunk_overlap_chars": 314
  }
}`,
      },
      {
        heading: "2. Ingest a folder or S3 bucket through quarantine",
        detail:
          "Every collected file is scanned by DataC's heuristic malware analyzer before promotion into ingestion_ready/ and vector indexing.",
        command: "aimiddleware datac ingest-folder ./clinical_pdfs --bucket medical_rag",
        expectedOutput: `{
  "bucket": "medical_rag",
  "scanned": 12,
  "accepted": 11,
  "quarantined": 1,
  "ingestion_ready_dir": "data/ingestion_ready",
  "quarantine_dir": "data/quarantine"
}`,
        tip: "Quarantined files never reach your vector store or LLM context window unless explicitly triaged.",
      },
      {
        heading: "3. Triage quarantined items & build Knowledge Graph",
        detail:
          "Inspect or purge quarantined artifacts, then generate an LLM ontology and TrustGraph Knowledge Graph from clean chunks.",
        command:
          "aimiddleware datac quarantine && aimiddleware knowledge build --bucket medical_rag",
        expectedOutput: `{
  "quarantined_files": [
    { "file": "suspicious_macro.pdf", "reason": "embedded_script_heuristic" }
  ]
}
{
  "status": "built",
  "kg_path": "data/knowledge_graphs/kg_medical_rag.jsonld",
  "ontology_path": "data/knowledge_graphs/kg_medical_rag_ontology.json"
}`,
      },
    ],
  },
  {
    id: "datas-streaming",
    number: "03",
    category: "Data Planes",
    title: "DataS (Data Streaming): Ring Buffer, SSE & Webhooks",
    duration: "6 min",
    prerequisites: "Module 01 completed",
    summary:
      "Stream real-time IoT, ROS2, acoustic, and RF telemetry through DataS (:8001) to drive live UI updates and wake sleeping Orchestrator DAGs.",
    steps: [
      {
        heading: "1. Check DataS ring buffer & stream status",
        detail:
          "DataS maintains a high-speed circular ring buffer over HTTP and MQTT ingress so sensor bursts never overwhelm downstream inference.",
        command: "aimiddleware stream status",
        expectedOutput: `{
  "status": "healthy",
  "buffer_capacity": 5000,
  "buffer_current_size": 0,
  "total_packets_received": 0,
  "active_sse_subscribers": 0,
  "webhooks_count": 1,
  "last_packet": null
}`,
      },
      {
        heading: "2. Register a webhook trigger for sleeping missions",
        detail:
          "Connect DataS alert thresholds to the Orchestrator (:8003) so sleeping Yield-and-Sleep missions wake automatically with zero polling.",
        command:
          "aimiddleware stream connect --topic acoustic_anomaly --webhook http://127.0.0.1:8003/api/v1/events/webhook",
        expectedOutput: `{
  "status": "connected",
  "topic": "acoustic_anomaly",
  "webhook_url": "http://127.0.0.1:8003/api/v1/events/webhook"
}`,
      },
      {
        heading: "3. Simulate live telemetry packets",
        detail:
          "Test end-to-end streaming, SSE dashboard updates, and automated mission wakeup using simulated telemetry payloads.",
        command: "aimiddleware stream simulate --modality acoustic --count 5",
        expectedOutput: `{
  "dispatched": 5,
  "modality": "acoustic",
  "buffer_current_size": 5,
  "webhooks_triggered": 1
}`,
      },
    ],
  },
  {
    id: "recipes-pipelines",
    number: "04",
    category: "Orchestration",
    title: "Reusable Recipes & NetworkX Task Pipelines",
    duration: "8 min",
    prerequisites: "Modules 01–02",
    summary:
      "Execute any of the 11 auto-discovered industry & modality recipes, generate custom recipes, and inspect NetworkX dependency DAGs.",
    steps: [
      {
        heading: "1. List and run a built-in industry recipe",
        detail:
          "Recipes are reusable templates in scripts/recipes/. Each run creates an isolated project in projects/<id>/project.json with a unique Step 0 Project Name.",
        command: "aimiddleware recipe list && aimiddleware recipe run scientific_discovery",
        expectedOutput: `Available Recipes (11 discovered in scripts/recipes/):
  * generic_e2e              [multimodal] - Generic reusable E2E workflow...
  * acoustic_surveillance    [acoustic -> extends generic_e2e] - Acoustic MQTT/WAV surveillance...
  * aerospace_astrodynamics  [rf -> extends generic_e2e] - TLE ephemeris & telemetry ingest...
  * engineering_cyber        [code -> extends generic_e2e] - Code/CVE corpus quarantine...
  * fintech_enterprise       [text -> extends generic_e2e] - Ledger/compliance ingestion...
  * knowledge_media          [vision -> extends generic_e2e] - Curriculum/media bucket ingestion...
  * rf_signal_intel          [rf_spectrum -> extends generic_e2e] - RF I/Q stream ingestion...
  * scientific_discovery     [text -> extends generic_e2e] - Literature/molecular corpus ingestion...
  * scientific_rag           [text -> extends generic_e2e] - PDF/Markdown hygiene & quarantine...
  * spatial_edge             [spatial -> extends generic_e2e] - Edge sensor fusion...
  * vision_inspection        [vision -> extends generic_e2e] - Spatial vision folder ingestion...

[Step 0] Project Name [scientific_discovery_run]: clinical_docking_alpha
✓ Saved isolated project -> projects/proj_7a31c9/project.json`,
      },
      {
        heading: "2. Create a custom recipe or bucket pipeline",
        detail:
          "Use the interactive recipe generator or turn a DataC collection bucket directly into a callable AI Gateway Task Pipeline endpoint.",
        command:
          "aimiddleware recipe create && aimiddleware pipeline from-bucket --name clinical_rag --bucket medical_rag",
        expectedOutput: `[SUCCESS] Generated recipe -> scripts/recipes/custom_triage.py
{
  "pipeline_id": "clinical_rag",
  "bucket": "medical_rag",
  "endpoint": "/api/v2/pipelines/clinical_rag/run"
}`,
      },
      {
        heading: "3. Inspect the NetworkX DAG execution graph",
        detail:
          "View task dependencies and verify sequential vs. parallel execution mode under single-GPU VRAM constraints.",
        command: "aimiddleware pipeline-graph clinical_rag",
        expectedOutput: `{
  "task_id": "clinical_rag",
  "name": "clinical_rag",
  "is_dag": true,
  "execution_mode": "sequential",
  "topological_order": ["datac_collect", "chunk_context", "clinical_rag_infer"],
  "nodes": [
    { "id": "datac_collect", "model": "auto-routed", "order": 0 },
    { "id": "chunk_context", "model": "auto-routed", "order": 1 },
    { "id": "clinical_rag_infer", "model": "Qwen/Qwen3.6-35B-A3B-NVFP4", "order": 2 }
  ],
  "ascii_graph": "Pipeline DAG: clinical_rag [SEQUENTIAL]\\n  ● [datac_collect] ...\\n  └─▶ [clinical_rag_infer]"
}`,
      },
    ],
  },
  {
    id: "ai-gateway-chat",
    number: "05",
    category: "Gateway & UI",
    title: "AI Gateway, FreeToken MoE & Interactive Chat",
    duration: "6 min",
    prerequisites: "Module 01 completed",
    summary:
      "Search both Hugging Face Hub and validated cloud providers, check local RAM/VRAM feasibility, and chat with downloaded models on demand.",
    steps: [
      {
        heading: "1. Search unified model catalog & check local compute",
        detail:
          "AI Gateway (formerly Vidur) combines Hugging Face weights with validated provider specs and evaluates FreeToken hybrid feasibility.",
        command:
          "aimiddleware models search qwen && aimiddleware models check-compute Qwen/Qwen3-32B",
        expectedOutput: `[Catalog] Qwen/Qwen3.6-35B-A3B-NVFP4 (provider=freetoken)
[HF Hub]  Qwen/Qwen2.5-Coder-1.5B-Instruct (3.1 GB)
{
  "model_id": "Qwen/Qwen3-32B",
  "local_feasible": true,
  "recommended_engine": "freetoken"
}`,
      },
      {
        heading: "2. Launch API-driven Intelligence Hub CLI chat",
        detail:
          "Start an interactive Intelligence Hub session synced with Vidur (:8000) and Desktop Studio. Use /sessions, /models, /skills, and /mcp slash commands right inside the terminal.",
        command: "aimiddleware chat",
        expectedOutput: `=======================================================
  AI MIDDLEWARE - INTELLIGENCE COMMAND HUB (CLI)
=======================================================
  Saved Sessions (shared with Desktop UI):
    [1] Aerospace Lab Run (chat_1796071001, 4 msgs)
Hub Ready | session=chat_1796071001 | model=Qwen/Qwen3.6-35B-A3B-NVFP4
Skills=['mattpocock/grill-me'] | MCP Servers=1 | Tools=7
you> Summarize DataC quarantine policy
ai> DataC isolates untrusted files in data/quarantine/ before chunking...`,
      },
      {
        heading: "3. Manage task-to-model routing & CPU OpenVINO",
        detail:
          "Reassign any task to a local or cloud model without touching pipeline code, or toggle CPU-only OpenVINO auto-conversion for Tier 0 workstations.",
        command:
          "aimiddleware tasks edit my_task --model claude-sonnet-5-5 && aimiddleware openvino --enable",
        expectedOutput: `{
  "task": "my_task",
  "routed_model": "claude-sonnet-5-5",
  "updated": true
}
{
  "tier_id": "Tier 0B",
  "bundle_extra": "tier0-cpu",
  "openvino_eligible": true,
  "openvino_auto_convert": true
}`,
      },
      {
        heading: "4. Drive chat with slash commands (full cheat sheet)",
        detail:
          "Inside interactive chat every action is a slash command — type /help any time to print this exact list. Sessions persist server-side (Vidur :8000) and are shared with Desktop Studio, so /load in the terminal and the same conversation in the UI stay in sync. Attach skills per session with /skill add, connect MCP servers with /mcp, and inspect the last turn's raw tool JSON with /traces.",
        command: "aimiddleware chat  # then type: /help",
        expectedOutput: `Intelligence Hub Slash Commands:
  /sessions                 List persistent chat sessions
  /new [title]              Create and switch to a new session
  /load <id_or_index>       Load an existing session & print recent history
  /rename <title>           Rename the active session
  /delete <id>              Delete a session
  /models                   List available models from /api/v2/models
  /model <id_or_index>      Switch active model
  /skills [query]           List/search Agentic Skills & active session skills
  /skill add <slug>         Attach a skill to the active session
  /skill remove <slug>      Detach a skill from the active session
  /skill install <slug>     Install a skill into the registry
  /mcp                      Show connected MCP servers & tools
  /mcp catalog [query]      Browse MCP server directory
  /mcp connect <id>         Connect a catalog MCP server
  /mcp disconnect <name>    Disconnect an MCP server
  /mcp tools                List discovered MCP tools
  /mcp call <srv> <tool> [json]  Execute an MCP tool directly
  /traces                   Show tool execution traces from last turn
  /exit | b                 Return to menu`,
        tip: "Your prompt is `you>` in CLI chat; Desktop Studio shows the same conversation with `ai>` replies. Unknown slash commands print a hint instead of crashing — `/help` is always the fastest recovery.",
      },
    ],
  },
  {
    id: "full-stack-studio",
    number: "06",
    category: "Gateway & UI",
    title: "Full-Stack Launch & Desktop Studio Cockpit",
    duration: "5 min",
    prerequisites: "Node.js 18+ and Python 3.10+",
    summary:
      "Start all 4 backend microservices (:8000–:8003) and connect the Operational Cockpit in browser or native Electron mode.",
    steps: [
      {
        heading: "1. Launch backend microservices + Operational Cockpit",
        detail:
          "Starts AI Gateway (:8000), DataS (:8001), DataC (:8002), and Orchestrator (:8003) alongside the React 19 cockpit on :5173.",
        command: "python start_aimiddleware.py --all --with-ui",
        expectedOutput: `[START] Vidur AI Execution Gateway on http://127.0.0.1:8000
[START] DataS Telemetry & Streaming on http://127.0.0.1:8001
[START] DataC Acquisition & Hygiene on http://127.0.0.1:8002
[START] Orchestrator Control Plane on http://127.0.0.1:8003
[START] Desktop Studio Cockpit -> http://localhost:5173`,
      },
      {
        heading: "2. Or launch as a native Electron Desktop window",
        detail:
          "Auto-probes running local daemons and provides live GPU/VRAM telemetry, Knowledge Graph viewer, and HITL mission approvals.",
        command: "python start_aimiddleware.py --all --with-app",
        expectedOutput: `[START] Backend services active (:8000–:8003)
[ELECTRON] Desktop Studio Cockpit attached to active daemons`,
      },
      {
        heading: "3. Verify persistent daemons & port shifting",
        detail:
          "Active ports are persisted in .aimiddleware_daemons.json so CLI and Desktop UI stay synchronized across restarts.",
        command: "aimiddleware serve --with-ui",
        expectedOutput: `[DAEMONS] Active ports persisted in .aimiddleware_daemons.json (:8000–:8003)
[UI] Operational Cockpit running on http://localhost:5173`,
      },
    ],
  },
  {
    id: "mcp-scientific-chat",
    number: "07",
    category: "MCP & Scientific",
    title: "Invoking MCP from Chat: Offline Scientific & Engineering Vidur",
    duration: "8 min",
    prerequisites: "Module 01 & Module 05",
    summary:
      "Connect the built-in air-gapped Scientific & Engineering MCP server (aimiddleware-science-eng), attach Agentic Skills, and run verified orbital kinematics, FFT vibration, and stoichiometry tool calls directly from CLI chat and Desktop Studio.",
    steps: [
      {
        heading: "1. Browse the MCP catalog & connect offline Scientific Vidur",
        detail:
          "AI Middleware bundles `aimiddleware-science-eng` (`vidur.science_mcp_server`) for zero-key, air-gapped math, unit conversions, linear algebra, signal FFT, orbital mechanics, chemical stoichiometry, and regression alongside 25+ engineering/scientific catalog servers.",
        command:
          "aimiddleware mcp catalog --search science && aimiddleware mcp connect aimiddleware-science-eng && aimiddleware mcp tools",
        expectedOutput: `MCP Server Catalog (1 matching):
  * aimiddleware-science-eng  [Scientific & Math / Engineering Compute] (stdio)
    Tools: evaluate_math_expr, convert_units, solve_linear_system, signal_fft_analysis, orbital_kinematics, molecular_formula_mass, descriptive_statistics

{"status": "success", "server": "aimiddleware-science-eng", "transport": "stdio"}

Discovered MCP Tools (7):
  * aimiddleware-science-eng.orbital_kinematics(altitude_km, central_body)
  * aimiddleware-science-eng.molecular_formula_mass(formula)
  * aimiddleware-science-eng.signal_fft_analysis(samples, sample_rate_hz, top_k)
  * aimiddleware-science-eng.convert_units(value, from_unit, to_unit)
  * aimiddleware-science-eng.solve_linear_system(matrix_a, vector_b)`,
        tip: "Prefer direct tool verification? Run `aimiddleware mcp call aimiddleware-science-eng orbital_kinematics --args '{\"altitude_km\": 400, \"central_body\": \"earth\"}'` anytime.",
      },
      {
        heading: "2. Run an air-gapped Aerospace & Propellant Lab chat with Skills + MCP",
        detail:
          "Attach an Agentic Skill and ask `aimiddleware chat` a multi-step engineering question. Vidur (:8000) automatically injects active skill context and MCP tool schemas, executes `<tool_call>` invocations against `aimiddleware-science-eng`, and persists tool traces.",
        command:
          "aimiddleware chat --skill mattpocock/grill-me --prompt \"Compute LEO circular velocity at 400 km altitude, the molar mass of Hydrazine (N2H4), and convert 7.672 km/s to mph.\"",
        expectedOutput: `  [MCP] aimiddleware-science-eng.orbital_kinematics -> completed (14.2ms)
  [MCP] aimiddleware-science-eng.molecular_formula_mass -> completed (6.8ms)
  [MCP] aimiddleware-science-eng.convert_units -> completed (5.1ms)
ai> At 400 km LEO altitude around Earth:
  • Circular orbital velocity: 7.67258 km/s (period: 92.56 min, escape velocity: 10.8507 km/s)
  • Hydrazine (N2H4) molar mass: 32.046 g/mol (87.418% N, 12.582% H)
  • Speed conversion: 7.672 km/s = 17,161.78 mph`,
      },
      {
        heading: "3. Inspect FFT sensor vibration & MCP traces inside interactive chat",
        detail:
          "In interactive `aimiddleware chat`, attach the Physical Sensor Fusion domain skill with `/skill add`, ask for an FFT spectrum diagnosis, and inspect structured execution payloads with `/traces`.",
        command:
          "aimiddleware chat  # then inside prompt: /skill add 01_spatial_and_edge/physical-sensor-fusion",
        expectedOutput: `you> /skill add 01_spatial_and_edge/physical-sensor-fusion
[SKILL] Active session skills: ['01_spatial_and_edge/physical-sensor-fusion']

you> Analyze this 100 Hz accelerometer burst [0, 1, 0, -1, 0, 1, 0, -1] for dominant vibration frequency
  [MCP] aimiddleware-science-eng.signal_fft_analysis -> completed (9.4ms)
ai> Dominant spectral peak detected at 25.0 Hz (AC RMS: 0.7071, Nyquist: 50.0 Hz).

you> /traces
[{"server": "aimiddleware-science-eng", "tool": "signal_fft_analysis", "status": "completed", "duration_ms": 9.4}]`,
      },
      {
        heading: "4. Verify unified state in Desktop Studio Intelligence Hub",
        detail:
          "Because CLI chat and Desktop Studio both call Vidur's `/api/v2/chat/sessions/{id}/complete` and `/api/v2/tools` endpoints, opening Intelligence Hub on `:5173` displays the exact same conversation, active skills chips, and Live Telemetry MCP tool traces.",
        command: "aimiddleware serve --with-ui",
        expectedOutput: `[UI] Operational Cockpit -> http://localhost:5173
✓ Intelligence Hub: Session synced with active skill chips & Live Telemetry MCP traces
✓ MCP Gateway: aimiddleware-science-eng [CONNECTED] (7 tools ready)`,
      },
    ],
  },
  {
    id: "cli-reference-troubleshooting",
    number: "08",
    category: "Gateway & UI",
    title: "CLI Command Reference, Network Modes & Troubleshooting",
    duration: "7 min",
    prerequisites: "Modules 01 & 05",
    summary:
      "The complete one-shot subcommand map behind the wizard hubs, how to switch connectivity/firewall modes safely, and how to recover when daemons, ports, or the vault misbehave.",
    steps: [
      {
        heading: "1. One-shot subcommands (everything the wizard wraps)",
        detail:
          "Every wizard hub action is a thin wrapper around a scriptable subcommand — use these in scripts and CI. Run aimiddleware --help once to see the live list on your build; the groups below match the current CLI exactly.",
        command: "aimiddleware --help",
        expectedOutput: `status · tier-detect · vram-pool      System telemetry, hardware tier, VRAM pool
serve · launch · install · onboard    Daemons, full-stack launch, PATH install, re-onboard
models · pull · hosts · routing       Catalog/download, model pull, cloud hosts, route swaps
tasks · pipeline · pipeline-graph     Task CRUD (1:1 / 1:N), DAG runs, NetworkX graph
recipe · projects · missions          Recipes, saved projects, long-horizon missions
datac · stream · knowledge            Buckets/quarantine/chunking, telemetry SSE, TrustGraph KG
skills · mcp · chat                   Agentic skills, MCP gateway, Intelligence Hub chat
ft · tg                               FreeToken MoE engine, TrustGraph tg-* suite
vault · network · firewall · cloud-cli  PQC vault, connectivity modes, OS firewall, hyperscaler CLIs
scan-apis · tiers · openvino          Missing-API scan, tier catalogue, CPU OpenVINO toggle`,
        tip: "Inside the wizard, Hub [5] → [6] runs any subcommand at an `aimiddleware>` prompt — handy for trying flags interactively before scripting them.",
      },
      {
        heading: "2. Switch network mode & OS firewall (air-gap controls)",
        detail:
          "Three connectivity modes: online (unrestricted), model-download-only (recommended while provisioning — Hugging Face/Ollama allowlisted, inbound non-loopback blocked), and air-gapped (full offline lockout via HF_HUB_OFFLINE=1 plus OS firewall: Windows Defender/netsh, Linux ufw/iptables, macOS pf). Use Hub [5] → [4] or the network/firewall subcommands; applying rules may trigger UAC/sudo elevation.",
        command:
          "aimiddleware network status && aimiddleware firewall apply",
        expectedOutput: `{
  "mode": "model-download-only",
  "outbound_allowlist": ["huggingface.co", "*.hf.co", "ollama.com"],
  "inbound": "loopback-only",
  "firewall": "applied (Windows Defender / ufw / pf)"
}
✓ Firewall rules applied — air-gap posture enforced`,
        tip: "Finish downloads first, then switch to air-gapped for field/lab runs. Reset with Hub [5] → [4] → [7] if a rule ever blocks a legitimate endpoint; add private registries as custom allowed domains instead of switching fully online.",
      },
      {
        heading: "3. Recover daemons, ports & a locked vault",
        detail:
          "Daemons (:8000 Vidur, :8001 DataS, :8002 DataC, :8003 Orchestrator) auto-start on interactive launch and persist their active ports in .aimiddleware_daemons.json so CLI and Desktop Studio stay in sync across restarts. If a port is busy or a plane looks stale: check status, stop/restart from Hub [4], then re-check health. Vault reveals require an unlocked vault — unlock via Hub [3] → [3] → [3] Unlock Vault (or aimiddleware vault unlock) before inspecting/revealing keys.",
        command: "aimiddleware status && aimiddleware tier-detect",
        expectedOutput: `=======================================================
  AI MIDDLEWARE COMMAND CENTER - SYSTEM TELEMETRY
=======================================================
  :8000  🟢 [ONLINE]   Vidur AI Execution Gateway
  :8001  🟢 [ONLINE]   DataS Telemetry & Streaming Engine
  :8002  🟢 [ONLINE]   DataC Acquisition & Hygiene Engine
  :8003  🟢 [ONLINE]   aimiddleware Orchestrator Control Plane
  [HARDWARE TIER] Tier 2 - 16GB VRAM + 64GB RAM workstation
-------------------------------------------------------
  [4] Diagnostics -> [1] for this status · [2] Stop / Restart Background Daemons
  Set AIMIDDLEWARE_NO_AUTO_DAEMON=1 to suppress auto-start in scripts`,
        tip: "Still stuck? Hub [4] → scan missing APIs lists unconfigured providers with the exact env var each needs, and CLI interaction logs capture every menu choice for support escalation.",
      },
    ],
  },
];

export const SKHY_TAM_CASE_STUDY = {
  title: "SKHY Threat Awareness Manager (TAM)",
  subtitle:
    "Multi-Domain Acoustic, RF & Electro-Optical Sentinel Powered by AI Middleware Task Hot-Swapping",
  sourcePortalUrl: "https://skhytam.netlify.app",
  logoUrl: "/images/skhy-tam/skhy-logo.jpg",
  youtubeEmbedUrl:
    "https://www.youtube.com/embed/Y-7P_1HfrJE?autoplay=0&rel=0&modestbranding=1",
  youtubeWatchUrl: "https://www.youtube.com/watch?v=Y-7P_1HfrJE",
  summary:
    "SKHY Systems' Threat Awareness Manager fuses continuous 7-MEMS/16-MEMS acoustic arrays, wideband RF direction-finding scanners, and EO/IR optical tracking inside land and maritime perimeter defense cockpits. Rather than hardcoding vendor inference SDKs into tactical C2 software, TAM points a single configurable `vidurEndpoint` (`http://localhost:8000`) and six domain task endpoints at AI Middleware—allowing operators to hot-swap edge GPU, CPU-only tactical laptops, and private defense cloud workers in zero downtime.",
  taskContracts: [
    {
      task: "acoustic.anomaly",
      endpoint: "https://api.skhy.io/v1/acoustic/anomaly",
      description: "Real-time MEMS microphone array anomaly detection & drone signature trigger",
    },
    {
      task: "acoustic.classify",
      endpoint: "https://api.skhy.io/v1/acoustic/classify",
      description: "Multi-class acoustic target taxonomy (UAV, Rotary-Wing, Jet)",
    },
    {
      task: "rf.interference",
      endpoint: "https://api.skhy.io/v1/rf/interference",
      description: "2.4GHz / 5.8GHz spectrum jamming & C2 link anomaly detection",
    },
    {
      task: "rf.classify",
      endpoint: "https://api.skhy.io/v1/rf/classify",
      description: "Wideband SIGINT emitter fingerprinting & DF bearing fusion",
    },
    {
      task: "video.classify",
      endpoint: "https://api.skhy.io/v1/video/classify",
      description: "SKHY-VIS-1 optical slewing verification & payload confirmation",
    },
    {
      task: "video.trajectory",
      endpoint: "https://api.skhy.io/v1/video/trajectory",
      description: "Kalman/spatial intercept trajectory estimation for countermeasures",
    },
  ],
  sensors: [
    {
      id: "skhy-a7",
      name: "SKHY-A7: Compact Sentinel",
      tagline: "Standard 7-MEMS acoustic detection node with sound board & edge compute.",
      category: "Acoustic Sentinel",
      imageUrl: "/images/skhy-tam/skhy-a7-sensor.png",
      fallbackUrl: "https://i.ibb.co/kgX9nYCP/7-MEMS-Acoustic-sensor-with-sound-board-and-edge-computer.png",
      details:
        "Versatile 7-MEMS microphone array designed for rapid mounting on unmanned boats, drones, or tactical patrol vehicles running AI Middleware Tier 0/Tier 1 locally.",
      rangeSpecs: [
        { label: "Small UAV", value: "2.5 km" },
        { label: "Helicopter", value: "20 km" },
        { label: "Jet Aircraft", value: "150 km" },
      ],
      routedTaskApi: "acoustic.anomaly + acoustic.classify",
    },
    {
      id: "skhy-a16",
      name: "SKHY-A16: Heavy Sentinel",
      tagline: "High-sensitivity 18cm 16-MEMS extended aperture acoustic array.",
      category: "Long-Range Acoustic",
      imageUrl: "/images/skhy-tam/skhy-a16-sensor.png",
      fallbackUrl: "https://i.ibb.co/ycG3jprJ/18cm-16-MEMS-sensor.png",
      details:
        "Extended 16-channel acoustic aperture engineered for high-value sovereign asset protection and border early warning with air-gapped STFT inference.",
      rangeSpecs: [
        { label: "Small UAV", value: "4.0 km" },
        { label: "Helicopter", value: "35 km" },
        { label: "Jet Aircraft", value: "250 km" },
      ],
      routedTaskApi: "acoustic.classify + video.trajectory",
    },
    {
      id: "skhy-mobisense",
      name: "SKHY-MOBISENSE: Hybrid Sentinel",
      tagline: "Integrated acoustic array & wideband RF scanner on telescopic mast.",
      category: "Acoustic + RF Hybrid",
      imageUrl: "/images/skhy-tam/skhy-mobisense-mast.png",
      fallbackUrl: "https://i.ibb.co/sdqMvbHs/acoustic-RF-sensor-with-metal-telescopic-mast.png",
      details:
        "Dual-spectrum guardian combining high-sensitivity acoustic arrays and full-band RF scanners inside a single mobile mast feeding DataS ring buffers.",
      rangeSpecs: [
        { label: "Small UAV", value: "5.0 km" },
        { label: "Helicopter", value: "45 km" },
        { label: "Jet Aircraft", value: "300 km" },
      ],
      routedTaskApi: "rf.interference + rf.classify + acoustic.anomaly",
    },
  ] satisfies SkhySensorAsset[],
  deploymentProfiles: [
    {
      id: "tactical-airgap",
      label: "Field Node · Air-Gapped Edge",
      host: "Local Tactical Box / MOBISENSE Mast (Tier 1)",
      engine: "FreeToken / OpenVINO Local Runtime",
      model: "ced-small + Qwen3.6-35B-A3B-NVFP4",
      networkPolicy: "air-gapped (Loopback 127.0.0.1 + OS Firewall Locked)",
      latency: "~18ms local acoustic trigger",
      cliCommand:
        "aimiddleware route swap --task acoustic.classify --host local --model ced-small && aimiddleware network mode --set air-gapped",
    },
    {
      id: "command-vpc",
      label: "Command Center · Private VPC Cluster",
      host: "Sovereign Defense VPC (H100 / Bedrock / vLLM)",
      engine: "vLLM / SGLang High-Throughput Cluster",
      model: "meta-llama/Llama-3.3-70B-Instruct + vision-fusion",
      networkPolicy: "Tailscale Zero-Trust Mesh (Private VPC Allowlist)",
      latency: "~45ms multi-sensor trajectory fusion",
      cliCommand:
        "aimiddleware route swap --task video.trajectory --host gcp-azure --model meta-llama/Llama-3.3-70B-Instruct",
    },
    {
      id: "laptop-recon",
      label: "Rapid Recon · CPU-Only Field Kit",
      host: "Ruggedized Laptop (No dGPU · Tier 0B)",
      engine: "llama.cpp + OpenVINO INT4",
      model: "google/gemma-4-12b-it-int4",
      networkPolicy: "model-download-only -> air-gapped pre-deployment",
      latency: "~52ms quantized threat brief",
      cliCommand:
        "aimiddleware route swap --task rf.classify --host local --model google/gemma-4-12b-it-int4",
    },
  ] satisfies SkhyTamDeploymentProfile[],
};
