# Architecture & Code Graph

Generated: `2026-12-26T10:17:01+00:00` | Modules: **242** | Edges: **390** | Symbols: **3862** | Missing Docs: **186** | Orphan Modules: **86**

## Dependency Graph

```mermaid
flowchart LR
  _netlify_functions_internal_server__chunks_ssr_renderer_mjs[".netlify/functions-internal/server/_chunks/ssr-renderer.mjs"] --> _netlify_functions_internal_server__libs_h3_rou3_srvx_mjs[".netlify/functions-internal/server/_libs/h3+rou3+srvx.mjs"]
  _netlify_functions_internal_server__libs__netlify_blobs_______mjs[".netlify/functions-internal/server/_libs/@netlify/blobs+[...].mjs"] --> _netlify_functions_internal_server__runtime_mjs[".netlify/functions-internal/server/_runtime.mjs"]
  _netlify_functions_internal_server__libs__tanstack_react_router_______mjs[".netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs"] --> _netlify_functions_internal_server__libs_react_tanstack__react_query_mjs[".netlify/functions-internal/server/_libs/react+tanstack__react-query.mjs"]
  _netlify_functions_internal_server__libs__tanstack_react_router_______mjs[".netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs"] --> _netlify_functions_internal_server__libs_tanstack__history_mjs[".netlify/functions-internal/server/_libs/tanstack__history.mjs"]
  _netlify_functions_internal_server__libs__tanstack_react_router_______mjs[".netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs"] --> _netlify_functions_internal_server__runtime_mjs[".netlify/functions-internal/server/_runtime.mjs"]
  _netlify_functions_internal_server__libs__tanstack_router_core_______mjs[".netlify/functions-internal/server/_libs/@tanstack/router-core+[...].mjs"] --> _netlify_functions_internal_server__libs__tanstack_react_router_______mjs[".netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs"]
  _netlify_functions_internal_server__libs_d3_interpolate_mjs[".netlify/functions-internal/server/_libs/d3-interpolate.mjs"] --> _netlify_functions_internal_server__libs_d3_color_mjs[".netlify/functions-internal/server/_libs/d3-color.mjs"]
  _netlify_functions_internal_server__libs_d3_scale_______mjs[".netlify/functions-internal/server/_libs/d3-scale+[...].mjs"] --> _netlify_functions_internal_server__libs_d3_array_mjs[".netlify/functions-internal/server/_libs/d3-array.mjs"]
  _netlify_functions_internal_server__libs_d3_scale_______mjs[".netlify/functions-internal/server/_libs/d3-scale+[...].mjs"] --> _netlify_functions_internal_server__libs_d3_format_mjs[".netlify/functions-internal/server/_libs/d3-format.mjs"]
  _netlify_functions_internal_server__libs_d3_scale_______mjs[".netlify/functions-internal/server/_libs/d3-scale+[...].mjs"] --> _netlify_functions_internal_server__libs_d3_interpolate_mjs[".netlify/functions-internal/server/_libs/d3-interpolate.mjs"]
  _netlify_functions_internal_server__libs_d3_shape_mjs[".netlify/functions-internal/server/_libs/d3-shape.mjs"] --> _netlify_functions_internal_server__libs_d3_path_mjs[".netlify/functions-internal/server/_libs/d3-path.mjs"]
  _netlify_functions_internal_server__libs_eventemitter3_mjs[".netlify/functions-internal/server/_libs/eventemitter3.mjs"] --> _netlify_functions_internal_server__runtime_mjs[".netlify/functions-internal/server/_runtime.mjs"]
  _netlify_functions_internal_server__libs_lodash_mjs[".netlify/functions-internal/server/_libs/lodash.mjs"] --> _netlify_functions_internal_server__runtime_mjs[".netlify/functions-internal/server/_runtime.mjs"]
  _netlify_functions_internal_server__libs_lucide_react_mjs[".netlify/functions-internal/server/_libs/lucide-react.mjs"] --> _netlify_functions_internal_server__libs_react_tanstack__react_query_mjs[".netlify/functions-internal/server/_libs/react+tanstack__react-query.mjs"]
  _netlify_functions_internal_server__libs_lucide_react_mjs[".netlify/functions-internal/server/_libs/lucide-react.mjs"] --> _netlify_functions_internal_server__runtime_mjs[".netlify/functions-internal/server/_runtime.mjs"]
  _netlify_functions_internal_server__libs_netlify__cache_mjs[".netlify/functions-internal/server/_libs/netlify__cache.mjs"] --> _netlify_functions_internal_server__libs__netlify_blobs_______mjs[".netlify/functions-internal/server/_libs/@netlify/blobs+[...].mjs"]
  _netlify_functions_internal_server__libs_netlify__functions_mjs[".netlify/functions-internal/server/_libs/netlify__functions.mjs"] --> _netlify_functions_internal_server__libs_netlify__cache_mjs[".netlify/functions-internal/server/_libs/netlify__cache.mjs"]
  _netlify_functions_internal_server__libs_netlify__functions_mjs[".netlify/functions-internal/server/_libs/netlify__functions.mjs"] --> _netlify_functions_internal_server__runtime_mjs[".netlify/functions-internal/server/_runtime.mjs"]
  _netlify_functions_internal_server__libs_prop_types_mjs[".netlify/functions-internal/server/_libs/prop-types.mjs"] --> _netlify_functions_internal_server__runtime_mjs[".netlify/functions-internal/server/_runtime.mjs"]
  _netlify_functions_internal_server__libs_react_tanstack__react_query_mjs[".netlify/functions-internal/server/_libs/react+tanstack__react-query.mjs"] --> _netlify_functions_internal_server__libs_tanstack__query_core_mjs[".netlify/functions-internal/server/_libs/tanstack__query-core.mjs"]
  _netlify_functions_internal_server__libs_react_tanstack__react_query_mjs[".netlify/functions-internal/server/_libs/react+tanstack__react-query.mjs"] --> _netlify_functions_internal_server__runtime_mjs[".netlify/functions-internal/server/_runtime.mjs"]
  _netlify_functions_internal_server__libs_react_is_mjs[".netlify/functions-internal/server/_libs/react-is.mjs"] --> _netlify_functions_internal_server__runtime_mjs[".netlify/functions-internal/server/_runtime.mjs"]
  _netlify_functions_internal_server__libs_react_smooth_mjs[".netlify/functions-internal/server/_libs/react-smooth.mjs"] --> _netlify_functions_internal_server__libs_fast_equals_mjs[".netlify/functions-internal/server/_libs/fast-equals.mjs"]
  _netlify_functions_internal_server__libs_react_smooth_mjs[".netlify/functions-internal/server/_libs/react-smooth.mjs"] --> _netlify_functions_internal_server__libs_prop_types_mjs[".netlify/functions-internal/server/_libs/prop-types.mjs"]
  _netlify_functions_internal_server__libs_react_smooth_mjs[".netlify/functions-internal/server/_libs/react-smooth.mjs"] --> _netlify_functions_internal_server__libs_react_tanstack__react_query_mjs[".netlify/functions-internal/server/_libs/react+tanstack__react-query.mjs"]
  _netlify_functions_internal_server__libs_react_smooth_mjs[".netlify/functions-internal/server/_libs/react-smooth.mjs"] --> _netlify_functions_internal_server__runtime_mjs[".netlify/functions-internal/server/_runtime.mjs"]
  _netlify_functions_internal_server__libs_recharts_______mjs[".netlify/functions-internal/server/_libs/recharts+[...].mjs"] --> _netlify_functions_internal_server__libs_clsx_mjs[".netlify/functions-internal/server/_libs/clsx.mjs"]
  _netlify_functions_internal_server__libs_recharts_______mjs[".netlify/functions-internal/server/_libs/recharts+[...].mjs"] --> _netlify_functions_internal_server__libs_d3_scale_______mjs[".netlify/functions-internal/server/_libs/d3-scale+[...].mjs"]
  _netlify_functions_internal_server__libs_recharts_______mjs[".netlify/functions-internal/server/_libs/recharts+[...].mjs"] --> _netlify_functions_internal_server__libs_d3_shape_mjs[".netlify/functions-internal/server/_libs/d3-shape.mjs"]
  _netlify_functions_internal_server__libs_recharts_______mjs[".netlify/functions-internal/server/_libs/recharts+[...].mjs"] --> _netlify_functions_internal_server__libs_decimal_js_light_mjs[".netlify/functions-internal/server/_libs/decimal.js-light.mjs"]
  _netlify_functions_internal_server__libs_recharts_______mjs[".netlify/functions-internal/server/_libs/recharts+[...].mjs"] --> _netlify_functions_internal_server__libs_eventemitter3_mjs[".netlify/functions-internal/server/_libs/eventemitter3.mjs"]
  _netlify_functions_internal_server__libs_recharts_______mjs[".netlify/functions-internal/server/_libs/recharts+[...].mjs"] --> _netlify_functions_internal_server__libs_lodash_mjs[".netlify/functions-internal/server/_libs/lodash.mjs"]
  _netlify_functions_internal_server__libs_recharts_______mjs[".netlify/functions-internal/server/_libs/recharts+[...].mjs"] --> _netlify_functions_internal_server__libs_react_tanstack__react_query_mjs[".netlify/functions-internal/server/_libs/react+tanstack__react-query.mjs"]
  _netlify_functions_internal_server__libs_recharts_______mjs[".netlify/functions-internal/server/_libs/recharts+[...].mjs"] --> _netlify_functions_internal_server__libs_react_is_mjs[".netlify/functions-internal/server/_libs/react-is.mjs"]
  _netlify_functions_internal_server__libs_recharts_______mjs[".netlify/functions-internal/server/_libs/recharts+[...].mjs"] --> _netlify_functions_internal_server__libs_react_smooth_mjs[".netlify/functions-internal/server/_libs/react-smooth.mjs"]
  _netlify_functions_internal_server__libs_recharts_______mjs[".netlify/functions-internal/server/_libs/recharts+[...].mjs"] --> _netlify_functions_internal_server__runtime_mjs[".netlify/functions-internal/server/_runtime.mjs"]
  _netlify_functions_internal_server__libs_seroval_mjs[".netlify/functions-internal/server/_libs/seroval.mjs"] --> _netlify_functions_internal_server__libs__tanstack_react_router_______mjs[".netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs"]
  _netlify_functions_internal_server__libs_seroval_mjs[".netlify/functions-internal/server/_libs/seroval.mjs"] --> _netlify_functions_internal_server__libs__tanstack_router_core_______mjs[".netlify/functions-internal/server/_libs/@tanstack/router-core+[...].mjs"]
  _netlify_functions_internal_server__ssr_Footer_X6HG_8Y5_mjs[".netlify/functions-internal/server/_ssr/Footer-X6HG_8Y5.mjs"] --> _netlify_functions_internal_server__libs__tanstack_react_router_______mjs[".netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs"]
  _netlify_functions_internal_server__ssr_Footer_X6HG_8Y5_mjs[".netlify/functions-internal/server/_ssr/Footer-X6HG_8Y5.mjs"] --> _netlify_functions_internal_server__libs_lucide_react_mjs[".netlify/functions-internal/server/_libs/lucide-react.mjs"]
  %% Truncated: showing 40 of 390 edges
```

## Modules Index

| Module | Lang | Role / Summary | Lines | Symbols | In | Out |
|---|---|---|---:|---:|---:|---:|
| `.netlify/functions-internal/server/_chunks/ssr-renderer.mjs` | javascript | - | 15 | 2 | 0 | 1 |
| `.netlify/functions-internal/server/_libs/@netlify/blobs+[...].mjs` | javascript | - | 742 | 2 | 1 | 1 |
| `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs` | javascript | - | 15819 | 659 | 8 | 3 |
| `.netlify/functions-internal/server/_libs/@tanstack/router-core+[...].mjs` | javascript | - | 3010 | 228 | 2 | 1 |
| `.netlify/functions-internal/server/_libs/clsx.mjs` | javascript | region node_modules/clsx/dist/clsx.mjs | 16 | 2 | 2 | 0 |
| `.netlify/functions-internal/server/_libs/d3-array.mjs` | javascript | region node_modules/d3-array/dist/d3-array.mjs | 255 | 24 | 1 | 0 |
| `.netlify/functions-internal/server/_libs/d3-color.mjs` | javascript | region node_modules/d3-color/dist/d3-color.mjs | 464 | 40 | 1 | 0 |
| `.netlify/functions-internal/server/_libs/d3-format.mjs` | javascript | region node_modules/d3-format/dist/d3-format.mjs | 222 | 19 | 1 | 0 |
| `.netlify/functions-internal/server/_libs/d3-interpolate.mjs` | javascript | - | 207 | 23 | 1 | 1 |
| `.netlify/functions-internal/server/_libs/d3-path.mjs` | javascript | region node_modules/d3-path/dist/d3-path.mjs | 104 | 5 | 1 | 0 |
| `.netlify/functions-internal/server/_libs/d3-scale+[...].mjs` | javascript | - | 1801 | 180 | 1 | 3 |
| `.netlify/functions-internal/server/_libs/d3-shape.mjs` | javascript | - | 1156 | 66 | 1 | 1 |
| `.netlify/functions-internal/server/_libs/decimal.js-light.mjs` | javascript | region node_modules/decimal.js-light/decimal.mjs | 899 | 19 | 1 | 0 |
| `.netlify/functions-internal/server/_libs/eventemitter3.mjs` | javascript | - | 238 | 5 | 1 | 1 |
| `.netlify/functions-internal/server/_libs/fast-equals.mjs` | javascript | region node_modules/fast-equals/dist/es/index.mjs | 515 | 28 | 1 | 0 |
| `.netlify/functions-internal/server/_libs/h3+rou3+srvx.mjs` | javascript | - | 805 | 38 | 2 | 0 |
| `.netlify/functions-internal/server/_libs/h3-v2+rou3+srvx.mjs` | javascript | - | 537 | 18 | 2 | 0 |
| `.netlify/functions-internal/server/_libs/lodash.mjs` | javascript | - | 4779 | 168 | 1 | 1 |
| `.netlify/functions-internal/server/_libs/lucide-react.mjs` | javascript | - | 1614 | 0 | 46 | 2 |
| `.netlify/functions-internal/server/_libs/netlify__cache.mjs` | javascript | - | 44 | 0 | 1 | 1 |
| `.netlify/functions-internal/server/_libs/netlify__functions.mjs` | javascript | - | 29 | 0 | 0 | 2 |
| `.netlify/functions-internal/server/_libs/prop-types.mjs` | javascript | - | 69 | 4 | 1 | 1 |
| `.netlify/functions-internal/server/_libs/react+tanstack__react-query.mjs` | javascript | - | 683 | 21 | 13 | 2 |
| `.netlify/functions-internal/server/_libs/react-is.mjs` | javascript | - | 60 | 1 | 1 | 1 |
| `.netlify/functions-internal/server/_libs/react-smooth.mjs` | javascript | - | 1024 | 34 | 1 | 4 |
| `.netlify/functions-internal/server/_libs/recharts+[...].mjs` | javascript | - | 12963 | 128 | 1 | 10 |
| `.netlify/functions-internal/server/_libs/seroval.mjs` | javascript | - | 402 | 45 | 1 | 2 |
| `.netlify/functions-internal/server/_libs/tanstack__history.mjs` | javascript | region node_modules/@tanstack/history/dist/esm/index.js | 408 | 20 | 2 | 0 |
| `.netlify/functions-internal/server/_libs/tanstack__query-core.mjs` | javascript | region node_modules/@tanstack/query-core/build/modern/subscribable.js | 3791 | 66 | 2 | 0 |
| `.netlify/functions-internal/server/_libs/zod.mjs` | javascript | region node_modules/zod/v3/helpers/util.js | 3542 | 28 | 1 | 0 |
| `.netlify/functions-internal/server/_runtime.mjs` | javascript | - | 35 | 0 | 19 | 0 |
| `.netlify/functions-internal/server/_ssr/Footer-X6HG_8Y5.mjs` | javascript | - | 357 | 3 | 5 | 5 |
| `.netlify/functions-internal/server/_ssr/case-studies.skhy-tam-BHSN8JBr.mjs` | javascript | - | 378 | 2 | 0 | 6 |
| `.netlify/functions-internal/server/_ssr/createCsrfMiddleware-B2To0gPJ.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/assets/createCsrfMiddleware-B2To0gPJ.js | 82 | 7 | 2 | 0 |
| `.netlify/functions-internal/server/_ssr/download-artifacts-5WhIuFUV.mjs` | javascript | - | 113 | 12 | 2 | 1 |
| `.netlify/functions-internal/server/_ssr/empty-plugin-adapters-D9UWiqvJ.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/assets/empty-plugin-adapters-D9UWiqvJ.js | 5 | 0 | 0 | 0 |
| `.netlify/functions-internal/server/_ssr/format-kv0l-H0g.mjs` | javascript | - | 101 | 8 | 2 | 1 |
| `.netlify/functions-internal/server/_ssr/interest-CY9_I_oj.mjs` | javascript | - | 55 | 1 | 3 | 1 |
| `.netlify/functions-internal/server/_ssr/middleware-data-BmEA6fG7.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/assets/middleware-data-BmEA6fG7.js | 1177 | 1 | 4 | 0 |
| `.netlify/functions-internal/server/_ssr/router-DFgmNlAc.mjs` | javascript | - | 2604 | 98 | 0 | 7 |
| `.netlify/functions-internal/server/_ssr/routes-D5CZ49SK.mjs` | javascript | - | 3800 | 37 | 0 | 9 |
| `.netlify/functions-internal/server/_ssr/server-D-8NM-0A.mjs` | javascript | - | 1728 | 115 | 0 | 8 |
| `.netlify/functions-internal/server/_ssr/ssr.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/index.js | 130 | 10 | 1 | 0 |
| `.netlify/functions-internal/server/_ssr/start-DiXqMXUp.mjs` | javascript | - | 45 | 1 | 0 | 2 |
| `.netlify/functions-internal/server/_ssr/stats-Bd8gi9AB.mjs` | javascript | - | 1060 | 21 | 0 | 6 |
| `.netlify/functions-internal/server/_ssr/tools-CI_belGz.mjs` | javascript | - | 512 | 2 | 0 | 4 |
| `.netlify/functions-internal/server/_ssr/tutorials-BVCMiEgt.mjs` | javascript | - | 301 | 4 | 0 | 6 |
| `.netlify/functions-internal/server/_ssr/world-110m-DNjZrzkA.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/assets/world-110m-DNjZrzkA.js | 20181 | 0 | 0 | 0 |
| `.netlify/functions-internal/server/_tanstack-start-manifest_v-BE4pc_gB.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/assets/_tanstack-start-manifest_v-BE4pc_gB.js | 93 | 0 | 0 | 0 |
| `.netlify/functions-internal/server/main.mjs` | javascript | - | 211 | 8 | 1 | 2 |
| `.netlify/functions-internal/server/server.mjs` | javascript | - | 10 | 0 | 0 | 1 |
| `.output/public/assets/Footer-Coupo62i.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/arrow-left-D4KTzch5.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/case-studies.skhy-tam-DtwHYido.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/external-link-Ng_3fZrg.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/index-1IrD2iCn.js` | javascript | - | 78 | 0 | 0 | 0 |
| `.output/public/assets/middleware-data-D4hq0u2Z.js` | javascript | - | 246 | 0 | 0 | 0 |
| `.output/public/assets/play-BvGS49NV.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/routes-CtzTN2K4.js` | javascript | - | 557 | 0 | 0 | 0 |
| `.output/public/assets/search-bXiLIs2q.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/shield-alert-CAuECtQZ.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/tools-Dp5wIn12.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/assets/tutorials-DLBzKmvN.js` | javascript | - | 1 | 0 | 0 | 0 |
| `.output/public/downloads/scripts/install_linux.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `.output/public/downloads/scripts/install_macos.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `.output/public/downloads/scripts/install_windows.ps1` | powershell | - | 175 | 0 | 0 | 0 |
| `.output/public/downloads/setup_installer.py` | python | setup_installer.py - Universal Cross-Platform Installer for AI Middleware | 337 | 10 | 0 | 0 |
| `.output/public/downloads/tiers/core/install_core.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `.output/public/downloads/tiers/tier0-cpu/install_tier0-cpu.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `.output/public/downloads/tiers/tier1-edge-gpu/install_tier1-edge-gpu.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `.output/public/downloads/tiers/tier2-3-freetoken/install_tier2-3-freetoken.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `.output/public/downloads/tiers/tier4-apple-mlx/install_tier4-apple-mlx.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `.output/public/downloads/tiers/tier5-6-datacenter/install_tier5-6-datacenter.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `.output/server/_chunks/ssr-renderer.mjs` | javascript | - | 15 | 2 | 0 | 1 |
| `.output/server/_libs/@tanstack/react-router+[...].mjs` | javascript | - | 15688 | 654 | 8 | 3 |
| `.output/server/_libs/@tanstack/router-core+[...].mjs` | javascript | - | 3011 | 228 | 2 | 1 |
| `.output/server/_libs/h3+rou3+srvx.mjs` | javascript | region node_modules/h3/node_modules/rou3/dist/index.mjs | 487 | 27 | 2 | 0 |
| `.output/server/_libs/h3-v2+rou3+srvx.mjs` | javascript | region node_modules/srvx/dist/adapters/cloudflare.mjs | 294 | 9 | 2 | 0 |
| `.output/server/_libs/hookable.mjs` | javascript | region node_modules/hookable/dist/index.mjs | 41 | 1 | 1 | 0 |
| `.output/server/_libs/lucide-react.mjs` | javascript | - | 1503 | 0 | 6 | 2 |
| `.output/server/_libs/react+tanstack__react-query.mjs` | javascript | - | 473 | 17 | 9 | 1 |
| `.output/server/_libs/seroval.mjs` | javascript | - | 402 | 45 | 1 | 2 |
| `.output/server/_libs/tanstack__history.mjs` | javascript | region node_modules/@tanstack/history/dist/esm/index.js | 408 | 20 | 2 | 0 |
| `.output/server/_libs/tanstack__query-core.mjs` | javascript | region node_modules/@tanstack/query-core/build/modern/subscribable.js | 3245 | 58 | 1 | 0 |
| `.output/server/_libs/zod.mjs` | javascript | region node_modules/zod/v3/helpers/util.js | 3542 | 28 | 2 | 0 |
| `.output/server/_runtime.mjs` | javascript | region \0rolldown/runtime.js | 24 | 0 | 10 | 0 |
| `.output/server/_ssr/Footer-BfJ2ec6J.mjs` | javascript | - | 348 | 3 | 4 | 5 |
| `.output/server/_ssr/case-studies.skhy-tam-CxZRC8g1.mjs` | javascript | - | 378 | 2 | 0 | 6 |
| `.output/server/_ssr/createCsrfMiddleware-B2To0gPJ.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/assets/createCsrfMiddleware-B2To0gPJ.js | 82 | 7 | 2 | 0 |
| `.output/server/_ssr/empty-plugin-adapters-D9UWiqvJ.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/assets/empty-plugin-adapters-D9UWiqvJ.js | 5 | 0 | 0 | 0 |
| `.output/server/_ssr/interest-CY9_I_oj.mjs` | javascript | - | 55 | 1 | 3 | 1 |
| `.output/server/_ssr/middleware-data-BmEA6fG7.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/assets/middleware-data-BmEA6fG7.js | 1177 | 1 | 3 | 0 |
| `.output/server/_ssr/router-DOrY0SOr.mjs` | javascript | - | 1277 | 7 | 0 | 6 |
| `.output/server/_ssr/routes-Cj7sTVKn.mjs` | javascript | - | 3735 | 35 | 0 | 7 |
| `.output/server/_ssr/server-D7ZeILZT.mjs` | javascript | - | 1729 | 115 | 0 | 8 |
| `.output/server/_ssr/ssr.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/index.js | 130 | 10 | 1 | 0 |
| `.output/server/_ssr/start-DiXqMXUp.mjs` | javascript | - | 45 | 1 | 0 | 2 |
| `.output/server/_ssr/tools-Dr0xTyC5.mjs` | javascript | - | 512 | 2 | 0 | 4 |
| `.output/server/_ssr/tutorials-Bqd3yWdZ.mjs` | javascript | - | 301 | 4 | 0 | 6 |
| `.output/server/_tanstack-start-manifest_v-CTEPlE7f.mjs` | javascript | region node_modules/.nitro/vite/services/ssr/assets/_tanstack-start-manifest_v-CTEPlE7f.js | 66 | 0 | 0 | 0 |
| `.output/server/index.mjs` | javascript | - | 976 | 12 | 0 | 3 |
| `eslint.config.js` | javascript | - | 40 | 0 | 0 | 0 |
| `public/downloads/scripts/install_linux.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `public/downloads/scripts/install_macos.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `public/downloads/scripts/install_windows.ps1` | powershell | - | 175 | 0 | 0 | 0 |
| `public/downloads/setup_installer.py` | python | setup_installer.py - Universal Cross-Platform Installer for AI Middleware | 337 | 10 | 0 | 0 |
| `public/downloads/tiers/core/install_core.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `public/downloads/tiers/tier0-cpu/install_tier0-cpu.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `public/downloads/tiers/tier1-edge-gpu/install_tier1-edge-gpu.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `public/downloads/tiers/tier2-3-freetoken/install_tier2-3-freetoken.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `public/downloads/tiers/tier4-apple-mlx/install_tier4-apple-mlx.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `public/downloads/tiers/tier5-6-datacenter/install_tier5-6-datacenter.sh` | shell | !/usr/bin/env bash | 3677 | 0 | 0 | 0 |
| `scripts/build-world-map.mjs` | javascript | Regenerates `src/data/world-110m.ts` from Natural Earth 1:110m country | 145 | 3 | 0 | 1 |
| `scripts/ensure-publish.js` | javascript | - | 63 | 0 | 0 | 0 |
| `scripts/gen-tools-data.cjs` | javascript | - | 100 | 2 | 0 | 0 |
| `scripts/generate-routes.mjs` | javascript | Regenerates src/routeTree.gen.ts without booting the dev server. | 17 | 0 | 0 | 0 |
| `src/components/AnalyticsTracker.tsx` | typescript | - | 10 | 1 | 2 | 1 |
| `src/components/ArchitectureSection.tsx` | typescript | - | 731 | 10 | 1 | 2 |
| `src/components/CliDemoSection.tsx` | typescript | - | 402 | 5 | 1 | 1 |
| `src/components/DesktopTeaserSlider.tsx` | typescript | - | 208 | 3 | 1 | 1 |
| `src/components/FeaturesSection.tsx` | typescript | - | 511 | 1 | 1 | 1 |
| `src/components/Footer.tsx` | typescript | - | 151 | 2 | 5 | 2 |
| `src/components/HotSwapShowcaseSection.tsx` | typescript | - | 314 | 3 | 1 | 2 |
| `src/components/InstallersSection.tsx` | typescript | - | 530 | 9 | 2 | 5 |
| `src/components/Navbar.tsx` | typescript | - | 161 | 1 | 5 | 1 |
| `src/components/NeedSection.tsx` | typescript | - | 159 | 1 | 1 | 2 |
| `src/components/ProblemSolutionSection.tsx` | typescript | - | 147 | 2 | 1 | 1 |
| `src/components/RoiCalculator.tsx` | typescript | - | 228 | 2 | 1 | 3 |
| `src/components/WaitlistSection.tsx` | typescript | - | 264 | 3 | 1 | 2 |
| `src/components/stats/DownloadsPanel.tsx` | typescript | - | 161 | 2 | 2 | 3 |
| `src/components/stats/KpiCard.tsx` | typescript | - | 33 | 1 | 1 | 1 |
| `src/components/stats/TrafficChart.tsx` | typescript | - | 135 | 2 | 1 | 2 |
| `src/components/stats/TrafficPanel.tsx` | typescript | - | 208 | 2 | 2 | 5 |
| `src/components/stats/WorldMap.tsx` | typescript | - | 312 | 4 | 2 | 5 |
| `src/components/stats/world-map-geo.ts` | typescript | - | 185 | 14 | 2 | 1 |
| `src/components/stats/world-map-topology.ts` | typescript | - | 13 | 1 | 1 | 1 |
| `src/components/ui/accordion.tsx` | typescript | - | 51 | 0 | 0 | 2 |
| `src/components/ui/alert-dialog.tsx` | typescript | - | 115 | 2 | 0 | 2 |
| `src/components/ui/alert.tsx` | typescript | - | 49 | 0 | 0 | 1 |
| `src/components/ui/aspect-ratio.tsx` | typescript | - | 5 | 0 | 0 | 0 |
| `src/components/ui/avatar.tsx` | typescript | - | 47 | 0 | 0 | 1 |
| `src/components/ui/badge.tsx` | typescript | - | 32 | 2 | 0 | 1 |
| `src/components/ui/breadcrumb.tsx` | typescript | - | 101 | 2 | 0 | 2 |
| `src/components/ui/button.tsx` | typescript | - | 49 | 1 | 5 | 1 |
| `src/components/ui/calendar.tsx` | typescript | - | 177 | 2 | 0 | 3 |
| `src/components/ui/card.tsx` | typescript | - | 55 | 0 | 0 | 1 |
| `src/components/ui/carousel.tsx` | typescript | - | 240 | 1 | 0 | 3 |
| `src/components/ui/chart.tsx` | typescript | - | 331 | 3 | 0 | 1 |
| `src/components/ui/checkbox.tsx` | typescript | - | 26 | 0 | 0 | 2 |
| `src/components/ui/collapsible.tsx` | typescript | - | 11 | 0 | 0 | 0 |
| `src/components/ui/command.tsx` | typescript | - | 143 | 2 | 0 | 3 |
| `src/components/ui/context-menu.tsx` | typescript | - | 186 | 1 | 0 | 2 |
| `src/components/ui/dialog.tsx` | typescript | - | 104 | 2 | 1 | 2 |
| `src/components/ui/drawer.tsx` | typescript | - | 98 | 3 | 0 | 1 |
| `src/components/ui/dropdown-menu.tsx` | typescript | - | 187 | 1 | 0 | 2 |
| `src/components/ui/form.tsx` | typescript | - | 171 | 1 | 0 | 2 |
| `src/components/ui/hover-card.tsx` | typescript | - | 27 | 0 | 0 | 1 |
| `src/components/ui/input-otp.tsx` | typescript | - | 73 | 0 | 0 | 2 |
| `src/components/ui/input.tsx` | typescript | - | 22 | 0 | 1 | 1 |
| `src/components/ui/label.tsx` | typescript | - | 21 | 0 | 1 | 1 |
| `src/components/ui/menubar.tsx` | typescript | - | 228 | 6 | 0 | 2 |
| `src/components/ui/navigation-menu.tsx` | typescript | - | 120 | 0 | 0 | 2 |
| `src/components/ui/pagination.tsx` | typescript | - | 98 | 5 | 0 | 3 |
| `src/components/ui/popover.tsx` | typescript | - | 31 | 0 | 0 | 1 |
| `src/components/ui/progress.tsx` | typescript | - | 25 | 0 | 0 | 1 |
| `src/components/ui/radio-group.tsx` | typescript | - | 36 | 0 | 0 | 2 |
| `src/components/ui/resizable.tsx` | typescript | - | 37 | 2 | 0 | 2 |
| `src/components/ui/scroll-area.tsx` | typescript | - | 44 | 0 | 0 | 1 |
| `src/components/ui/select.tsx` | typescript | - | 152 | 0 | 0 | 2 |
| `src/components/ui/separator.tsx` | typescript | - | 24 | 0 | 1 | 1 |
| `src/components/ui/sheet.tsx` | typescript | - | 122 | 3 | 1 | 2 |
| `src/components/ui/sidebar.tsx` | typescript | - | 744 | 2 | 0 | 9 |
| `src/components/ui/skeleton.tsx` | typescript | - | 7 | 1 | 1 | 1 |
| `src/components/ui/slider.tsx` | typescript | - | 23 | 0 | 0 | 1 |
| `src/components/ui/sonner.tsx` | typescript | - | 23 | 1 | 0 | 0 |
| `src/components/ui/switch.tsx` | typescript | - | 27 | 0 | 0 | 1 |
| `src/components/ui/table.tsx` | typescript | - | 94 | 0 | 0 | 1 |
| `src/components/ui/tabs.tsx` | typescript | - | 53 | 0 | 0 | 1 |
| `src/components/ui/textarea.tsx` | typescript | - | 21 | 0 | 0 | 1 |
| `src/components/ui/toggle-group.tsx` | typescript | - | 57 | 0 | 0 | 2 |
| `src/components/ui/toggle.tsx` | typescript | - | 42 | 0 | 1 | 1 |
| `src/components/ui/tooltip.tsx` | typescript | - | 32 | 0 | 1 | 1 |
| `src/data/download-artifacts.ts` | typescript | - | 210 | 14 | 6 | 1 |
| `src/data/middleware-data.ts` | typescript | - | 1286 | 10 | 12 | 0 |
| `src/data/tools-data.ts` | typescript | - | 442 | 1 | 2 | 0 |
| `src/data/world-110m.ts` | typescript | Generated by scripts/build-world-map.mjs — do not edit by hand. | 7 | 0 | 1 | 1 |
| `src/data/world-topology-types.ts` | typescript | Shapes shared by the bundled world outline and the visitor map geometry. | 17 | 2 | 4 | 0 |
| `src/hooks/use-mobile.tsx` | typescript | - | 19 | 2 | 1 | 0 |
| `src/hooks/use-page-view.ts` | typescript | - | 106 | 4 | 1 | 1 |
| `src/lib/analytics/aggregate.ts` | typescript | - | 324 | 21 | 6 | 2 |
| `src/lib/analytics/blobs-store.ts` | typescript | - | 156 | 7 | 1 | 1 |
| `src/lib/analytics/client.ts` | typescript | - | 43 | 4 | 2 | 1 |
| `src/lib/analytics/handlers.ts` | typescript | - | 227 | 13 | 4 | 5 |
| `src/lib/analytics/privacy.ts` | typescript | - | 114 | 10 | 3 | 1 |
| `src/lib/analytics/request.ts` | typescript | - | 195 | 16 | 2 | 2 |
| `src/lib/analytics/seed.ts` | typescript | - | 230 | 6 | 2 | 2 |
| `src/lib/analytics/server.ts` | typescript | - | 297 | 16 | 1 | 5 |
| `src/lib/analytics/store.ts` | typescript | - | 163 | 14 | 3 | 2 |
| `src/lib/analytics/track.ts` | typescript | Pure, framework-free view-tracking policy so the rules are unit testable | 52 | 6 | 2 | 0 |
| `src/lib/analytics/types.ts` | typescript | - | 158 | 17 | 19 | 0 |
| `src/lib/error-capture.ts` | typescript | Captures the original Error out-of-band so server.ts can recover the stack | 81 | 6 | 1 | 0 |
| `src/lib/error-page.ts` | typescript | - | 30 | 1 | 2 | 0 |
| `src/lib/format.ts` | typescript | Presentation helpers for counters, timestamps and country codes. Pure and | 73 | 6 | 7 | 0 |
| `src/lib/interest.ts` | typescript | - | 99 | 3 | 4 | 1 |
| `src/lib/roi.ts` | typescript | - | 64 | 3 | 2 | 1 |
| `src/lib/utils.ts` | typescript | - | 6 | 1 | 43 | 1 |
| `src/routeTree.gen.ts` | typescript | eslint-disable | 262 | 7 | 2 | 13 |
| `src/router.tsx` | typescript | - | 16 | 1 | 1 | 1 |
| `src/routes/__root.tsx` | typescript | - | 167 | 4 | 1 | 1 |
| `src/routes/api/analytics/downloads.ts` | typescript | - | 12 | 0 | 1 | 1 |
| `src/routes/api/analytics/summary.ts` | typescript | - | 12 | 0 | 1 | 1 |
| `src/routes/api/analytics/visit.ts` | typescript | - | 13 | 0 | 1 | 1 |
| `src/routes/api/download/$artifactId.ts` | typescript | - | 15 | 0 | 1 | 1 |
| `src/routes/case-studies.skhy-tam.tsx` | typescript | - | 401 | 2 | 1 | 4 |
| `src/routes/index.tsx` | typescript | Root/Entrypoint | 194 | 1 | 1 | 13 |
| `src/routes/partner.tsx` | typescript | - | 793 | 3 | 1 | 2 |
| `src/routes/stats.tsx` | typescript | - | 219 | 2 | 2 | 8 |
| `src/routes/tools.tsx` | typescript | - | 322 | 2 | 1 | 4 |
| `src/routes/tutorials.tsx` | typescript | - | 401 | 4 | 1 | 4 |
| `src/server.ts` | typescript | - | 61 | 3 | 0 | 2 |
| `src/start.ts` | typescript | - | 30 | 0 | 1 | 1 |
| `src/test/analytics-aggregate.test.ts` | typescript | Root/Entrypoint | 314 | 2 | 0 | 3 |
| `src/test/analytics-routes.test.ts` | typescript | Root/Entrypoint | 358 | 3 | 0 | 2 |
| `src/test/analytics-store.test.ts` | typescript | Root/Entrypoint | 363 | 2 | 0 | 4 |
| `src/test/analytics-tracker.test.tsx` | typescript | Root/Entrypoint | 177 | 1 | 0 | 2 |
| `src/test/app-routing.test.tsx` | typescript | Root/Entrypoint | 44 | 0 | 0 | 1 |
| `src/test/download-artifacts.test.ts` | typescript | Root/Entrypoint | 107 | 0 | 0 | 2 |
| `src/test/downloads-panel.test.tsx` | typescript | Root/Entrypoint | 186 | 1 | 0 | 2 |
| `src/test/installers-availability.test.ts` | typescript | Root/Entrypoint | 51 | 0 | 0 | 1 |
| `src/test/installers-tracking.test.tsx` | typescript | Root/Entrypoint | 183 | 2 | 0 | 2 |
| `src/test/interest-form.test.ts` | typescript | Root/Entrypoint | 110 | 0 | 0 | 1 |
| `src/test/roi-calculator.test.ts` | typescript | Root/Entrypoint | 35 | 0 | 0 | 1 |
| `src/test/setup.ts` | typescript | Registers jest-dom matchers with Vitest's expect (and augments its types). | 34 | 4 | 0 | 0 |
| `src/test/stats-format.test.ts` | typescript | Root/Entrypoint | 73 | 0 | 0 | 1 |
| `src/test/stats-page.test.tsx` | typescript | Root/Entrypoint | 181 | 2 | 0 | 2 |
| `src/test/tools-data.test.ts` | typescript | Root/Entrypoint | 56 | 0 | 0 | 1 |
| `src/test/traffic-panel.test.tsx` | typescript | Root/Entrypoint | 143 | 1 | 0 | 2 |
| `src/test/tutorials-data.test.ts` | typescript | Root/Entrypoint | 63 | 0 | 0 | 1 |
| `src/test/world-map-geo.test.ts` | typescript | Root/Entrypoint | 205 | 1 | 0 | 3 |
| `src/test/world-map.test.tsx` | typescript | Root/Entrypoint | 138 | 2 | 0 | 2 |
| `vite.config.ts` | typescript | @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually | 15 | 0 | 0 | 0 |
| `vitest.config.ts` | typescript | - | 16 | 0 | 0 | 0 |

## External APIs & Background Services

| Service / Endpoint | Callers |
|---|---|
| `API FETCH https://formsubmit.co/ajax` | `.netlify/functions-internal/server/_ssr/routes-D5CZ49SK.mjs:WaitlistSection`, `.netlify/functions-internal/server/_ssr/routes-D5CZ49SK.mjs:handleSubmit`, `.output/server/_ssr/routes-Cj7sTVKn.mjs:WaitlistSection`, `.output/server/_ssr/routes-Cj7sTVKn.mjs:handleSubmit` (+2 more) |

## Orphan Candidates (Confirm Before Deleting)

- **Module**: `.netlify/functions-internal/server/_chunks/ssr-renderer.mjs`
- **Module**: `.netlify/functions-internal/server/_libs/netlify__functions.mjs`
- **Module**: `.netlify/functions-internal/server/_ssr/empty-plugin-adapters-D9UWiqvJ.mjs`
- **Module**: `.netlify/functions-internal/server/_ssr/start-DiXqMXUp.mjs`
- **Module**: `.netlify/functions-internal/server/_ssr/world-110m-DNjZrzkA.mjs`
- **Module**: `.netlify/functions-internal/server/_tanstack-start-manifest_v-BE4pc_gB.mjs`
- **Module**: `.netlify/functions-internal/server/server.mjs`
- **Module**: `.output/public/assets/Footer-Coupo62i.js`
- **Module**: `.output/public/assets/arrow-left-D4KTzch5.js`
- **Module**: `.output/public/assets/case-studies.skhy-tam-DtwHYido.js`
- **Module**: `.output/public/assets/external-link-Ng_3fZrg.js`
- **Module**: `.output/public/assets/index-1IrD2iCn.js`
- **Module**: `.output/public/assets/middleware-data-D4hq0u2Z.js`
- **Module**: `.output/public/assets/play-BvGS49NV.js`
- **Module**: `.output/public/assets/routes-CtzTN2K4.js`
- **Module**: `.output/public/assets/search-bXiLIs2q.js`
- **Module**: `.output/public/assets/shield-alert-CAuECtQZ.js`
- **Module**: `.output/public/assets/tools-Dp5wIn12.js`
- **Module**: `.output/public/assets/tutorials-DLBzKmvN.js`
- **Module**: `.output/public/downloads/scripts/install_linux.sh`
- **Module**: `.output/public/downloads/scripts/install_macos.sh`
- **Module**: `.output/public/downloads/scripts/install_windows.ps1`
- **Module**: `.output/public/downloads/tiers/core/install_core.sh`
- **Module**: `.output/public/downloads/tiers/tier0-cpu/install_tier0-cpu.sh`
- **Module**: `.output/public/downloads/tiers/tier1-edge-gpu/install_tier1-edge-gpu.sh`
- **Module**: `.output/public/downloads/tiers/tier2-3-freetoken/install_tier2-3-freetoken.sh`
- **Module**: `.output/public/downloads/tiers/tier4-apple-mlx/install_tier4-apple-mlx.sh`
- **Module**: `.output/public/downloads/tiers/tier5-6-datacenter/install_tier5-6-datacenter.sh`
- **Module**: `.output/server/_chunks/ssr-renderer.mjs`
- **Module**: `.output/server/_ssr/empty-plugin-adapters-D9UWiqvJ.mjs`
- **Module**: `.output/server/_ssr/router-DOrY0SOr.mjs`
- **Module**: `.output/server/_ssr/start-DiXqMXUp.mjs`
- **Module**: `.output/server/_tanstack-start-manifest_v-CTEPlE7f.mjs`
- **Module**: `eslint.config.js`
- **Module**: `public/downloads/scripts/install_linux.sh`
- **Module**: `public/downloads/scripts/install_macos.sh`
- **Module**: `public/downloads/scripts/install_windows.ps1`
- **Module**: `public/downloads/tiers/core/install_core.sh`
- **Module**: `public/downloads/tiers/tier0-cpu/install_tier0-cpu.sh`
- **Module**: `public/downloads/tiers/tier1-edge-gpu/install_tier1-edge-gpu.sh`
- **Module**: `public/downloads/tiers/tier2-3-freetoken/install_tier2-3-freetoken.sh`
- **Module**: `public/downloads/tiers/tier4-apple-mlx/install_tier4-apple-mlx.sh`
- **Module**: `public/downloads/tiers/tier5-6-datacenter/install_tier5-6-datacenter.sh`
- **Module**: `scripts/ensure-publish.js`
- **Module**: `scripts/gen-tools-data.cjs`
- **Module**: `scripts/generate-routes.mjs`
- **Module**: `src/components/ui/accordion.tsx`
- **Module**: `src/components/ui/alert-dialog.tsx`
- **Module**: `src/components/ui/alert.tsx`
- **Module**: `src/components/ui/aspect-ratio.tsx`
- **Module**: `src/components/ui/avatar.tsx`
- **Module**: `src/components/ui/badge.tsx`
- **Module**: `src/components/ui/breadcrumb.tsx`
- **Module**: `src/components/ui/calendar.tsx`
- **Module**: `src/components/ui/card.tsx`
- **Module**: `src/components/ui/carousel.tsx`
- **Module**: `src/components/ui/chart.tsx`
- **Module**: `src/components/ui/checkbox.tsx`
- **Module**: `src/components/ui/collapsible.tsx`
- **Module**: `src/components/ui/command.tsx`
- **Module**: `src/components/ui/context-menu.tsx`
- **Module**: `src/components/ui/drawer.tsx`
- **Module**: `src/components/ui/dropdown-menu.tsx`
- **Module**: `src/components/ui/form.tsx`
- **Module**: `src/components/ui/hover-card.tsx`
- **Module**: `src/components/ui/input-otp.tsx`
- **Module**: `src/components/ui/menubar.tsx`
- **Module**: `src/components/ui/navigation-menu.tsx`
- **Module**: `src/components/ui/pagination.tsx`
- **Module**: `src/components/ui/popover.tsx`
- **Module**: `src/components/ui/progress.tsx`
- **Module**: `src/components/ui/radio-group.tsx`
- **Module**: `src/components/ui/resizable.tsx`
- **Module**: `src/components/ui/scroll-area.tsx`
- **Module**: `src/components/ui/select.tsx`
- **Module**: `src/components/ui/sidebar.tsx`
- **Module**: `src/components/ui/slider.tsx`
- **Module**: `src/components/ui/sonner.tsx`
- **Module**: `src/components/ui/switch.tsx`
- **Module**: `src/components/ui/table.tsx`
- **Module**: `src/components/ui/tabs.tsx`
- **Module**: `src/components/ui/textarea.tsx`
- **Module**: `src/components/ui/toggle-group.tsx`
- **Module**: `src/test/setup.ts`
- **Module**: `vite.config.ts`
- **Module**: `vitest.config.ts`
- **Symbol**: `.netlify/functions-internal/server/_chunks/ssr-renderer.mjs:3` (`fetchViteEnv`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@netlify/blobs+[...].mjs:107` (`withSpan`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:351` (`compileDecodeCharMap`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:602` (`sortDynamic`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:643` (`processRouteMasks`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:658` (`findFlatMatch`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:669` (`findSingleMatch`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:681` (`findRouteMatch`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:701` (`processRouteTree`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:1030` (`getSafeSessionStorage`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:1131` (`parseSearchWith`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:1160` (`stringifySearchWith`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:1183` (`rewriteBasepath`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:1226` (`createNonReactiveMutableStore`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:1238` (`createNonReactiveReadonlyStore`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:1243` (`createRouterStores`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:1486` (`build`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:1621` (`consider`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:1633` (`invalidate`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:1773` (`previousAt`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:1954` (`legacyMiddleware`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:2008` (`findGlobalNotFoundRouteId`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:2020` (`extractStrictParams`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:2264` (`loadResource`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:2298` (`settleInto`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:2309` (`cacheLoaderMatch`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:2321` (`getParentSnapshot`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:2388` (`chunkFailure`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:2683` (`preloadClientRoute`)
- **Symbol**: `.netlify/functions-internal/server/_libs/@tanstack/react-router+[...].mjs:3287` (`loadServerRoute`)
