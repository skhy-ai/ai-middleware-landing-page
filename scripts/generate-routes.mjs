// Regenerates src/routeTree.gen.ts without booting the dev server.
// The TanStack router plugin normally does this during `vite dev`/`vite build`;
// this helper exists so typechecking works right after adding a route.
import { Generator, getConfig } from "@tanstack/router-generator";

const config = getConfig(
  {
    target: "react",
    autoCodeSplitting: true,
  },
  process.cwd(),
);

const generator = new Generator({ config, root: process.cwd() });

await generator.run();
console.log("route tree regenerated");
