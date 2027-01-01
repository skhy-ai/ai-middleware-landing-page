/**
 * Verified FreeToken Benchmarks (arXiv:2608.16157v1) & Freemium Add-On Matrix.
 * NOTE: Official active home is https://www.flashml.ai/ and GitHub FlashML-org/FreeToken.
 * Do NOT link to freetoken.ai (currently HTTP 503 offline).
 */

export const FREETOKEN_REFERENCES = {
  homeUrl: "https://www.flashml.ai/",
  repoUrl: "https://github.com/FlashML-org/FreeToken",
  paperUrl: "https://arxiv.org/html/2608.16157v1",
  license: "Apache-2.0",
} as const;

export interface FreeTokenBenchmarkRow {
  dimension: string;
  freetokenResult: string;
  baselineComparison: string;
}

export const FREETOKEN_BENCHMARKS: FreeTokenBenchmarkRow[] = [
  {
    dimension: "RTX 5090 (32 GB) — Qwen3.6-35B-A3B (BF16)",
    freetokenResult: "77–83 tok/s decode",
    baselineComparison: "1.8–2.3× faster than strongest baseline",
  },
  {
    dimension: "RTX 5090 (32 GB) — DeepSeek-V4-Flash (284B, MXFP4)",
    freetokenResult: "22–25 tok/s decode",
    baselineComparison: "1.5–1.9× faster than strongest baseline",
  },
  {
    dimension: "RTX 4060 Laptop (8 GB VRAM, NVFP4)",
    freetokenResult: "39.3 tok/s decode",
    baselineComparison: "1.8× strongest baseline (92% of RTX 4090 rate)",
  },
  {
    dimension: "RTX PRO 6000 Blackwell (96 GB) — GLM-5.2 (753B, NVFP4)",
    freetokenResult: "14.9 tok/s decode",
    baselineComparison: "2.0× llama.cpp (7.3 tok/s); KTransformers OOM",
  },
  {
    dimension: "Agentic Multi-Turn Stability",
    freetokenResult: "Within 12% of single-turn decode",
    baselineComparison: "KTransformers drops 31% on DSV4-Flash",
  },
  {
    dimension: "Worst-Turn Tail TTFT",
    freetokenResult: "< 44 s across all cells",
    baselineComparison: "Ollama 179 s · llama.cpp 232 s · KTransformers 946 s",
  },
  {
    dimension: "Pipelined Prefill (RTX 5090)",
    freetokenResult: "52.7 GB/s (6.7k tok/s at 16k tokens)",
    baselineComparison: "Double-buffering saves 19–26% throughput",
  },
  {
    dimension: "Expert Cache Miss Rate (RTX 5090)",
    freetokenResult: "16% (Qwen3.6) / 39% (DSV4-Flash)",
    baselineComparison: "llama.cpp: 62% / 89% · KTransformers: 41% / 59%",
  },
];

export const FREEMIUM_MATRIX = [
  { pillar: "Runtime & Inference", free: "Local CLI, Desktop UI, FreeToken (:1919)", paid: "Multi-node LiteLLM Proxy LB, model-tag A/B, SLA failover" },
  { pillar: "UI & Security", free: "Electron Desktop Cockpit", paid: "Dual-mode Web UI, OIDC (Keycloak/Auth0), RBAC, PQC Vault" },
  { pillar: "Data & Modality DSP", free: "Local DataC + DVC / Docling single-user", paid: "Managed FiftyOne + Label Studio + MQTT/Kafka DataS" },
  { pillar: "Training & RLHF", free: "Single-GPU LoRA config generation", paid: "Batch LLaMA-Factory/TRL + Live Langfuse RLHF flywheel" },
  { pillar: "Observability", free: "Local trace_id logs", paid: "Langfuse + OpenTelemetry trace viewer & human feedback" },
  { pillar: "Cloud Deployment", free: "Local Docker Compose", paid: "Kubernetes Helm/Terraform + vLLM / KServe / Ray Serve" },
] as const;
