import { createFileRoute } from "@tanstack/react-router";

import { handleDownloadRedirect } from "@/lib/analytics/handlers";

// Tracked download: records the click, then 302s to the real GitHub/LFS file.
// The artifact ID is validated against the catalog, so no arbitrary URL can be
// passed through this route.
export const Route = createFileRoute("/api/download/$artifactId")({
  server: {
    handlers: {
      GET: ({ request, params }) => handleDownloadRedirect(request, params.artifactId),
      HEAD: ({ request, params }) => handleDownloadRedirect(request, params.artifactId),
    },
  },
});
