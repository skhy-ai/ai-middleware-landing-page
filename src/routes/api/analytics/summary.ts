import { createFileRoute } from "@tanstack/react-router";

import { handleSummaryRequest } from "@/lib/analytics/handlers";

// Aggregated dashboard payload: totals, daily series, countries, paths.
export const Route = createFileRoute("/api/analytics/summary")({
  server: {
    handlers: {
      GET: ({ request }) => handleSummaryRequest(request),
    },
  },
});
