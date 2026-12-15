import { createFileRoute } from "@tanstack/react-router";

import { handleDownloadsRequest } from "@/lib/analytics/handlers";

// All-time download counters consumed by the installer section and dashboard.
export const Route = createFileRoute("/api/analytics/downloads")({
  server: {
    handlers: {
      GET: () => handleDownloadsRequest(),
    },
  },
});
