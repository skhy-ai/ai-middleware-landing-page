# Runtime Sequence Flows

## `src/test/analytics-routes.test.ts:encodeGeo`

```mermaid
sequenceDiagram
  participant src_test_analytics_routes_test_ts as src/test/analytics-routes.test.ts
  participant _netlify_functions_internal_server__libs_decimal_js_light_mjs as .netlify/functions-internal/server/_libs/decimal.js-light.mjs
  src_test_analytics_routes_test_ts->>_netlify_functions_internal_server__libs_decimal_js_light_mjs: toString() [L782-L802]
  _netlify_functions_internal_server__libs_decimal_js_light_mjs->>_netlify_functions_internal_server__libs_decimal_js_light_mjs: getBase10Exponent() [L551-L555]
  _netlify_functions_internal_server__libs_decimal_js_light_mjs->>_netlify_functions_internal_server__libs_decimal_js_light_mjs: digitsToString() [L383-L400]
  _netlify_functions_internal_server__libs_decimal_js_light_mjs->>_netlify_functions_internal_server__libs_decimal_js_light_mjs: getZeroString() [L564-L568]
  _netlify_functions_internal_server__libs_decimal_js_light_mjs->>_netlify_functions_internal_server__libs_decimal_js_light_mjs: getZeroString() [L564-L568]
  _netlify_functions_internal_server__libs_decimal_js_light_mjs->>_netlify_functions_internal_server__libs_decimal_js_light_mjs: getZeroString() [L564-L568]
  Note over _netlify_functions_internal_server__libs_decimal_js_light_mjs,_netlify_functions_internal_server__libs_decimal_js_light_mjs: cycle -> getZeroString() [L564-L568]
  Note over _netlify_functions_internal_server__libs_decimal_js_light_mjs,_netlify_functions_internal_server__libs_decimal_js_light_mjs: cycle -> getZeroString() [L564-L568]
  Note over _netlify_functions_internal_server__libs_decimal_js_light_mjs,_netlify_functions_internal_server__libs_decimal_js_light_mjs: cycle -> getZeroString() [L564-L568]
  Note over _netlify_functions_internal_server__libs_decimal_js_light_mjs,_netlify_functions_internal_server__libs_decimal_js_light_mjs: cycle -> getZeroString() [L564-L568]
  Note over _netlify_functions_internal_server__libs_decimal_js_light_mjs,_netlify_functions_internal_server__libs_decimal_js_light_mjs: cycle -> getZeroString() [L564-L568]
```

## `src/test/installers-tracking.test.tsx:trackedHrefs`

```mermaid
sequenceDiagram
  participant src_test_installers_tracking_test_tsx as src/test/installers-tracking.test.tsx
  participant _netlify_functions_internal_server__libs_lodash_mjs as .netlify/functions-internal/server/_libs/lodash.mjs
  src_test_installers_tracking_test_tsx->>_netlify_functions_internal_server__libs_lodash_mjs: map() [L4136-L4138]
  _netlify_functions_internal_server__libs_lodash_mjs->>_netlify_functions_internal_server__libs_lodash_mjs: baseIteratee() [L2955-L2960]
  _netlify_functions_internal_server__libs_lodash_mjs->>_netlify_functions_internal_server__libs_lodash_mjs: baseMatchesProperty() [L2838-L2844]
  _netlify_functions_internal_server__libs_lodash_mjs->>_netlify_functions_internal_server__libs_lodash_mjs: baseMatches() [L2724-L2730]
  _netlify_functions_internal_server__libs_lodash_mjs->>_netlify_functions_internal_server__libs_lodash_mjs: property() [L2935-L2937]
```
