# Implementation Plan: Live Installer Download Counters + Visitor Map Dashboard

## Overview

Add real, self-hosted analytics to the AI Middleware landing page:

1. **Download analytics** — a grand total plus per-installer download counts (by tier, OS and file format), shown inline in the existing `InstallersSection` and in a dedicated dashboard.
2. **Traffic analytics** — total page views, unique visitors, a WordPress/Jetpack-style world map of where visits come from, top countries, top pages, a 30-day trend and a recent-activity feed.

Everything is first-party: no third-party analytics script, no cookies, no raw IP addresses stored. Events are captured by server routes, geolocated by the Netlify edge, aggregated into Netlify Blobs, and rendered on a new `/stats` page (plus compact counts on the home page).

**This document is a plan only. No production code has been written yet.**

## What the repo already tells us

| Fact | Evidence | Consequence |
| --- | --- | --- |
| Hosted on **Netlify** | `aimiddleware.io` → `Server: Netlify`, `X-Nf-Request-Id`, `Cache-Status: Netlify Durable`; `netlify.toml` with `NITRO_PRESET=netlify` | Use Netlify Functions primitives, not Cloudflare D1/KV |
| TanStack Start + Nitro | `src/server.ts`, `src/routes/*`, `.output/server/wrangler.json` (local default preset) | Server routes via `createFileRoute('/api/...')({ server: { handlers } })` |
| No database/backend today | Waitlist posts to `formsubmit.co`; no `.netlify`, `.env`, or DB code | We must add a store; zero-provisioning Netlify Blobs is the lowest-risk option |
| Installer URLs are computed inline in the component | `InstallersSection.tsx` builds `media.githubusercontent.com` LFS URLs per tier/OS | Download tracking needs a single artifact catalog shared by UI + API |
| Availability gating exists and is tested | `LATEST_INSTALLER_AVAILABILITY`, `installers-availability.test.ts` | Tracking must preserve "disabled / Rebuilding" behaviour |
| Square, token-based design system | commit `816a48e`, `styles.css`, `rounded-none` everywhere | Dashboard must use `rounded-none`, `border-border`, `bg-card`, `font-mono` accents |
| Tests: Vitest + jsdom + Testing Library | `vitest.config.ts`, `src/test/*` | Add pure-function tests + component tests; no new test runner |

## Architecture Decisions

1. **Store: Netlify Blobs (recommended).** `@netlify/blobs` is auto-provisioned inside Netlify Functions, needs no credentials or migrations, and supports atomic conditional writes (`onlyIfNew`, `onlyIfMatch`) which we use for counters. A single site-wide store named `analytics`. No external Postgres/Neon service is added. Trade-off: no SQL `GROUP BY`; aggregation is done in JS from per-day documents (small, bounded).
2. **Aggregates, not raw event logs.** Each page view / download mutates two small documents (`totals`, `day/YYYY-MM-DD`) plus one `seen/...` marker for unique visitors. No unbounded row growth, no IP storage, and only ~31 blob reads for a 30-day summary (cached 60 s per isolate and at the CDN).
3. **Writes are fire-and-forget.** Handlers respond immediately (204/302) and persist inside `context.waitUntil(...)` obtained from `getContext()` (`@netlify/functions`, designed for framework wrappers). Failed writes are logged, never user-visible.
4. **Geo source chain:** `getContext().geo` → `x-nf-geo` header (base64 JSON) → `request.cf` (Cloudflare, for portability) → `null`. When geo is unavailable the event is still counted without coordinates and the UI labels the map data as partial. This keeps local dev and any future host working.
5. **Download tracking via redirect, never proxying.** `/api/download/<artifactId>` validates an allow-listed ID, records the event, then `302`s to the real GitHub/LFS URL (HEAD supported). Large binaries (`.exe`, `.pkg`, `.deb`, `.tar.gz`) never pass through the function.
6. **One artifact catalog as the single source of truth.** `src/data/download-artifacts.ts` derives its entries from `INSTALLER_TIERS` + the same LFS URL rules currently inlined in `InstallersSection`, exposing stable IDs like `core.windows.exe`, `tier4-apple-mlx.macos.pkg`, `core.linux.deb`, `wheel`. UI links and API validation both read it.
7. **Dashboard is a route, not a section.** `/stats` (lazy-loaded, code-split) with Navbar/Footer; the home page only gains compact counters in `InstallersSection` (plus total downloads and a link). This keeps the marketing page fast.
8. **No heavy map dependency.** Use a bundled Natural Earth 110m country topology (`world-atlas`) rendered as SVG with an equirectangular projection and country bubbles; no OSM tiles, no Leaflet, no API keys, no external requests. `topojson-client` converts once and the result is memoized. An accessible ranked-country table mirrors the map.
9. **Privacy by design.** No cookies, no raw IPs, no user IDs. A daily-salted hash of IP + UA identifies a visitor for uniqueness only. Display is country-level (city only in a short "recent activity" list). Honour `DNT` and `Sec-GPC`, filter bots/prefetch, and provide an `ANALYTICS_DISABLED` kill switch.
10. **Never fake production numbers.** The in-memory fallback is seeded with clearly-labelled sample data **only in development**; production starts at zero and the UI shows a real empty state. `mode` (`live`/`memory`) and `seeded` flags are returned by the API and surfaced as a badge.

### Data model (Blobs store `analytics`)

```ts
// key: totals
{ views: number; downloads: number; uniqueVisitors: number; firstSeenAt: string; lastEventAt: string }

// key: day/2026-12-14
{
  date: "2026-12-14",
  views: number,
  downloads: number,
  uniqueVisitors: number,
  countries: { MY: { v: 21, d: 3, lat: 3.1, lon: 101.7, name: "Malaysia" }, ... },
  artifacts: { "core.windows.exe": 4, ... },
  paths: { "/": 55, "/tutorials": 12, ... },
  recent: [ { t: 1765..., k: "view" | "download", cc: "MY", city: "Kuala Lumpur", p: "/" } ] // capped at 20
}

// key: seen/2026-12-14/<dailyHash>  (value "1", onlyIfNew → atomic first-sighting)
```

Retention is automatic by design (365 daily docs ≈ 365 small objects; no cron needed). Reset = `deleteAll()` on the store, documented in the runbook.

### API contract

```http
POST /api/analytics/visit          -> 204, body { path } (same-origin, ≤512 B)
GET  /api/analytics/downloads      -> 200, { mode, generatedAt, total, byArtifact, byTier }
GET  /api/analytics/summary?days=30-> 200, { mode, seeded, generatedAt, totals, series[],
                                              countries[], paths[], artifacts[], recent[] }
GET  /api/download/:artifactId     -> 302 to real file (404 for unknown ID, records event)
```

`summary` is `Cache-Control: public, max-age=60, stale-while-revalidate=300`; `visit`/`download` are `no-store`.

---

## Task List

### Phase 1 — Foundation: catalog, aggregation, storage

#### Task 1: Central installer artifact catalog
**Description:** Create `src/data/download-artifacts.ts` that derives every downloadable artifact from `INSTALLER_TIERS` and `WHEEL_DOWNLOAD_URL` using the exact LFS/release URL rules currently inlined in `InstallersSection`. Export a typed `DownloadArtifact` (`id`, `tierId`, `os`, `format`, `label`, `version`, `url`, `available`, `external`), `DOWNLOAD_ARTIFACTS`, `getDownloadArtifact(id)` and `trackedDownloadUrl(id)`.

**Acceptance criteria:**
- [ ] 40 artifacts exist: Windows 5 tiers × {exe, bat}, macOS 3 tiers × {pkg, binary, sh}, Linux 5 tiers × {binary, deb, tar.gz, sh}, plus the wheel.
- [ ] IDs are stable and unique (`<tier>.<os>.<format>`; wheel is `wheel`).
- [ ] `available` mirrors `LATEST_INSTALLER_AVAILABILITY` for that tier/OS.
- [ ] Every URL produced equals the URL the current `InstallersSection` would render (parity test).
- [ ] No existing availability test changes.

**Verification:** `npm test` (new `download-artifacts.test.ts` green), `npx tsc --noEmit`.
**Dependencies:** None.
**Files likely touched:** `src/data/download-artifacts.ts`, `src/test/download-artifacts.test.ts`.
**Estimated scope:** Small.

#### Task 2: Analytics domain types + pure aggregation
**Description:** Define the event/day/summary types and pure functions that turn events into day documents and day documents into a dashboard summary. Include privacy/UA helpers so they are testable without a server.

**Acceptance criteria:**
- [ ] `applyView` / `applyDownload` are immutable, bounded (recent list capped, path length capped), and merge country/artifact/path counters correctly.
- [ ] `summarize` produces totals, zero-filled daily series, sorted top countries (with lat/lon), top pages, per-artifact counts and per-tier rollups.
- [ ] `isBot` rejects common crawlers/prefetch (`Sec-Purpose: prefetch`), `normalizePath` strips query/hash and rejects non-relative paths, `hashVisitor` is salted per UTC day and never returns the input.
- [ ] All functions are deterministic under a fixed clock/seed.

**Verification:** `npm test` (new aggregate/privacy tests), `npx tsc --noEmit`.
**Dependencies:** None.
**Files likely touched:** `src/lib/analytics/types.ts`, `src/lib/analytics/aggregate.ts`, `src/lib/analytics/privacy.ts`, `src/test/analytics-aggregate.test.ts`.
**Estimated scope:** Medium.

#### Task 3: Storage adapters + server service
**Description:** Add a small `AnalyticsStore` interface with two implementations: `BlobsAnalyticsStore` (lazy-imported `@netlify/blobs`, conditional-write retries with jitter, strong reads for summaries) and `MemoryAnalyticsStore` (development/tests, seeded sample data flagged as seeded). Add `src/lib/analytics/server.ts` that picks the adapter, exposes `recordView`, `recordDownload`, `getSummary`, `getDownloadCounts`, memoizes summaries for 60 s per isolate and exposes `waitUntil` when available.

**Acceptance criteria:**
- [ ] Concurrent increments never lose a write in the fake-store tests (etag conflict → re-read → retry; max 5 attempts).
- [ ] If Blobs is unavailable (no Netlify context, import failure), the service falls back to memory and reports `mode: "memory"`, `seeded: true` in dev.
- [ ] Summary reads use strong consistency and never throw to the route (degrade to empty + `mode`).
- [ ] `waitUntil` is used when present; failures are logged once and swallowed.

**Verification:** `npm test` (new store tests with a fake etag store), `npx tsc --noEmit`.
**Dependencies:** Task 2.
**Files likely touched:** `src/lib/analytics/store.ts`, `memory-store.ts`, `blobs-store.ts`, `server.ts`, `src/test/analytics-store.test.ts`.
**Estimated scope:** Medium.

#### Task 4: Tracking + redirect server routes
**Description:** Implement the four server routes. A shared `src/lib/analytics/request.ts` resolves geo (Netlify context → `x-nf-geo` → `request.cf`), client IP only for hashing, device class and bot/prefetch detection.

**Acceptance criteria:**
- [ ] `POST /api/analytics/visit` returns 204 for valid same-origin beacons, 204 (silently ignored) for DNT/GPC/bots, 400/413 for bad or oversized payloads, 403 for cross-origin `Origin`.
- [ ] `GET /api/download/:id` 302s to the catalog URL, supports HEAD, 404s unknown IDs, and never forwards an arbitrary URL (no open redirect). Prefetch requests are not counted.
- [ ] `GET /api/analytics/downloads` returns total + per-artifact counts with 60 s cache headers.
- [ ] Counters increment exactly once per request (verified with the memory store in tests).
- [ ] Geo payload from `x-nf-geo` is parsed into `{country, city, lat, lon}`; missing geo still counts.

**Verification:** `npm test` (route/helper tests with synthetic `Request`s), `npx tsc --noEmit`, manual dev `curl` of all four endpoints.
**Dependencies:** Tasks 1, 3.
**Files likely touched:** `src/routes/api/analytics/visit.ts`, `src/routes/api/analytics/downloads.ts`, `src/routes/api/download/$artifactId.ts`, `src/lib/analytics/request.ts`, `src/test/analytics-routes.test.ts`.
**Estimated scope:** Medium.

#### Checkpoint: Tracking foundation
- [ ] `npm test` and `npx tsc --noEmit` pass.
- [ ] `npm run lint` passes.
- [ ] Local dev: visiting pages then `GET /api/analytics/summary` shows views; `GET /api/download/core.windows.exe` 302s; unknown id 404s.
- [ ] Review with human before touching visible UI.

### Phase 2 — Instrumentation

#### Task 5: Tracked download links + live counts in `InstallersSection`
**Description:** Replace the component's inline URL construction with catalog lookups routed through `trackedDownloadUrl`, preserve availability gating and target behaviour (external opens in a new tab; tracked links are same-origin), and display download counts: a badge per artifact action ("1,204"), a per-tier total, and a single "N total downloads · View live stats" line linking to `/stats`.

**Acceptance criteria:**
- [ ] Every enabled download action points at `/api/download/<id>`; disabled "Rebuilding" buttons remain disabled and uncounted.
- [ ] Counts load client-side via TanStack Query (`/api/analytics/downloads`, 60 s refetch) with skeleton then real values; zero-state renders "—" not a fake number; SSR never blocks on analytics.
- [ ] Wheel, `.bat` and `.sh` links are also tracked.
- [ ] Existing availability behaviour and copy are unchanged; no LFS binaries are modified or committed.
- [ ] A test asserts every enabled action's `href` starts with `/api/download/` and maps to a valid catalog ID.

**Verification:** `npm test`, `npx tsc --noEmit`, manual click-through in dev (each OS/tier).
**Dependencies:** Tasks 1, 4.
**Files likely touched:** `src/components/InstallersSection.tsx`, `src/test/installers-tracking.test.tsx`.
**Estimated scope:** Medium.

#### Task 6: Page-view beacon
**Description:** Add an `<AnalyticsTracker />` to the root component that records one view per pathname change using `navigator.sendBeacon` (fetch `keepalive` fallback), skipping query/hash, `?analytics=0`, DNT/GPC, and dev environments unless `?analytics=1`.

**Acceptance criteria:**
- [ ] Exactly one event per distinct pathname per navigation, including SSR hydration (no double count) and back/forward.
- [ ] Re-navigating to the same path does not spam events (dedupe within 30 s).
- [ ] No event when DNT/GPC is set, in jsdom/tests, or in dev without the opt-in flag.
- [ ] Tracker renders nothing and adds no layout/CLS.

**Verification:** `npm test` (hook tests with mocked router state + `sendBeacon`), manual dev verification via `?analytics=1`.
**Dependencies:** Task 4.
**Files likely touched:** `src/components/AnalyticsTracker.tsx`, `src/hooks/use-page-view.ts`, `src/routes/__root.tsx`, `src/test/analytics-tracker.test.tsx`.
**Estimated scope:** Small.

#### Checkpoint: Instrumentation
- [ ] Every installer click increments the right artifact counter.
- [ ] Page navigation increments views without duplicates.
- [ ] Home page renders identically when the analytics API is unavailable.
- [ ] Human review of the inline counters.

### Phase 3 — Dashboard (`/stats`)

#### Task 7: Summary API
**Description:** Add `GET /api/analytics/summary` with `days` clamped to `7 | 30 | 90` (default 30), returning the dashboard payload plus `mode`, `seeded`, `generatedAt`; add CDN cache headers and an optional weak ETag.

**Acceptance criteria:**
- [ ] Invalid/oversized `days` values fall back to 30 (no 500s).
- [ ] Payload includes zero-filled series and all catalog artifacts with zero counts.
- [ ] `Cache-Control: public, max-age=60, stale-while-revalidate=300`; no PII in the payload.
- [ ] Memory-mode payload is marked `seeded` so the UI can label it.

**Verification:** `npm test`, manual `curl` in dev.
**Dependencies:** Task 3.
**Files likely touched:** `src/routes/api/analytics/summary.ts`, `src/test/analytics-summary.test.ts`.
**Estimated scope:** Small.

#### Task 8: World visitor map component
**Description:** Build `src/components/stats/WorldMap.tsx`: bundled Natural Earth 110m countries topology rendered with an equirectangular projection, country bubbles sized/coloured by visits (toggle to downloads), hover/focus tooltip with country, views, downloads and share, legend, "no geo data yet" state, and a visually-hidden ranked country table for screen readers.

**Acceptance criteria:**
- [ ] Renders without any network requests (no tiles, no keys) at mobile and desktop widths.
- [ ] Bubbles are positioned from country lat/lon; radius scales sub-linearly and is capped.
- [ ] Tooltip is keyboard accessible; colours meet contrast on the site theme; works in light and dark.
- [ ] Projection/point-aggregation helpers are unit tested with known coordinates.
- [ ] Topology data is dynamically imported so it does not enter the home-page bundle.

**Verification:** `npm test` (projection/aggregation + render with fixture), `npx tsc --noEmit`, visual check.
**Dependencies:** Task 2.
**Files likely touched:** `src/components/stats/WorldMap.tsx`, `src/components/stats/world-map-data.ts`, `src/test/world-map.test.tsx`.
**Estimated scope:** Medium.

#### Task 9: Downloads panel
**Description:** Build the downloads panel: headline total downloads, per-tier rows (tier name, OS availability, format chips with counts, tier total, share bar vs the top tier), wheel/scripts included, empty state, and an "as of" timestamp.

**Acceptance criteria:**
- [ ] Total equals the sum of all artifact counts (tested with a fixture).
- [ ] Each tier groups its formats and shows individual counts (matching the request for "individual download of each installer").
- [ ] Zero counts render a clean empty state, not `NaN`/`undefined`.
- [ ] Layout is responsive and uses the site's square design tokens.

**Verification:** `npm test`, `npx tsc --noEmit`.
**Dependencies:** Tasks 1, 7.
**Files likely touched:** `src/components/stats/DownloadsPanel.tsx`, `src/test/downloads-panel.test.tsx`.
**Estimated scope:** Medium.

#### Task 10: Traffic panel
**Description:** Build KPI cards (page views, unique visitors, countries, downloads), a 30-day trend chart with the already-installed `recharts`, top pages, top countries with progress bars and flags, and a recent-activity feed using relative times.

**Acceptance criteria:**
- [ ] The period selector (7/30/90) drives the summary request and re-renders chart/cards.
- [ ] Numbers are formatted with `Intl.NumberFormat`; relative times are correct and update on refetch.
- [ ] Chart has an accessible table/summary fallback and does not overflow on mobile.
- [ ] Empty/partial modes show an explanatory notice rather than blank cards.

**Verification:** `npm test` (fixture render + period switch), `npx tsc --noEmit`.
**Dependencies:** Task 7.
**Files likely touched:** `src/components/stats/TrafficPanel.tsx`, `src/components/stats/KpiCard.tsx`, `src/test/traffic-panel.test.tsx`.
**Estimated scope:** Medium.

#### Task 11: `/stats` route + navigation
**Description:** Assemble the dashboard at `src/routes/stats.tsx` with Navbar/Footer, head/meta/canonical, loading skeletons, error-with-retry, live/sample badge, auto-refresh toggle (60 s), privacy note, and add a "Live Stats" link to the Navbar (desktop + mobile) and Footer. Add the route to `public/sitemap.xml` if the page is public.

**Acceptance criteria:**
- [ ] `/stats` renders all four areas: map, downloads, traffic, recent activity.
- [ ] Loading, error, empty, memory-mode and live-mode states are all covered.
- [ ] Nav links work on desktop and mobile; active route styling matches other routes.
- [ ] Page has a unique title/description/canonical and no hydration errors.
- [ ] Auto-refresh can be paused and stops on unmount.

**Verification:** `npm test`, `npx tsc --noEmit`, `npm run build`, manual mobile/desktop pass.
**Dependencies:** Tasks 8, 9, 10.
**Files likely touched:** `src/routes/stats.tsx`, `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `public/sitemap.xml`, `src/test/stats-route.test.tsx`.
**Estimated scope:** Medium.

#### Checkpoint: Dashboard
- [ ] `/stats` shows live aggregates, a readable map, per-installer counts and the trend chart.
- [ ] Home page inline counters agree with the dashboard totals.
- [ ] Build succeeds for the Netlify target (`NITRO_PRESET=netlify npm run build`).
- [ ] Human review of layout and copy before hardening.

### Phase 4 — Hardening, docs, production verification

#### Task 12: Abuse + privacy hardening
**Description:** Add bot/prefetch filtering at the route boundary, a lightweight in-isolate rate limit and per-day cap guard, payload/size limits, `ANALYTICS_DISABLED` kill switch, bounded `recent`/`paths` arrays, and a plain-language privacy note on `/stats`. Document the lawful basis and retention.

**Acceptance criteria:**
- [ ] `ANALYTICS_DISABLED=1` makes ingest routes no-ops while the dashboard keeps its last aggregate.
- [ ] Oversized payloads, unknown fields, non-path input, cross-origin beacons and prefetches cannot write.
- [ ] No raw IP, email, or user agent text is persisted (UA is reduced to a device class).
- [ ] The privacy note states what is collected, why, where it is stored and how to opt out (DNT/GPC).
- [ ] All hardening behaviour is unit tested.

**Verification:** `npm test`, `npx tsc --noEmit`, manual abuse checks (`curl` with spoofed headers).
**Dependencies:** Task 11.
**Files likely touched:** `src/lib/analytics/request.ts`, `src/lib/analytics/guards.ts`, `src/components/stats/PrivacyNote.tsx`, `src/test/analytics-guards.test.ts`.
**Estimated scope:** Medium.

#### Task 13: Ops runbook + README
**Description:** Write `docs/analytics.md` covering architecture, blob key schema, geo fallback chain, how to inspect/reset data from the Netlify Blobs UI, environment flags, local-dev limitations (memory mode), caching, cost notes, troubleshooting and rollback. Link it from the README portal section.

**Acceptance criteria:**
- [ ] A new maintainer can explain and operate the system from the doc alone.
- [ ] Reset/disable/rollback procedures are copy-pasteable.
- [ ] The doc explicitly states production starts at zero and sample data is dev-only.
- [ ] README links to the new doc and `/stats`.

**Verification:** doc review; `npm run lint` (no code impact).
**Dependencies:** Task 12.
**Files likely touched:** `docs/analytics.md`, `README.md`.
**Estimated scope:** Small.

#### Task 14: Production verification on Netlify
**Description:** Deploy a preview and verify the real platform behaviour end to end: geo present, blobs persisted across invocations and a redeploy, downloads redirect for large files, cache headers, no sample data in production, counters accurate after a controlled set of requests.

**Acceptance criteria:**
- [ ] `POST /api/analytics/visit` returns 204 and a new `day/<today>` blob appears in the Netlify Blobs UI with country/city.
- [ ] Two sequential requests from different regions (or two preview sessions) both persist; totals survive a new deploy.
- [ ] `GET /api/download/core.macos.pkg` (HEAD and GET) 302s and the browser downloads the file.
- [ ] `/stats` shows `live` mode; home page counts match; sample data never appears.
- [ ] No uncaught errors in function logs; function duration stays within budget.

**Verification:** manual checklist against the deployed preview; capture screenshots/URLs in the PR.
**Dependencies:** Tasks 1–13.
**Files likely touched:** none (verification only).
**Estimated scope:** Small.

#### Checkpoint: Complete
- [ ] All acceptance criteria met; every box above ticked.
- [ ] `npm test`, `npx tsc --noEmit`, `npm run lint`, `NITRO_PRESET=netlify npm run build` all pass.
- [ ] LFS files under `public/downloads/**` untouched.
- [ ] Ready for human sign-off.

---

## Risks and Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Netlify geo context unavailable inside the Nitro handler | High (no map) | Fallback chain (getContext → `x-nf-geo` → `request.cf`), verify in Task 14 early, count views without geo and show a partial-data notice |
| Blobs eventual consistency / concurrent writes | Medium (small count drift) | Conditional writes with retries, strong reads for summaries, 60 s cache, tolerance documented |
| Analytics writes slow the function or cost too much | Medium | `waitUntil` after response, two documents per event, CDN caching of reads |
| Open redirect or arbitrary file exposure | High | Allow-list artifact IDs only; no user-supplied URL, path or host |
| Large installers proxied through the function | High (timeouts/cost) | 302/307 redirect only; support HEAD; never stream binaries |
| Spam / crawler inflation | Medium | Bot+prefetch filtering, same-origin beacon check, in-isolate rate limit, DNT/GPC, no indexing of API |
| Public dashboard leaks business/visitor data | Medium | Aggregates only, country-level display, no raw events, optional access token (see open questions) |
| Local build uses Cloudflare target while prod is Netlify | Medium (build surprises) | Keep adapters runtime-agnostic; verify with `NITRO_PRESET=netlify npm run build`; no Cloudflare-only imports |
| Bundle bloat from map topology | Low | 110m dataset only, dynamic import inside `/stats`, no tile requests |
| Dirty worktree with rebuilt LFS binaries | Medium (bad commit) | Work on a feature branch; never stage `public/downloads/**`, `.output`, `dist` |
| GDPR/consent concerns | Medium | Cookieless, hashed IP, no PII, DNT/GPC, documented basis, opt-out via site setting |

## Parallelization Opportunities

- **Safe to parallelize after Task 1–2:** Task 8 (map) is pure UI against the `Summary` type; Task 9/10 can be built against fixture payloads while Task 7 lands.
- **Must be sequential:** Task 3 → 4 (service before routes), Task 7 → 11 (API before page), Task 12 before 14.
- **Needs coordination:** Task 1 and Task 5 share the URL mapping — land Task 1 first and review parity before touching the UI.

## Open Questions

1. **Dashboard visibility:** public `/stats` linked in the nav (recommended: doubles as a trust signal), or token-gated admin view? A one-line `STATS_ACCESS_TOKEN` check can be added either way.
2. **Where counts appear:** inline counts + totals in `InstallersSection` **and** a `/stats` page (recommended), or dashboard-only?
3. **Historical baseline:** start at zero (recommended, honest) or import GitHub Release `download_count` values for release-hosted assets as a labelled baseline? LFS-hosted assets have no public count, so a baseline would only cover part of the matrix.
4. **Local Netlify emulation:** add `@netlify/vite-plugin-tanstack-start` for real Blobs/geo in `npm run dev`? Recommended **later** in a separate change — it alters the build config that currently deploys successfully through Nitro.
5. **Opt-out surface:** is the DNT/GPC + `ANALYTICS_DISABLED` switch enough, or do you also want a visible "Analytics settings" control in the footer?
