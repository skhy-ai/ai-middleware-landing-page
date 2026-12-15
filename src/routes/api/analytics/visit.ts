import { createFileRoute } from "@tanstack/react-router";

import { handleVisitRequest } from "@/lib/analytics/handlers";

// Page-view beacon. Always answers 204 (or a validation error) so the browser
// never sees popups or console noise from analytics.
export const Route = createFileRoute("/api/analytics/visit")({
  server: {
    handlers: {
      POST: ({ request }) => handleVisitRequest(request),
    },
  },
});
