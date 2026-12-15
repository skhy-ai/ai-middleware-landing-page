# Task List: Installer Download Counters + Visitor Map

Plan: [`tasks/plan.md`](./plan.md) · Repo: `ai-middleware-landing-page` · Target host: **Netlify** (Netlify Blobs)

## Ground rules
- Work on a feature branch; do **not** stage `public/downloads/**` (LFS), `dist/`, `.output/`, `.wrangler/`.
- Verification commands: `npm test` · `npx tsc --noEmit` · `npm run lint` · `NITRO_PRESET=netlify npm run build`.
- Production numbers must be real; sample data is dev-only and must be labelled.

## Phase 1 — Foundation
- [x] **Task 1: Central installer artifact catalog** — `src/data/download-artifacts.ts` (40 artifacts, stable IDs, availability gating) + parity test. *(S)*
- [x] **Task 2: Analytics types + pure aggregation/privacy helpers** — day docs, summary, bot/path/hash helpers + tests. *(M)*
- [x] **Task 3: Storage adapters + server service** — Blobs (conditional-write retries) + memory fallback, 60 s memo, `waitUntil` + tests. *(M)*
- [x] **Task 4: Tracking + redirect routes** — `POST /api/analytics/visit`, `GET /api/analytics/downloads`, `GET /api/download/:artifactId`, geo chain helper + tests. *(M)*

### Checkpoint: Tracking foundation
- [x] Tests, typecheck and lint pass.
- [x] Dev: view → summary increments; download redirects; unknown artifact 404s.
- [x] Human review before UI work.

## Phase 2 — Instrumentation
- [x] **Task 5: Tracked download links + counts in `InstallersSection`** — catalog-driven hrefs, per-artifact/tier/total badges, react-query fetch, disabled gating preserved. *(M)*
- [x] **Task 6: Page-view beacon** — one event per pathname, sendBeacon, DNT/GPC/dev guards, no double count + tests. *(S)*

### Checkpoint: Instrumentation
- [x] Each installer click increments exactly the matching artifact.
- [x] Navigation counts once per path.
- [x] Home page unaffected when the API is down.
- [ ] Human review of inline counters. ← **you are here**

## Phase 3 — Dashboard
- [x] **Task 7: Summary API** — `GET /api/analytics/summary?days=7|30|90`, cache headers, seeded/live flags. *(S)* *(landed in Phase 1; the smoke test needed it)*
- [x] **Task 8: World map component** — bundled 110m topology, equirectangular bubbles, tooltip, legend, a11y table, lazy-loaded. *(M)*
- [x] **Task 9: Downloads panel** — grand total + per-tier/per-format counts + share bars + empty state. *(M)*
- [x] **Task 10: Traffic panel** — KPI cards, 30-day recharts trend, top pages/countries, recent feed, period switch. *(M)*
- [x] **Task 11: `/stats` route + nav/footer links + sitemap** — loading/error/empty/live states, auto-refresh, SEO head. *(M)*

### Checkpoint: Dashboard
- [x] `/stats` matches home-page counters.
- [x] Mobile + desktop pass; map has no external requests.
- [x] `NITRO_PRESET=netlify npm run build` succeeds.
- [ ] Human review of layout/copy. ← **you are here**

## Phase 4 — Hardening + Ship
- [ ] **Task 12: Abuse + privacy hardening** — bot/prefetch, rate/size caps, kill switch, privacy note, no PII + tests. *(M)*
- [ ] **Task 13: Ops runbook + README** — `docs/analytics.md` (schema, reset, flags, troubleshooting, rollback). *(S)*
- [ ] **Task 14: Production verification on Netlify** — geo blob written, survives redeploy, large-file redirects, live mode only, clean logs. *(S)*

### Checkpoint: Complete
- [ ] All plan acceptance criteria ticked.
- [ ] Full verification suite green, LFS files untouched.
- [ ] Human sign-off before merge.

## Open questions (need a decision before Phase 1)
1. Public `/stats` (recommended) vs token-gated admin?
2. Inline counts in `InstallersSection` + `/stats` (recommended) vs dashboard-only?
3. Start at real zero (recommended) vs import partial GitHub Release baselines?
4. Add Netlify Vite plugin for local Blobs/geo emulation now or later (recommended: later)?
5. Is DNT/GPC + `ANALYTICS_DISABLED` enough, or add a footer analytics opt-out control?
