# AI Middleware — Public Landing Page & Web Distribution Hub

The official public web portal and binary distribution hub for [AI Middleware](https://github.com/skhy-ai/ai-middleware).

Built with **TanStack Start**, **TanStack Router**, **React 19**, **Tailwind CSS**, and **Supabase**.

---

## 🌟 Key Features

- **Architecture Showcase**: Interactive walkthrough of the decoupled multi-agent architecture (Vidur execution engine, DataC hygiene, DataS streaming telemetry, and aimiddleware orchestrator).
- **Desktop Studio Cockpit Portal**: Direct entry point and download portal for the Electron / Web Operational Cockpit (`http://localhost:5173`).
- **Git LFS Distribution & Installers**: Desktop & server installers are tracked as Git LFS placeholders in the core repository, with instructions for pulling assets with `git lfs pull` or running live from source.
- **Partner Prospectus (`/partner`)**: Comprehensive 5-pillar strategic partnership framework, governance deck, and PDF export.
- **Early Access & Telemetry Waitlist**: Fully integrated Supabase interest capture form with client-side schema validation (Zod).
- **Responsive Dark Mode Design**: High-density engineering aesthetics designed with Radix UI and Tailwind CSS.

---

## 🚀 Getting Started

### 1. Installation

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your Supabase project credentials:

```bash
cp .env.example .env
```

```env
SUPABASE_PROJECT_ID="your-project-id"
SUPABASE_PUBLISHABLE_KEY="your-publishable-key"
SUPABASE_URL="https://your-project.supabase.co"
VITE_SUPABASE_PROJECT_ID="your-project-id"
VITE_SUPABASE_PUBLISHABLE_KEY="your-publishable-key"
VITE_SUPABASE_URL="https://your-project.supabase.co"
```

### 3. Development Server

Start the local development server on port 3000:

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production

```bash
npm run build
npm run preview
```

### 5. Running Tests

```bash
npm run test
```

---

## 📁 Project Structure

```text
ai-middleware-landing-page/
├── public/                  # Favicons, metadata images, static assets
├── src/
│   ├── components/          # Reusable UI components & Radix UI primitives
│   ├── hooks/               # Custom React hooks
│   ├── integrations/        # Supabase API client and database contracts
│   ├── lib/                 # Utility helpers and Zod interest schemas
│   ├── routes/
│   │   ├── __root.tsx       # Root layout and head metadata
│   │   ├── index.tsx        # Main landing page
│   │   └── partner.tsx      # Partner prospectus and enterprise deck
│   ├── test/                # Unit and integration test suites (Vitest)
│   ├── router.tsx           # TanStack Router configuration
│   ├── routeTree.gen.ts     # Auto-generated TanStack route tree
│   ├── server.ts            # SSR entry point wrapper
│   └── styles.css           # Tailwind CSS directives and theme variables
├── drizzle/                 # Drizzle ORM migrations for interest capture
├── components.json          # shadcn/ui configuration
├── vite.config.ts           # Vite + TanStack Start configuration
└── package.json             # Project dependencies and npm scripts
```

---

## 🔗 Related Repositories

- **Core Framework & Orchestrator**: [ai-middleware](https://github.com/skhy-ai/ai-middleware)
  - Vidur AI Execution Gateway: `http://localhost:8000`
  - DataS Telemetry & Streaming Engine: `http://localhost:8001`
  - DataC Acquisition & Hygiene Engine: `http://localhost:8002`
  - aimiddleware Orchestrator Control Plane: `http://localhost:8003`
  - Desktop Studio Cockpit: `http://localhost:5173`

