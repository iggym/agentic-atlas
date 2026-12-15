# AGENTS.md — Agentic Standards Studio

## Project Identity & Core Loop
Agentic Standards Studio is a zero-dependency, freemium interactive web application and edge control plane enabling engineers, knowledge workers, and curious consumers to adopt, audit, host, and monetize AI agent standards (`AGENTS.md`, `SKILL.md`, `MCP`, `A2A`, `AG-UI`, `llms.txt`, and portable `MEMORY.md`).

## Architecture & Stack Invariants
- **Zero-Dependency Frontend:** `index.html` must remain 100% vanilla HTML5, CSS3, and ES2023+ JavaScript in a single standalone file. Strictly NO React, Vue, Svelte, TypeScript, Tailwind, npm, Vite, or bundlers.
- **Approved CDNs Only:**
  - GSAP 3.12+ (`gsap.min.js`) for lens transitions and timeline scrubbers.
  - Supabase JS v2 (`@supabase/supabase-js@2`) via jsDelivr for Magic Link Auth and Postgres CRUD.
  - Google Fonts: `Bebas Neue` (headers), `Fraunces` (editorial prose), `IBM Plex Mono` (code/telemetry).
- **Editorial Visual Tokens:**
  - Void background `#000000`, elevated surfaces `#0a0a0a` / `#121212`, hairline borders `1px solid rgba(255,255,255,0.13)`, primary accent `#FF4F00` (International Orange).
- **Persistence & Edge Compute:**
  - Static host: GitHub Pages (`https://iggym.github.io/agentic-atlas/`, deployed from branch `main`, folder `/`, zero build step, `.nojekyll` at root).
  - Database & Auth: **Supabase** (Postgres with Row-Level Security). Do NOT use Cloudflare D1 or R2.
  - Edge runtime: Single-file Cloudflare Worker (`worker.js`) using Web Crypto (`crypto.subtle` for SHA-256 provenance and Stripe HMAC verification) and Supabase REST API.
- **Self-Compliance:** Keep `/llms.txt`, `/llms-full.txt`, and `ANTIGRAVITY-PLAN.md` synchronized with `index.html` and `worker.js`.

## Verification Protocol
- Run Browser Agent verification across desktop (`1440x900`) and mobile (`390x844` iPhone / `1024x768` iPad) viewports.
- Confirm zero console errors, valid token math in the Context Sandbox, functional `#pack=` URL-hash sharing, and zero horizontal overflow on mobile.
