# AI Middleware — Landing Page, CLI (Beta) & Distribution Hub

Official web portal and binary distribution repository for **AI Middleware**: [https://github.com/skhy-ai/ai-middleware-landing-page](https://github.com/skhy-ai/ai-middleware-landing-page).

- **Report Issues / Feedback**: [Open a GitHub Issue](https://github.com/skhy-ai/ai-middleware-landing-page/issues/new)
- **Desktop Studio Cockpit**: Launching **Dec 15, 2026** (waitlist open on the landing page)
- **License**: **GNU Affero General Public License v3.0 (AGPL-3.0)** _(full source code release planned as community traction grows)_

---

## Standalone CLI (Beta) — Quickstart & Tiered Installers

All installers live under [`public/downloads/`](./public/downloads/). Large Windows `.exe` binaries (`108 MB`) are stored via **Git LFS** (`public/downloads/cli/**`, `*.exe`), while macOS & Linux `.sh` scripts are **100% standalone self-extracting installers** (no source files required).

### macOS & Linux (Standalone `.sh` Installers)

```bash
# Auto-detect hardware tier (Apple MLX, CUDA GPU, or CPU-only)
bash public/downloads/scripts/install_macos.sh   # macOS (Apple Silicon / Intel)
bash public/downloads/scripts/install_linux.sh   # Linux (x86_64 / ARM64)
```

Or install a specific hardware tier bundle directly:

```bash
bash public/downloads/tiers/core/install_core.sh
bash public/downloads/tiers/tier0-cpu/install_tier0-cpu.sh
bash public/downloads/tiers/tier1-edge-gpu/install_tier1-edge-gpu.sh
bash public/downloads/tiers/tier2-3-freetoken/install_tier2-3-freetoken.sh
bash public/downloads/tiers/tier4-apple-mlx/install_tier4-apple-mlx.sh
bash public/downloads/tiers/tier5-6-datacenter/install_tier5-6-datacenter.sh
```

### Windows (Standalone `.exe` via Git LFS & `.bat`/`.ps1`)

```powershell
# PowerShell PATH installer
powershell -ExecutionPolicy Bypass -File public\downloads\scripts\install_windows.ps1
```

| Bundle               | Target Hardware Tier                                                   | Standalone CLI Binary (Git LFS)                                               |
| -------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `core`               | Any OS · Control Plane + Feature Engineering                           | `public/downloads/cli/aimiddleware.exe`                                       |
| `tier0-cpu`          | CPU-Only Laptops & Workstations (llama.cpp / OpenVINO / ONNX)          | `public/downloads/cli/tier0-cpu/aimiddleware-tier0-cpu.exe`                   |
| `tier1-edge-gpu`     | 8GB Entry/Legacy GPU (FreeToken MoE + Faster-Whisper)                  | `public/downloads/cli/tier1-edge-gpu/aimiddleware-tier1-edge-gpu.exe`         |
| `tier2-3-freetoken`  | 16GB–32GB+ GPU + High RAM (FreeToken MoE Powerhouse)                   | `public/downloads/cli/tier2-3-freetoken/aimiddleware-tier2-3-freetoken.exe`   |
| `tier4-apple-mlx`    | Apple Silicon Unified Memory (MLX)                                     | `public/downloads/cli/tier4-apple-mlx/aimiddleware-tier4-apple-mlx.exe`       |
| `tier5-6-datacenter` | RTX PRO 6000 / H100 / H200 / B200 Clusters (FreeToken / vLLM / SGLang) | `public/downloads/cli/tier5-6-datacenter/aimiddleware-tier5-6-datacenter.exe` |

### Common CLI Commands (Beta)

```bash
aimiddleware --help
aimiddleware onboard                    # Interactive hardware tier, vault & provider setup
aimiddleware chat                       # Interactive chat with active-model & VRAM checks
aimiddleware recipe list                # List 11 built-in 12-stage recipes
aimiddleware recipe run scientific_discovery
aimiddleware pipeline-graph clinical_rag
aimiddleware keygen --type master --save
```

---

## Landing Page Web Portal Development

Built with **TanStack Start**, **TanStack Router**, **React 19**, **Tailwind CSS**, and **Supabase**.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Production build + postbuild LFS pruning
npm run test     # Vitest suite
```

### Service Ports (Local Stack)

- **AI Gateway (formerly Vidur)**: `http://localhost:8000`
- **DataS Telemetry & Streaming**: `http://localhost:8001`
- **DataC Acquisition & Hygiene**: `http://localhost:8002`
- **Orchestrator Control Plane**: `http://localhost:8003`
- **Desktop Studio Cockpit**: `http://localhost:5173` (launching Dec 15, 2026)

---

## License

Licensed under **AGPL-3.0** (`GNU Affero General Public License v3.0`).
© 2026 AI Middleware / SKHY Systems.
