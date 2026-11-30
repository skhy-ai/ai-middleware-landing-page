# Tiered AI Middleware Installers

| Bundle               | Target Hardware Tier                                                         |
| -------------------- | ---------------------------------------------------------------------------- |
| `core`               | Core 4 Modules + Feature Engineering (no heavy inference engine)             |
| `tier0-cpu`          | Tier 0A/0B/0C: CPU-Only Laptops & Workstations (llama.cpp / OpenVINO / ONNX) |
| `tier1-edge-gpu`     | Tier 1A/1B: 8GB Entry/Legacy GPU (FreeToken MoE + Faster-Whisper)            |
| `tier2-3-freetoken`  | Tier 2/3: 16GB–32GB+ GPU + High RAM (FreeToken MoE Powerhouse)               |
| `tier4-apple-mlx`    | Tier 4: Apple Silicon Unified Memory (MLX)                                   |
| `tier5-6-datacenter` | Tier 5/6: Pro Workstation & Multi-GPU Server (FreeToken / vLLM / SGLang)     |
