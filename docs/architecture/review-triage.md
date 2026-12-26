# Graph-Guided Code Review Triage

Generated: `2026-12-26T10:17:02+00:00` | **What to Fix:** 1309 | **What NOT to Fix:** 484

## What to Fix (Actionable Targets)

### `parse_errors` (0)
- _None_

### `import_cycles` (1)
- **[Required]** `src/routeTree.gen.ts` (`L1-L40`): Circular dependency across 2 modules: src/routeTree.gen.ts -> src/router.tsx -> _Extract shared types/interfaces into a lower-layer module_

### `oversized_modules` (53)
- **[Structural]** `.netlify/functions-internal/server/_libs/@netlify/blobs+[...].mjs` (`L1-L120`): 742 lines, 2 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs` (`L1-L120`): 15819 lines, 659 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_libs/@tanstack/router-core+[...].mjs` (`L1-L120`): 3010 lines, 228 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_libs/d3-color.mjs` (`L1-L120`): 464 lines, 40 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_libs/d3-scale+[...].mjs` (`L1-L120`): 1801 lines, 180 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_libs/d3-shape.mjs` (`L1-L120`): 1156 lines, 66 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_libs/decimal.js-light.mjs` (`L1-L120`): 899 lines, 19 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_libs/h3+rou3+srvx.mjs` (`L1-L120`): 805 lines, 38 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_libs/lodash.mjs` (`L1-L120`): 4779 lines, 168 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_libs/lucide-react.mjs` (`L1-L120`): 1614 lines, 0 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_libs/react+tanstack__react-query.mjs` (`L1-L120`): 683 lines, 21 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_libs/react-smooth.mjs` (`L1-L120`): 1024 lines, 34 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_libs/recharts+[...].mjs` (`L1-L120`): 12963 lines, 128 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_libs/seroval.mjs` (`L1-L120`): 402 lines, 45 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_libs/tanstack__query-core.mjs` (`L1-L120`): 3791 lines, 66 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_libs/zod.mjs` (`L1-L120`): 3542 lines, 28 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_ssr/middleware-data-BmEA6fG7.mjs` (`L1-L120`): 1177 lines, 1 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_ssr/router-DFgmNlAc.mjs` (`L1-L120`): 2604 lines, 98 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_ssr/routes-D5CZ49SK.mjs` (`L1-L120`): 3800 lines, 37 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_ssr/server-D-8NM-0A.mjs` (`L1-L120`): 1728 lines, 115 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_ssr/stats-Bd8gi9AB.mjs` (`L1-L120`): 1060 lines, 21 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.netlify/functions-internal/server/_ssr/world-110m-DNjZrzkA.mjs` (`L1-L120`): 20181 lines, 0 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/public/downloads/scripts/install_linux.sh` (`L1-L120`): 3677 lines, 0 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/public/downloads/scripts/install_macos.sh` (`L1-L120`): 3677 lines, 0 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/public/downloads/tiers/core/install_core.sh` (`L1-L120`): 3677 lines, 0 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/public/downloads/tiers/tier0-cpu/install_tier0-cpu.sh` (`L1-L120`): 3677 lines, 0 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/public/downloads/tiers/tier1-edge-gpu/install_tier1-edge-gpu.sh` (`L1-L120`): 3677 lines, 0 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/public/downloads/tiers/tier2-3-freetoken/install_tier2-3-freetoken.sh` (`L1-L120`): 3677 lines, 0 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/public/downloads/tiers/tier4-apple-mlx/install_tier4-apple-mlx.sh` (`L1-L120`): 3677 lines, 0 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/public/downloads/tiers/tier5-6-datacenter/install_tier5-6-datacenter.sh` (`L1-L120`): 3677 lines, 0 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_libs/@tanstack/react-router+[...].mjs` (`L1-L120`): 15688 lines, 654 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_libs/@tanstack/router-core+[...].mjs` (`L1-L120`): 3011 lines, 228 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_libs/lucide-react.mjs` (`L1-L120`): 1503 lines, 0 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_libs/seroval.mjs` (`L1-L120`): 402 lines, 45 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_libs/tanstack__query-core.mjs` (`L1-L120`): 3245 lines, 58 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_libs/zod.mjs` (`L1-L120`): 3542 lines, 28 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_ssr/middleware-data-BmEA6fG7.mjs` (`L1-L120`): 1177 lines, 1 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_ssr/router-DOrY0SOr.mjs` (`L1-L120`): 1277 lines, 7 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_ssr/routes-Cj7sTVKn.mjs` (`L1-L120`): 3735 lines, 35 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- **[Structural]** `.output/server/_ssr/server-D7ZeILZT.mjs` (`L1-L120`): 1729 lines, 115 symbols (exceeds 600L/30 syms) -> _Decompose into cohesive single-purpose helpers/submodules_
- _...and 13 more in `review-triage.json`_

### `untested_hotspots` (20)
- **[Required]** `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs` (`L1-L120`): High fan-in (8 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.netlify/functions-internal/server/_libs/lucide-react.mjs` (`L1-L120`): High fan-in (46 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.netlify/functions-internal/server/_libs/react+tanstack__react-query.mjs` (`L1-L120`): High fan-in (13 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.netlify/functions-internal/server/_runtime.mjs` (`L1-L35`): High fan-in (19 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.netlify/functions-internal/server/_ssr/Footer-X6HG_8Y5.mjs` (`L1-L120`): High fan-in (5 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.netlify/functions-internal/server/_ssr/interest-CY9_I_oj.mjs` (`L1-L55`): High fan-in (3 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.netlify/functions-internal/server/_ssr/middleware-data-BmEA6fG7.mjs` (`L1-L120`): High fan-in (4 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.output/server/_libs/@tanstack/react-router+[...].mjs` (`L1-L120`): High fan-in (8 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.output/server/_libs/lucide-react.mjs` (`L1-L120`): High fan-in (6 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.output/server/_libs/react+tanstack__react-query.mjs` (`L1-L120`): High fan-in (9 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.output/server/_runtime.mjs` (`L1-L24`): High fan-in (10 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.output/server/_ssr/Footer-BfJ2ec6J.mjs` (`L1-L120`): High fan-in (4 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.output/server/_ssr/interest-CY9_I_oj.mjs` (`L1-L55`): High fan-in (3 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `.output/server/_ssr/middleware-data-BmEA6fG7.mjs` (`L1-L120`): High fan-in (3 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `src/components/Footer.tsx` (`L1-L120`): High fan-in (5 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `src/components/Navbar.tsx` (`L1-L120`): High fan-in (5 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `src/components/ui/button.tsx` (`L1-L49`): High fan-in (5 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `src/data/world-topology-types.ts` (`L1-L17`): High fan-in (4 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `src/lib/analytics/handlers.ts` (`L1-L120`): High fan-in (4 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_
- **[Required]** `src/lib/utils.ts` (`L1-L6`): High fan-in (43 importers) with zero direct test importers -> _Add targeted unit/regression tests covering public interface_

### `missing_docstrings` (198)
- **[Docs]** `.netlify/functions-internal/server/_chunks/ssr-renderer.mjs` (`L1-L30`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/@netlify/blobs+[...].mjs` (`L24-L29`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs` (`L72-L75`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/@tanstack/router-core+[...].mjs` (`L20-L23`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/clsx.mjs` (`L11-L14`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/d3-array.mjs` (`L5-L7`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/d3-color.mjs` (`L6-L10`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/d3-format.mjs` (`L5-L9`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/d3-interpolate.mjs` (`L3-L7`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/d3-path.mjs` (`L6-L9`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/d3-scale+[...].mjs` (`L7-L55`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/d3-shape.mjs` (`L15-L28`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/decimal.js-light.mjs` (`L327-L379`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/eventemitter3.mjs` (`L1-L30`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/fast-equals.mjs` (`L312-L314`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/h3+rou3+srvx.mjs` (`L18-L44`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/h3-v2+rou3+srvx.mjs` (`L141-L241`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/lodash.mjs` (`L3844-L3850`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/lucide-react.mjs` (`L1-L30`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/netlify__cache.mjs` (`L1-L30`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/netlify__functions.mjs` (`L1-L30`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/prop-types.mjs` (`L22-L22`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/react+tanstack__react-query.mjs` (`L28-L32`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/react-is.mjs` (`L26-L49`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/react-smooth.mjs` (`L8-L10`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/recharts+[...].mjs` (`L83-L88`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/seroval.mjs` (`L16-L24`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/tanstack__history.mjs` (`L15-L18`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/tanstack__query-core.mjs` (`L68-L72`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_libs/zod.mjs` (`L5-L5`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_runtime.mjs` (`L1-L30`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_ssr/Footer-X6HG_8Y5.mjs` (`L53-L159`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_ssr/case-studies.skhy-tam-BHSN8JBr.mjs` (`L10-L376`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_ssr/createCsrfMiddleware-B2To0gPJ.mjs` (`L7-L12`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_ssr/download-artifacts-5WhIuFUV.mjs` (`L16-L18`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_ssr/format-kv0l-H0g.mjs` (`L4-L14`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_ssr/interest-CY9_I_oj.mjs` (`L1-L30`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_ssr/middleware-data-BmEA6fG7.mjs` (`L355-L357`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_ssr/router-DFgmNlAc.mjs` (`L11-L14`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- **[Docs]** `.netlify/functions-internal/server/_ssr/routes-D5CZ49SK.mjs` (`L144-L150`): Missing tier-1/2 symbol docstring / why-comment (tier-3 exempt symbols excluded) -> _Add tier-appropriate docstrings/why-comments per documentation-and-adrs §Docstring Tiers (or confirm deletion if unused/orphan)_
- _...and 158 more in `review-triage.json`_

### `orphan_candidates` (1037)
- **[Confirm Before Delete]** `.netlify/functions-internal/server/_chunks/ssr-renderer.mjs` (`L1-L15`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.netlify/functions-internal/server/_libs/netlify__functions.mjs` (`L1-L29`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.netlify/functions-internal/server/_ssr/empty-plugin-adapters-D9UWiqvJ.mjs` (`L1-L5`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.netlify/functions-internal/server/_ssr/start-DiXqMXUp.mjs` (`L1-L45`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.netlify/functions-internal/server/_ssr/world-110m-DNjZrzkA.mjs` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.netlify/functions-internal/server/_tanstack-start-manifest_v-BE4pc_gB.mjs` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.netlify/functions-internal/server/server.mjs` (`L1-L10`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/Footer-Coupo62i.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/arrow-left-D4KTzch5.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/case-studies.skhy-tam-DtwHYido.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/external-link-Ng_3fZrg.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/index-1IrD2iCn.js` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/middleware-data-D4hq0u2Z.js` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/play-BvGS49NV.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/routes-CtzTN2K4.js` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/search-bXiLIs2q.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/shield-alert-CAuECtQZ.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/tools-Dp5wIn12.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/assets/tutorials-DLBzKmvN.js` (`L1-L1`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/downloads/scripts/install_linux.sh` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/downloads/scripts/install_macos.sh` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/downloads/scripts/install_windows.ps1` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/downloads/tiers/core/install_core.sh` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/downloads/tiers/tier0-cpu/install_tier0-cpu.sh` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/downloads/tiers/tier1-edge-gpu/install_tier1-edge-gpu.sh` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/downloads/tiers/tier2-3-freetoken/install_tier2-3-freetoken.sh` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/downloads/tiers/tier4-apple-mlx/install_tier4-apple-mlx.sh` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/public/downloads/tiers/tier5-6-datacenter/install_tier5-6-datacenter.sh` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/server/_chunks/ssr-renderer.mjs` (`L1-L15`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/server/_ssr/empty-plugin-adapters-D9UWiqvJ.mjs` (`L1-L5`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/server/_ssr/router-DOrY0SOr.mjs` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/server/_ssr/start-DiXqMXUp.mjs` (`L1-L45`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `.output/server/_tanstack-start-manifest_v-CTEPlE7f.mjs` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `eslint.config.js` (`L1-L40`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `public/downloads/scripts/install_linux.sh` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `public/downloads/scripts/install_macos.sh` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `public/downloads/scripts/install_windows.ps1` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `public/downloads/tiers/core/install_core.sh` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `public/downloads/tiers/tier0-cpu/install_tier0-cpu.sh` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- **[Confirm Before Delete]** `public/downloads/tiers/tier1-edge-gpu/install_tier1-edge-gpu.sh` (`L1-L60`): Unreferenced non-root module (0 incoming imports) -> _Confirm with user: delete dead module OR add to .arch-graph-ignore.json roots_
- _...and 997 more in `review-triage.json`_

## What NOT to Fix (Do Not Touch / Already Healthy)

### `declared_roots` (21)
- `.output/public/downloads/setup_installer.py`: Declared root, test, entrypoint, or route handler
- `public/downloads/setup_installer.py`: Declared root, test, entrypoint, or route handler
- `src/routes/index.tsx`: Declared root, test, entrypoint, or route handler
- `src/test/analytics-aggregate.test.ts`: Declared root, test, entrypoint, or route handler
- `src/test/analytics-routes.test.ts`: Declared root, test, entrypoint, or route handler
- `src/test/analytics-store.test.ts`: Declared root, test, entrypoint, or route handler
- `src/test/analytics-tracker.test.tsx`: Declared root, test, entrypoint, or route handler
- `src/test/app-routing.test.tsx`: Declared root, test, entrypoint, or route handler
- `src/test/download-artifacts.test.ts`: Declared root, test, entrypoint, or route handler
- `src/test/downloads-panel.test.tsx`: Declared root, test, entrypoint, or route handler
- `src/test/installers-availability.test.ts`: Declared root, test, entrypoint, or route handler
- `src/test/installers-tracking.test.tsx`: Declared root, test, entrypoint, or route handler
- `src/test/interest-form.test.ts`: Declared root, test, entrypoint, or route handler
- `src/test/roi-calculator.test.ts`: Declared root, test, entrypoint, or route handler
- `src/test/stats-format.test.ts`: Declared root, test, entrypoint, or route handler
- `src/test/stats-page.test.tsx`: Declared root, test, entrypoint, or route handler
- `src/test/tools-data.test.ts`: Declared root, test, entrypoint, or route handler
- `src/test/traffic-panel.test.tsx`: Declared root, test, entrypoint, or route handler
- `src/test/tutorials-data.test.ts`: Declared root, test, entrypoint, or route handler
- `src/test/world-map-geo.test.ts`: Declared root, test, entrypoint, or route handler
- _...and 1 more in `review-triage.json`_

### `ignored_directories` (0)
- _None_

### `dynamic_hooks` (463)
- `.netlify/functions-internal/server/_chunks/ssr-renderer.mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (ui_handler)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (ui_handler)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (ui_handler)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs`: Framework/route/CLI hook (export)
- _...and 443 more in `review-triage.json`_

### `healthy_unchanged` (0)
- _None_
