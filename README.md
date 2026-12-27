<div align="center">

# 🧠 AI Middleware — Sovereign Multi-Agent Control Plane & Distribution Hub

**Unified API-Driven AI Gateway (Vidur) · DataC Hygiene · DataS Streaming · Orchestrator DAG · Offline Scientific MCP**

[![Release](https://img.shields.io/badge/release-v0.2.0-0ea5e9?style=for-the-badge&logo=github)](https://github.com/skhy-ai/ai-middleware-landing-page)
[![License: Proprietary Commercial](https://img.shields.io/badge/license-Proprietary--Commercial-7c3aed?style=for-the-badge)](./LICENSE)
[![Platforms](https://img.shields.io/badge/platforms-macOS%20%7C%20Linux%20%7C%20Windows-10b981?style=for-the-badge&logo=linux)](./public/downloads/)
[![Agentic Skills](https://img.shields.io/badge/Agentic%20Skills-30%20installable-f59e0b?style=for-the-badge)](https://github.com/skhy-ai/ai-middleware-skills)
[![Offline Scientific Vidur](https://img.shields.io/badge/Scientific%20Vidur-Air--Gapped%20Ready-06b6d4?style=for-the-badge)](./#tutorial-invoking-mcp-from-chat-offline-scientific-vidur)
[![Web Stack](https://img.shields.io/badge/Web%20Portal-TanStack%20Start%20%2B%20React%2019-3b82f6?style=for-the-badge&logo=react)](./package.json)

[📦 Installers & Binaries](#-standalone-cli--cross-platform-installers) · [🎓 Tutorials](#-tutorials--hands-on-guides) · [🔬 Offline Scientific MCP](#-tutorial-invoking-mcp-from-chat-offline-scientific-vidur) · [🏗️ Architecture](#-architecture--api-driven-intelligence-hub) · [💳 Pricing](/pricing) · [💻 Web Portal](#-landing-page-web-portal-development) · [🐛 Report Issue](https://github.com/skhy-ai/ai-middleware-landing-page/issues/new)

</div>

---

> [!NOTE]
> **Desktop Studio Cockpit** launches **Jan 15, 2027** (waitlist open on the landing page). All CLI and Desktop Studio features share the exact same Vidur HTTP API (`:8000`–`:8003`) for unified persistent chat sessions, Agentic Skills, and MCP tool execution. The [`/tools`](./src/routes/tools.tsx) page catalogs all **30 installable agentic skills** from [`skhy-ai/ai-middleware-skills`](https://github.com/skhy-ai/ai-middleware-skills) (regenerate with `node scripts/gen-tools-data.cjs`).

---

## 🏗️ Architecture & API-Driven Intelligence Hub

Both **CLI (`aimiddleware chat` / `mcp` / `skills`)** and **Desktop Studio (`Intelligence Hub` & `MCP Gateway`)** execute through the same **Vidur AI Execution Gateway (`:8000`)** so conversations, attached skills, and connected MCP servers stay synchronized across interfaces.

```mermaid
flowchart LR
    CLI["CLI: aimiddleware chat / mcp / skills"] -->|"HTTP :8000"| API
    UI["Desktop Studio: Intelligence Hub & MCP Gateway"] -->|"HTTP :8000"| API

    subgraph Vidur[" AI Gateway (:8000)"]
        API["REST API (/api/v2/chat/*, /skills, /mcp/*, /tools/*)"]
        LOOP["Agentic Tool-Call Loop (NemoClaw Bounded)"]
        SKILLS["Unified Skills Registry + Per-Session Skills"]
        MCP["MCPConnectionManager (stdio + SSE)"]
        SCI["Built-in Offline Scientific MCP (aimiddleware-science-eng)"]
        API --> LOOP
        LOOP --> SKILLS
        LOOP --> MCP
        MCP --> SCI
    end

    subgraph Planes["Companion Data & Control Planes"]
        DATAS["DataS Streaming (:8001)"]
        DATAC["DataC Hygiene & Quarantine (:8002)"]
        ORCH["Orchestrator DAG (:8003)"]
    end

    API -.-> Planes
```

| Service Plane | Default Port | Role |
| :--- | :--- | :--- |
| **Vidur AI Execution Gateway** | `http://localhost:8000` | Model routing, FreeToken MoE, Quantum Vault, Intelligence Hub chat, MCP Gateway & Skills |
| **DataS Telemetry & Streaming** | `http://localhost:8001` | High-speed ring buffer, SSE telemetry egress, MQTT & webhook triggers |
| **DataC Acquisition & Hygiene** | `http://localhost:8002` | Folder/S3/URL ingestion, heuristic malware quarantine, 5 context-window chunkers |
| **Orchestrator Control Plane** | `http://localhost:8003` | LangGraph DAG state machine, Yield-and-Sleep wakeups, HITL gates |
| **Desktop Studio Cockpit** | `http://localhost:5173` | React 19 / Electron operational cockpit (`aimiddleware serve --with-ui`) |

---

## 📦 Standalone CLI & Cross-Platform Installers

All installers and standalone binaries live under [`public/downloads/`](./public/downloads/). Large standalone binaries and native packages (`cli/**`, `installers/**`) are stored via **Git LFS**, while `.sh` / `.ps1` scripts bootstrap your hardware tier automatically.

### 1. Quick Install Scripts (Auto-Detect Hardware Tier)

<table>
<tr>
<th>macOS (Apple Silicon / Intel)</th>
<th>Linux (x86_64 / ARM64)</th>
<th>Windows (x64 PowerShell)</th>
</tr>
<tr>
<td>

```bash
bash public/downloads/scripts/install_macos.sh
```

</td>
<td>

```bash
bash public/downloads/scripts/install_linux.sh
```

</td>
<td>

```powershell
powershell -ExecutionPolicy Bypass `
  -File public\downloads\scripts\install_windows.ps1
```

</td>
</tr>
</table>

<details>
<summary><b>Or install a specific hardware tier directly (.sh / .pkg / .deb / .tar.gz)</b></summary>

```bash
# Tier-specific shell installers
bash public/downloads/tiers/core/install_core.sh
bash public/downloads/tiers/tier0-cpu/install_tier0-cpu.sh
bash public/downloads/tiers/tier1-edge-gpu/install_tier1-edge-gpu.sh
bash public/downloads/tiers/tier2-3-freetoken/install_tier2-3-freetoken.sh
bash public/downloads/tiers/tier4-apple-mlx/install_tier4-apple-mlx.sh
bash public/downloads/tiers/tier5-6-datacenter/install_tier5-6-datacenter.sh

# macOS .pkg installer example
sudo installer -pkg public/downloads/installers/macos/aimiddleware-core-macos-arm64-main.pkg -target /

# Linux .deb / .tar.gz installer examples
sudo dpkg -i public/downloads/installers/linux/aimiddleware-core-linux-amd64-0.2.0.deb
tar -xzf public/downloads/installers/linux/aimiddleware-core-linux-x86_64-0.2.0.tar.gz && bash aimiddleware-core/install.sh
```

</details>

### 2. Tiered Binary & Package Matrix

| Bundle | Target Hardware Tier | macOS (`arm64` Binary + `.pkg`) | Linux (`x86_64` Binary + `.deb` / `.tar.gz`) | Windows (`x64 .exe`) |
| :--- | :--- | :--- | :--- | :--- |
| `core` | Any OS · Control Plane, MCP Gateway & Feature Eng | `cli/aimiddleware-macos-arm64` · `installers/macos/aimiddleware-core-macos-arm64-main.pkg` | `cli/aimiddleware-linux-x86_64` · `.deb` / `.tar.gz` | `cli/aimiddleware.exe` |
| `tier0-cpu` | CPU-Only Workstations (`llama.cpp` / OpenVINO / ONNX) | `cli/tier0-cpu/aimiddleware-tier0-cpu-macos-arm64` · `.pkg` | `cli/tier0-cpu/aimiddleware-tier0-cpu-linux-x86_64` · `.deb` / `.tar.gz` | `cli/tier0-cpu/aimiddleware-tier0-cpu.exe` |
| `tier1-edge-gpu` | 8 GB Entry GPU (FreeToken MoE + Faster-Whisper) | — | `cli/tier1-edge-gpu/aimiddleware-tier1-edge-gpu-linux-x86_64` · `.deb` / `.tar.gz` | `cli/tier1-edge-gpu/aimiddleware-tier1-edge-gpu.exe` |
| `tier2-3-freetoken` | 16–32 GB+ GPU + High RAM (FreeToken MoE Powerhouse) | — | `cli/tier2-3-freetoken/aimiddleware-tier2-3-freetoken-linux-x86_64` · `.deb` / `.tar.gz` | `cli/tier2-3-freetoken/aimiddleware-tier2-3-freetoken.exe` |
| `tier4-apple-mlx` | Apple Silicon Unified Memory (`MLX`) | `cli/tier4-apple-mlx/aimiddleware-tier4-apple-mlx-macos-arm64` · `.pkg` | — | — |
| `tier5-6-datacenter` | RTX PRO 6000 / H100 / H200 / B200 (`vLLM` / `SGLang`) | — | `cli/tier5-6-datacenter/aimiddleware-tier5-6-datacenter-linux-x86_64` · `.deb` / `.tar.gz` | `cli/tier5-6-datacenter/aimiddleware-tier5-6-datacenter.exe` |

---

## 🎓 Tutorials & Hands-On Guides

Explore interactive step-by-step walkthroughs on the web portal at **`/tutorials`** ([`src/routes/tutorials.tsx`](./src/routes/tutorials.tsx)) or follow the operator guides below:

| Module | Topic | Category | Duration |
| :--- | :--- | :--- | :--- |
| **01** | Install, Hardware-Tier Onboarding & Post-Quantum Vault | `Setup` | 5 min |
| **02** | DataC (Data Collection): Buckets, Quarantine & 5 Chunkers | `Data Planes` | 6 min |
| **03** | DataS (Data Streaming): Ring Buffer, SSE & Webhooks | `Data Planes` | 6 min |
| **04** | Reusable Industry Recipes & NetworkX Task Pipelines | `Orchestration` | 8 min |
| **05** | AI Gateway, FreeToken MoE & Intelligence Hub CLI Chat | `Gateway & UI` | 6 min |
| **06** | Full-Stack Launch (`:8000`–`:8003`) & Desktop Studio Cockpit | `Gateway & UI` | 5 min |
| **07** | **Invoking MCP from Chat: Offline Scientific & Engineering Vidur** | `MCP & Scientific` | **8 min** |
| **08** | **CLI Command Reference, Network Modes & Troubleshooting** (5-hub wizard map, chat slash commands, daemon/vault recovery) | `Gateway & UI` | **7 min** |

---

### 🔬 Tutorial: Invoking MCP from Chat (Offline Scientific Vidur)

> [!TIP]
> **Air-Gapped Use-Case — Aerospace & Materials Lab Diagnostics:**
> An aerospace/materials engineer working offline needs verified orbital mechanics (`orbital_kinematics`), propellant chemical stoichiometry (`molecular_formula_mass`), accelerometer FFT vibration diagnostics (`signal_fft_analysis`), and SI/imperial unit conversions (`convert_units`) inside AI chat **without hallucinated arithmetic or external API keys**.

#### Step 1 · Browse the MCP Catalog & Connect Offline Scientific Vidur

AI Middleware bundles **`aimiddleware-science-eng`** (`vidur.science_mcp_server`) alongside 25+ engineering, biomedical, chemistry, and developer MCP profiles:

```bash
# 1. Discover built-in & catalog scientific MCP servers
aimiddleware mcp catalog --search science

# 2. Connect the offline Scientific & Engineering MCP server over stdio
aimiddleware mcp connect aimiddleware-science-eng

# 3. Inspect auto-discovered MCP tools
aimiddleware mcp tools --server aimiddleware-science-eng
```

<details>
<summary>Expected output: 7 air-gapped scientific & engineering MCP tools discovered</summary>

```text
Discovered MCP Tools (7):
  * aimiddleware-science-eng.evaluate_math_expr(expression, variables)
  * aimiddleware-science-eng.convert_units(value, from_unit, to_unit)
  * aimiddleware-science-eng.solve_linear_system(matrix_a, vector_b)
  * aimiddleware-science-eng.signal_fft_analysis(samples, sample_rate_hz, top_k)
  * aimiddleware-science-eng.orbital_kinematics(altitude_km, central_body)
  * aimiddleware-science-eng.molecular_formula_mass(formula)
  * aimiddleware-science-eng.descriptive_statistics(values, x_values)
```

</details>

#### Step 2 · Invoke MCP + Agentic Skills in One-Shot or Interactive Chat

Vidur's unified chat endpoint (`POST /api/v2/chat/sessions/{id}/complete`) injects your attached **Agentic Skills** and connected **MCP tools**, runs the bounded `<tool_call>` loop against `aimiddleware-science-eng`, and prints live `[MCP]` execution traces:

```bash
# One-shot scripted aerospace & propellant calculation with Skill + MCP
aimiddleware chat \
  --skill mattpocock/grill-me \
  --prompt "Compute LEO circular velocity at 400 km altitude, molar mass of Hydrazine (N2H4), and convert 7.672 km/s to mph."
```

<details>
<summary>Expected output: Verified tool traces + synthesized response</summary>

```text
  [MCP] aimiddleware-science-eng.orbital_kinematics -> completed (14.2ms)
  [MCP] aimiddleware-science-eng.molecular_formula_mass -> completed (6.8ms)
  [MCP] aimiddleware-science-eng.convert_units -> completed (5.1ms)
ai> At 400 km LEO altitude around Earth:
  • Circular orbital velocity: 7.67258 km/s (orbital period: 92.56 min, escape velocity: 10.8507 km/s)
  • Hydrazine (N2H4) molar mass: 32.046 g/mol (87.418% N, 12.582% H)
  • Speed conversion: 7.672 km/s = 17,161.78 mph
```

</details>

#### Step 3 · Interactive Terminal Intelligence Hub (`/skills`, `/mcp`, `/traces`)

Launch `aimiddleware chat` for an interactive session that shares persistent history with Desktop Studio:

```bash
aimiddleware chat
```

Inside the chat prompt (`you>`), use slash commands identical to the Desktop UI **Intelligence Hub**:

```text
you> /skills sensor                          # Filter Agentic Skills & Domain Clusters
you> /skill add 01_spatial_and_edge/physical-sensor-fusion
you> /mcp                                    # View connected MCP servers & tools
you> Analyze this 100 Hz telemetry burst [0, 1, 0, -1, 0, 1, 0, -1] for dominant vibration frequency
  [MCP] aimiddleware-science-eng.signal_fft_analysis -> completed (9.4ms)
ai> Dominant spectral peak detected at 25.0 Hz (AC RMS: 0.7071, Nyquist: 50.0 Hz).
you> /traces                                 # Inspect raw JSON tool arguments & results
you> /mcp call aimiddleware-science-eng convert_units {"value": 100, "from_unit": "C", "to_unit": "K"}
```

<details>
<summary>Full CLI Intelligence Hub slash-command & subcommand cheat sheet</summary>

| Command / Slash Action | Purpose |
| :--- | :--- |
| `aimiddleware mcp catalog [--search Q]` | Browse built-in, scientific, engineering, and official MCP servers |
| `aimiddleware mcp connect <id>` | Connect any catalog or custom `stdio`/`sse` MCP server via Vidur API |
| `aimiddleware mcp tools [--server S]` | Inspect auto-discovered JSON schemas for connected MCP tools |
| `aimiddleware mcp call <srv> <tool> --args '{...}'` | Execute an MCP tool directly from the terminal |
| `aimiddleware skills list [--search Q]` | List catalog skills, domain clusters, and local `SKILL.md` manifests |
| `aimiddleware skills install <slug>` | Install/register an Agentic Skill into `vidur.db` |
| `/sessions`, `/new`, `/load`, `/rename`, `/delete` | Manage persistent chat sessions shared with Desktop Studio |
| `/models`, `/model <id>` | Switch active local/FreeToken/cloud models mid-conversation |
| `/skill add <slug>`, `/skill remove <slug>` | Attach or detach skills for the active session |
| `/traces` | Print JSON tool execution traces from the previous turn |

</details>

#### Step 4 · Verify Seamless Desktop Studio Parity

```bash
aimiddleware serve --with-ui
```

Open **Intelligence Hub** (`http://localhost:5173`) to see the exact same CLI conversation, attached skill chips, and **Live Telemetry** MCP execution traces synced automatically via Vidur `:8000`.

---

## 💻 Landing Page Web Portal Development

Built with **TanStack Start**, **TanStack Router**, **React 19**, **Tailwind CSS**, and **Supabase**.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Production build + postbuild LFS binary pruning
npm run test     # Vitest suite
```

---

## 📄 License

Proprietary commercial software — **no community edition and no AGPL license**.
Use AI Middleware on the 30-Day Trial, then on a paid tier (Sprint $4,500 with
100% Year-1 credit and money-back technical SLA · Commercial Sovereign Node
$18,000/yr · Agency Partner $12,000/yr wholesale). See [`/pricing`](./src/routes/pricing.tsx),
[`LICENSE`](./LICENSE), and the Paid Pilot SOW at
[`public/docs/paid-pilot-sow.md`](./public/docs/paid-pilot-sow.md).
Proprietary SKHY defense models are separate and not licensed under these tiers.
© 2026 **AI Middleware / SKAND TECHNOLOGIES SDN BHD**.
