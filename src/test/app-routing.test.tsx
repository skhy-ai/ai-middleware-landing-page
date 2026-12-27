import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the 2-page partner prospectus route for /partner", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/partner");

    expect(matches.at(-1)?.routeId).toBe("/partner");
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the tools route for /tools", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/tools");

    expect(matches.at(-1)?.routeId).toBe("/tools");
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the tutorials route for /tutorials", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/tutorials");

    expect(matches.at(-1)?.routeId).toBe("/tutorials");
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the pricing route for /pricing", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/pricing");

    expect(matches.at(-1)?.routeId).toBe("/pricing");
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
