# LinkedIn Post Bank — AI Middleware

Every idea below is grounded in something **built and testable today** — no roadmap
futures dressed as shipped features. Each post carries an evidence tag so you know
exactly what you can claim without blinking.

- **Site:** https://aimiddleware.io · **Live stats:** https://aimiddleware.io/stats
- **Company:** SKAND TECHNOLOGIES SDN BHD, Kuala Lumpur, Malaysia
- **Version:** v0.2.0 (released Dec 15, 2026) · Desktop Studio Cockpit launches Jan 15, 2027 (waitlist)

## Evidence key

| Tag | Meaning | Safe to claim |
|---|---|---|
| **LIVE** | Run/verified on this machine or production site, Dec 15–16, 2026 | "We did this, watch it" |
| **CAPTURED** | Exit-0 recorded output in the live demo (`src/data/cli-recording.json`, 16 scenes) | "Recorded from the real CLI" |
| **TESTED** | Covered by automated tests (landing vitest suite; core suites named in `CONSTRAINTS.md`: recipe/CLI e2e, 15-check CLI harness, security) | "Tested" |
| **BUILT** | Implemented and live in repo/site, but no end-to-end demo capture yet | Explainer framing only — no "watch it do X" proof claims |
| **PRE-LAUNCH** | Built in repo, launches Jan 15, 2027 | Waitlist/teaser framing only |

## Built & tested inventory (what the posts may claim)

| Feature | Evidence |
|---|---|
| CLI Command Center hubs/menus (`aimiddleware` bare) | LIVE + CAPTURED + TESTED (`test_cli_interactive_exhaustive_e2e.py`) |
| Quickstart recipe → text model load → chat (SmolLM2-360M-GGUF, `missing_packages: []`) | LIVE (core-cwd capture) + TESTED (`test_quickstart_chat_*`) |
| Interactive chat REPL, sessions, model select | LIVE + CAPTURED |
| `/skill add vercel/agent-browser` in-session attach | LIVE (captured twice, Dec 16) |
| Skills registry (117 available / 1 installed observed via `:8000` API) + 30 published skills in `skhy-ai/ai-middleware-skills` | LIVE + BUILT (`/tools` catalog live) |
| Route/model hot-swap CLI (`route swap`) | CAPTURED (exit 0 in demo) |
| Hot-swap playground widget (homepage) | BUILT — **simulated showcase**, does not execute swaps |
| Quantum Vault status/inspect (ML-KEM-768 hybrid string) | LIVE (`status` output) + CAPTURED |
| Vault seal | BUILT (docs/tlm expected outputs) — not in the 16 demo scenes |
| Onboard wizard + tier-detect | CAPTURED + TESTED (hub dispatch tests) |
| Models search / check-compute / download | CAPTURED (exit 0) |
| Tasks add, recipe run (`generic_e2e`) | CAPTURED (exit 0) |
| MCP tools list + offline science call (`orbital_kinematics`) | CAPTURED (exit 0) |
| Network status; firewall/connectivity modes | LIVE (health lines) + CAPTURED (status scene); mode enforcement BUILT (code/docs) |
| VRAM pool / FreeToken hybrid status | LIVE (`status` telemetry output) |
| Knowledge: Odoo ontology build + receipt/email extract → TrustGraph | CAPTURED (full JSON outputs in demo) |
| Cloud deploy template generation | CAPTURED (exit 0) |
| DataC ingestion/quarantine/chunking | BUILT in core CLI (`datac` commands) — **no demo capture yet** |
| First-party analytics + `/stats` (Blobs, daily-salted hashing, map) | TESTED (146 landing tests) + LIVE in production (verified Dec 15–16, incl. persistence fix `a524410`) |
| Tier installers (Win/macOS/Linux + wheel), availability gating | BUILT + TESTED (landing installer tests); binaries in `public/downloads/` |
| ROI calculator | BUILT (live component) — math not independently audited |
| SKHY-TAM case study page | BUILT (live page; claims are the page's own) |
| Desktop Studio (Electron: ChatPlayground, Models, DAG…) | PRE-LAUNCH — built in `ai-middleware-desktop-ui`, renderer dist + Dec 13 demo clip exist; launches Jan 15, 2027 |

## Assets you can attach

| Asset | Where |
|---|---|
| CLI walkthrough MP4 (2:49 — quickstart chat + skill attach first) | `public/recordings/aimiddleware-cli-demo.mp4` → live at aimiddleware.io `#cli-demo` |
| 16 CLI snapshot PNGs (onboarding, vault, hot-swap, MCP, quickstart-chat…) | `public/screenshots/cli-*.png` |
| Live visitor/download counters | https://aimiddleware.io/stats |

## Posting rules

1. Hook in the first two lines (mobile truncation).
2. One link max in the body, or link in first comment.
3. Match the claim to the evidence tag — LIVE/CAPTURED can be shown; BUILT is explained, not "proven"; PRE-LAUNCH is teased as coming.
4. End with a question. Cadence: demo → idea → proof rotation, 2–3/week.
5. Never invent metrics. The only public numbers are the ones on `/stats` itself.

---

## A. Launch & proof

### 1. "We just shipped v0.2.0 — and you can watch every download land, live."
- **Evidence:** LIVE + TESTED (analytics in production; counters verified Dec 15–16)
- **Format:** Text + link to `/stats` · **CTA:** "Open the live page and watch the first downloads arrive."
- **Tags:** `#BuildInPublic #OpenSource #AIInfrastructure`

### 2. "Your website's stats page shouldn't need Google Analytics."
- **Evidence:** TESTED + LIVE (`/stats` built, 146-test suite, Blobs-backed in prod)
- **Points:** Cookieless first-party analytics; daily-salted SHA-256(IP+UA) dedupe; no raw IPs stored; DNT/GPC honoured; bundled Natural Earth map (zero external map requests — verified in browser network log).
- **CTA:** "Would you ditch third-party analytics if your own stack did this?"
- **Tags:** `#Privacy #WebAnalytics #SelfHosted`

### 3. "16 CLI workflows. One video. Zero installs to watch it."
- **Evidence:** CAPTURED (all 16 scenes exit 0; section Playwright-verified 28/28)
- **Format:** Video post (attach the MP4) · **CTA:** "Which workflow would you run first?"
- **Tags:** `#CLI #DeveloperTools #ProductDemo`

### 4. "60 seconds from download to chatting with your own local model."
- **Evidence:** LIVE (quickstart recipe capture, core cwd: `missing_packages: []`)
- **Format:** First-30-seconds clip of the walkthrough
- **Points:** Hub [1] Quickstart loads the on-disk text model and opens chat — no cloud keys, no DB setup. Note the honest detail: it's the *text* model path; vision models carry extra runtime deps.
- **CTA:** "Full walkthrough linked in comments."
- **Tags:** `#Quickstart #LocalAI #Terminal`

## B. The hot-swap manifesto

### 5. "Your application code should never know which model answered."
- **Evidence:** CAPTURED (`route swap` exit 0) + BUILT (Task Contract client in scenes/docs)
- **Format:** Text manifesto · **CTA:** "When did a model deprecation last force a code change on you?"
- **Tags:** `#AIArchitecture #MLOps #NoLockIn`

### 6. "We swapped the model mid-flight. The app didn't notice."
- **Evidence:** CAPTURED for the real CLI swap; the homepage playground is a **simulated showcase** — frame it as "try the explainer, then watch the real CLI do it in the video"
- **Format:** Video (CLI hot-swap scene) + playground link in first comment
- **Tags:** `#HotSwap #AIGateway #DevTools`

### 7. "Vendor SDKs are technical debt with an API key."
- **Evidence:** BUILT (contract model is the product's core claim; opinion post, no demo proof needed)
- **Format:** Opinion text · **CTA:** "Hardest lock-in you've escaped?"
- **Tags:** `#SoftwareEngineering #TechDebt #AI`

### 8. "Acoustic, RF, and video models — one contract, swapped live."
- **Evidence:** BUILT (case study page live; treat as partner story, not independently benchmarked)
- **Format:** Carousel from the case study page · **Link:** in comments
- **Tags:** `#EdgeAI #CaseStudy #DefenseTech`

## C. Sovereign security

### 9. "Air-gapped AI isn't a vibe. It's three firewall modes."
- **Evidence:** BUILT (modes implemented per core code/`llms.txt`; `network status` CAPTURED) — explainer-grade: don't claim a live firewall demo until captured
- **Points:** `online` → `model-download-only` (HF/ollama allowlisted) → `air-gapped` (offline, loopback-only, OS firewall via netsh/ufw/pfctl).
- **CTA:** "Which mode would your compliance team pick?"
- **Tags:** `#Cybersecurity #AirGapped #SovereignAI`

### 10. "Your API keys are already obsolete — quantum included."
- **Evidence:** LIVE (vault `UNLOCKED`, ML-KEM-768-Hybrid-SHA3 + X25519 + AES-256-GCM string in `status`) + CAPTURED (`vault inspect`)
- **Format:** Text + vault snapshot PNG · **CTA:** "Harvest-now-decrypt-later is not paranoia. Thoughts?"
- **Tags:** `#PostQuantum #Security #Encryption`

### 11. "RAG ingests garbage. DataC quarantines it first."
- **Evidence:** BUILT in core CLI (`datac` ingestion/quarantine/chunking implemented; `datac_rss_state.json` exercised in-repo) — **capture a DataC scene before posting a proof version**; explainer version is safe today
- **CTA:** "How do you sanitise documents before they hit your LLM?"
- **Tags:** `#RAG #DataEngineering #AISecurity`

### 12. "We delete your IP address before we count you."
- **Evidence:** TESTED (privacy helpers + analytics suite) + LIVE (production `/stats`)
- **Points:** Daily-salted hashing; bot/prefetch excluded; DNT/GPC honoured; aggregate counters only.
- **CTA:** "Should this be the default for every site?"
- **Tags:** `#PrivacyByDesign #GDPR #WebAnalytics`

## D. Hardware freedom & cost

### 13. "No GPU? Your CPU already runs this."
- **Evidence:** CAPTURED (onboard + tier-detect scene) + TESTED (hub dispatch) + BUILT (Tier 0 installers; OpenVINO conversion documented)
- **CTA:** "Oldest hardware you'd trust with local AI?"
- **Tags:** `#LocalAI #EdgeComputing #CPU`

### 14. "8GB GPU + your system RAM = a bigger model than you think."
- **Evidence:** LIVE (`status` shows Dynamic VRAM Pool: GPU VRAM + host RAM, Iris Xe shared pool on this host) + CAPTURED (tier-detect/onboard)
- **CTA:** "What's actually in your VRAM pool?"
- **Tags:** `#GPU #AIHardware #CostOptimization`

### 15. "Apple Silicon devs: MLX-native, not emulated."
- **Evidence:** BUILT (Tier 4 arm64 `.pkg` installers in `public/downloads/`) — not demo-verified on this Windows host; explainer framing
- **CTA:** "M-series owners — what are you running locally?"
- **Tags:** `#AppleSilicon #MLX #MacDev`

### 16. "Run your own AI bill through the calculator. We'll wait."
- **Evidence:** BUILT (ROI calculator live on homepage; math not independently audited — invite users to sanity-check it, don't quote savings figures)
- **CTA:** "Drop your monthly AI spend range in the comments."
- **Tags:** `#FinOps #AIROI #SaaS`

## E. Science & data

### 17. "Orbital kinematics. Offline. No API key."
- **Evidence:** CAPTURED (`mcp call … orbital_kinematics` exit 0 in demo)
- **Points:** `aimiddleware-science-eng` MCP: math, units, linear systems, FFT, orbital kinematics, stoichiometry, OLS — air-gapped.
- **CTA:** "What engineering math do you still send to the cloud?"
- **Tags:** `#Engineering #MCP #Aerospace`

### 18. "We fed it messy receipts and emails. It built a knowledge graph."
- **Evidence:** CAPTURED (full JSON outputs: ontology `ont_279595229d`, 7 nodes / 6 edges, parsed PDF + .eml records)
- **CTA:** "Your messiest document pile — invoices, tickets, lab notes?"
- **Tags:** `#KnowledgeGraph #DataC #Automation`

### 19. "Is it healthy? One command answers for all four planes."
- **Evidence:** LIVE (`status`: Vidur :8000, DataS :8001, DataC :8002, Orchestrator :8003 all ONLINE with latencies)
- **CTA:** "How many tools does your team open to answer 'is it healthy?'"
- **Tags:** `#Observability #MLOps #Telemetry`

## F. Ecosystem & build-in-public

### 20. "30 installable agent skills. One command each."
- **Evidence:** BUILT (`/tools` catalog live; 30 skills published in `skhy-ai/ai-middleware-skills` per `llms.txt`) + LIVE (registry API: 117 available, 1 installed on this host)
- **CTA:** "Which skill would your team install first?"
- **Tags:** `#AgenticAI #Skills #DevTools`

### 21. "Attach a skill mid-chat. Watch the session change."
- **Evidence:** LIVE (`/skill add vercel/agent-browser` → `[SKILL] Active session skills: ['vercel/agent-browser']`, captured Dec 16)
- **CTA:** "Skills as runtime attachments, not prompt stuffing — genius or gimmick?"
- **Tags:** `#Agents #MCP #CLI`

### 22. "Day one counters: zero. Watch us earn the first hundred."
- **Evidence:** LIVE + TESTED (counters are the real production store — currently small numbers from launch testing; screenshot `/stats` weekly)
- **CTA:** "Bookmark the stats page. Tell us when you spot the first spike."
- **Tags:** `#BuildInPublic #Transparency #Startup`

### 23. "Poll: where does your AI actually run?"
- **Evidence:** n/a (engagement post) — follow-up comment can cite the tier/installer evidence above
- **Options:** Cloud APIs only / Local GPU / CPU-only box / Hybrid / Air-gapped island
- **Tags:** `#Poll #LocalAI #AIInfrastructure`

### 24. "On Jan 15, 2027 the Desktop Studio Cockpit opens. Waitlist is live."
- **Evidence:** PRE-LAUNCH (built in `ai-middleware-desktop-ui` — ChatPlayground/Models/DAG pages, renderer dist exists, Dec 13 demo clip of Models page; **not launched yet** — teaser framing only)
- **CTA:** "Join the waitlist from the homepage."
- **Tags:** `#ProductLaunch #DesktopApp #Waitlist`

---

## Ready-to-post drafts

### Draft 1 — Launch + demo drop (attach the MP4) · Evidence: LIVE/CAPTURED

> We just shipped v0.2.0 of AI Middleware — a sovereign AI runtime you run on your own hardware.
>
> No vendor SDKs in your code. No API keys phoning home. No model lock-in.
>
> Your app calls a task contract. We swap the model and host underneath it — live, with zero downtime and zero code edits.
>
> The 2:49 walkthrough below starts with loading a local model, attaching an agent skill, and chatting — all in the terminal. Then: quantum vault checks, hot-swapping, recipes, offline scientific MCP, and network status.
>
> Windows, macOS, Linux, and a Python wheel. Tiers from CPU-only to datacenter.
>
> 👉 Watch the counters start at real zero: aimiddleware.io/stats
>
> Which workflow would you run first?

### Draft 2 — Hot-swap manifesto (text only, link in first comment) · Evidence: CAPTURED + opinion
**Visual:** attach `docs/assets/linkedin-hotswap-contract.png` (2400×1254) — frozen code → Task Contract → swappable hosts.

> Your application should not know which model answered it.
>
> Mine doesn't.
>
> It calls `client.execute(task="code.review")`. The model behind that contract can change — local Qwen today, Apple MLX tomorrow, a VPC endpoint next week — and the app code doesn't change a single line.
>
> No SDK rewrites. No prompt surgery. No downtime.
>
> Hardcoding a model name is the new hardcoding a database driver in 2009. It feels fine until the provider reprices, rate-limits, or retires your model overnight.
>
> Contracts decouple intent from hosting. Hosts become a deployment detail.
>
> When did a model change last cost you a sprint?

### Draft 3 — Quickstart terminal post (attach first-30-seconds clip) · Evidence: LIVE

> 60 seconds. One terminal. Local model, live chat.
>
> `aimiddleware` → Hub [1] Quickstart → pick the model already on disk → you're chatting.
>
> No cloud keys. No database setup. No account.
>
> In the clip I also attach the Agent Browser skill mid-session with `/skill add` — skills as runtime attachments, not prompt stuffing.
>
> This is the CPU-friendly text-model path (no GPU, no vision runtimes needed). Bigger iron? Same contracts, bigger tiers.
>
> Full 16-workflow walkthrough (vault, hot-swap, MCP science, air-gap): link in comments.
>
> What's the fastest you've gone from download to first token?

### Draft 4 — Privacy/analytics angle (screenshot of /stats) · Evidence: TESTED + LIVE

> Our website stats page doesn't use Google Analytics.
>
> It uses our own CLI's data plane: page views and installer downloads aggregated on our server, visitors de-duplicated by a daily-salted hash — raw IPs are never stored. Bots and prefetchers excluded. Do Not Track honoured.
>
> The world map is drawn from a bundled dataset. Zero external requests.
>
> And it started at a real zero. No imported baselines, no vanity numbers.
>
> Live counters: aimiddleware.io/stats
>
> Should first-party, cookieless analytics be the default?

---

## Hashtag bank (pick 3–5 per post, rotate)

Core: #AIInfrastructure #SovereignAI #LocalAI #MLOps #DevTools #OpenSource #BuildInPublic
Topic: #HotSwap #AIGateway #MCP #Agents #AgenticAI #Cybersecurity #PostQuantum #Privacy #RAG #KnowledgeGraph #EdgeAI #AppleSilicon #GPU #CLI #FinOps
Company: #AImiddleware #SKHY #MalaysiaTech #KualaLumpur

## Pre-post checklist

- [ ] Evidence tag checked — claim matches LIVE / CAPTURED / TESTED / BUILT / PRE-LAUNCH strength
- [ ] Hook survives the 2-line mobile truncation (read it out loud)
- [ ] Exactly one link in body *or* first comment — not both
- [ ] Asset attached (video > carousel > screenshot > text)
- [ ] Every number/metric traceable to the site, `/stats`, or a captured output — no invented figures
- [ ] BUILT-only items framed as explainers, never as demo proof; PRE-LAUNCH framed as coming/waitlist
- [ ] Ends with a question or explicit CTA
- [ ] First comment ready: link + one extra detail (command, doc, or follow-up question)
