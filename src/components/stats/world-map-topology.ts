import type { WorldTopology } from "@/data/world-topology-types";

let pending: Promise<WorldTopology> | null = null;

/**
 * Loads the bundled Natural Earth outline on demand. The dynamic import keeps
 * ~120 KB of coastline data out of the home-page bundle and out of the initial
 * /stats JS; nothing here touches the network beyond the app's own JS chunk.
 */
export function loadWorldTopology(): Promise<WorldTopology> {
  pending ??= import("@/data/world-110m").then((module) => module.WORLD_110M);
  return pending;
}
