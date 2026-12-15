import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { InstallersSection } from "@/components/InstallersSection";
import {
  DOWNLOAD_ARTIFACTS,
  getDownloadArtifact,
  trackedDownloadUrl,
} from "@/data/download-artifacts";

// The section links to /tutorials via the router; a plain anchor is enough here.
vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    children,
    className,
  }: {
    to: string;
    children: React.ReactNode;
    className?: string;
  }) => (
    <a href={to} className={className}>
      {children}
    </a>
  ),
}));

const COUNTS = {
  mode: "blobs" as const,
  seeded: false,
  generatedAt: "2026-12-15T00:00:00.000Z",
  total: 1204,
  byArtifact: {
    "core.windows.exe": 320,
    "core.windows.bat": 12,
    "core.macos.pkg": 90,
    "core.macos.binary": 20,
    "core.macos.sh": 4,
    "core.linux.binary": 60,
    "core.linux.deb": 41,
    "core.linux.tar.gz": 33,
    "core.linux.sh": 5,
    wheel: 77,
  },
  byTier: { core: 1204 },
};

function renderSection() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <InstallersSection />
    </QueryClientProvider>,
  );
}

function trackedHrefs(container: HTMLElement): string[] {
  return Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href^="/api/download/"]')).map(
    (anchor) => anchor.getAttribute("href") ?? "",
  );
}

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(JSON.stringify(COUNTS), { status: 200 })),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Installer download tracking", () => {
  it("routes every download action through the tracked redirect route", async () => {
    const { container } = renderSection();

    await waitFor(() => {
      expect(screen.getByRole("link", { name: /Download Setup Wizard/ }).getAttribute("href")).toBe(
        trackedDownloadUrl("core.windows.exe"),
      );
    });

    // Windows is the default OS, tier "core".
    expect(screen.getByRole("link", { name: /Tier \.bat Installer/ }).getAttribute("href")).toBe(
      trackedDownloadUrl("core.windows.bat"),
    );
    expect(screen.getByRole("link", { name: /Download Wheel/ }).getAttribute("href")).toBe(
      trackedDownloadUrl("wheel"),
    );

    const hrefs = trackedHrefs(container);
    expect(hrefs.length).toBeGreaterThanOrEqual(3);

    for (const href of hrefs) {
      const id = decodeURIComponent(href.replace("/api/download/", ""));
      const artifact = getDownloadArtifact(id);
      expect(artifact, `${id} must exist in the catalog`).toBeTruthy();
      expect(artifact?.available, `${id} must be an enabled artifact`).toBe(true);
    }
  });

  it("shows live per-artifact and total counters once the API resolves", async () => {
    renderSection();

    await waitFor(() => {
      expect(screen.getByText("1,204")).toBeInTheDocument();
    });

    const wizard = screen.getByRole("link", { name: /Download Setup Wizard/ });
    expect(within(wizard).getByText("320")).toBeInTheDocument();
    expect(within(wizard).getByText("320")).toHaveAttribute("title", "320 downloads");

    expect(screen.getByText(/total downloads/)).toBeInTheDocument();
    expect(screen.getByText("Live counts")).toBeInTheDocument();
  });

  it("labels development sample data instead of presenting it as live", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response(JSON.stringify({ ...COUNTS, mode: "memory", seeded: true }), {
            status: 200,
          }),
      ),
    );

    renderSection();

    await waitFor(() => {
      expect(screen.getByText("Sample data (dev)")).toBeInTheDocument();
    });
  });

  it("renders a dash, not a fake zero, when the analytics API is unavailable", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("nope", { status: 500 })),
    );

    const { container } = renderSection();

    // The installer links still work even with no analytics backend.
    await waitFor(() => {
      expect(trackedHrefs(container).length).toBeGreaterThanOrEqual(3);
    });

    expect(screen.getByText(/total downloads/).textContent).toContain("—");
    expect(screen.queryByText("Live counts")).not.toBeInTheDocument();
  });

  it("keeps unavailable builds disabled and uncounted on Linux", async () => {
    const { container } = renderSection();

    fireEvent.click(screen.getByRole("button", { name: /Linux \(x86_64/ }));
    fireEvent.click(screen.getByRole("button", { name: /Tier 1 .* Edge GPU/ }));

    await waitFor(() => {
      expect(screen.getAllByText("Rebuilding").length).toBe(3);
    });

    // The fallback script is always available and still tracked.
    const script = screen.getByRole("link", { name: /Fallback \.sh Script/ });
    expect(script.getAttribute("href")).toBe(trackedDownloadUrl("tier1-edge-gpu.linux.sh"));

    for (const href of trackedHrefs(container)) {
      const id = decodeURIComponent(href.replace("/api/download/", ""));
      const artifact = getDownloadArtifact(id);
      // The wheel sits outside the tier panel and is always offered.
      if (artifact?.tierId === "wheel") continue;
      expect(artifact?.tierId).toBe("tier1-edge-gpu");
    }

    expect(getDownloadArtifact("tier1-edge-gpu.linux.deb")?.available).toBe(false);
    expect(container.querySelector('a[href="/api/download/tier1-edge-gpu.linux.deb"]')).toBeNull();
  });

  it("maps every catalog artifact to a tracked URL the UI could use", () => {
    for (const artifact of DOWNLOAD_ARTIFACTS) {
      expect(trackedDownloadUrl(artifact.id)).toBe(`/api/download/${artifact.id}`);
    }
  });
});
