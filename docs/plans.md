# Master Execution Plan, Parallel Swarm & Deployment Runbook

> **Current Status:** Building is paused per user instruction. Canonical baseline files (`AGENTS.md`, `ANTIGRAVITY-PLAN.md`, `supabase/schema.sql`, `worker.js`, `llms.txt`, `llms-full.txt`) and full documentation (`docs/*`) are in place and ready to execute against this plan when implementation resumes.

---

## 1. Unified Feature Inventory (`F1`–`F30`)

| ID | Stage | Feature | Target File(s) | Milestone |
|---|---|---|---|---|
| `F1` | Core | Single-file zero-dependency SPA (`index.html`), retiring `app.js` & `styles.css` | `index.html` | M2 |
| `F2` | Core | Editorial Void visual tokens (`#000000`, `#0a0a0a`, `#121212`, `#FF4F00`) & Google Fonts | `index.html` | M2 |
| `F3` | Core | Sticky Top Bar with GSAP 3-Lens Switcher (`Consumer` / `Knowledge Worker` / `Engineer`) | `index.html` | M2 |
| `F4` | Core | Live Startup Token Counter pill synced with Context Sandbox + `CTX-001` alert | `index.html` | M2 |
| `F5` | Core | Pro Vault / BYOK Drawer trigger & accessible slide-over shell | `index.html` | M2 / M3 |
| `F6` | Core | 7-Standard Interactive Strip (`01 AGENTS.md` .. `07 MEMORY.md`) + `#std=` deep links | `index.html` | M2 |
| `F7` | Adoption UX | GSAP 3-Lens Dossier with split-screen **Before vs. After** prompt comparison & template | `index.html` | M2 |
| `F8` | Adoption UX | **Copy-Pasteable Persona Starter Kits** (Solo Dev, Marketing Ops, Personal Research Vault) | `index.html` | M2 |
| `F9` | Adoption UX | **Vendor-Neutral Translation Matrix** (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules`, `GEMINI.md`, Copilot, Windsurf, Zed) | `index.html` | M2 |
| `F10` | Core | Live Context & Precedence Sandbox (`cwd` selector + toggleable monorepo file tree) | `index.html` | M2 |
| `F11` | Stage 1 | Real-Time Standards & **Security X-Ray** Linter (`CTX-001`, `SKL-002`, `SEC-003` + **"Audited Safe" badge**) | `index.html` | M2 / M3 |
| `F12` | Core | 5-Step Protocol Packet Trace Scrubber (`AG-UI` -> `SKILL.md` -> `MCP` -> `A2A` -> `STATE_DELTA`, JSON-RPC vs English) | `index.html` | M3 |
| `F13` | Core | Zero-Setup Multi-Standard Wizard (`SKILL.md`, `AGENTS.md`, `MEMORY.md`, `llms.txt`) + `.md` download | `index.html` | M3 |
| `F14` | Stage 1 | **One-Click "Repo-to-Standards" Analyzer** (GitHub URL -> tailored `AGENTS.md` + starter skills) | `index.html`, `worker.js` | M1 / M3 |
| `F15` | Stage 1/2 | Web Crypto SHA-256 Provenance Fingerprinter & Signed Manifest preview | `index.html`, `worker.js` | M1 / M3 |
| `F16` | Stage 1 | **Live Client-Side "Skill Playground"** (Side-by-side Raw vs Governed dry-run via BYOK Gemini/Groq + Simulated mode) | `index.html` | M3 |
| `F17` | Core | Stateless UTF-8 Base64url `#pack=` URL-Hash Pack Sharing & reload hydration | `index.html` | M2 / M3 |
| `F18` | Stage 1 | **1-Command CLI Installer** (`curl -fsSL .../u/:handle/install.sh \| sh` + local single-pack shell snippet) | `index.html`, `worker.js` | M1 / M3 |
| `F19` | Stage 2 | Supabase Magic Link Auth, Cloud Vault CRUD & zero-config `localStorage` Local Vault fallback | `index.html`, `supabase/schema.sql` | M1 / M3 |
| `F20` | Stage 2 | Stratosphere Pro Gate & Stripe Upgrade flow (`client_reference_id` + `POST /webhooks/stripe`) | `index.html`, `worker.js` | M1 / M3 |
| `F21` | Stage 2 | **Community Remix & "Fork-to-Earn" Marketplace** (`marketplace_packs`, 1-Click Remix, telemetry, Creator Stripe Links) | `index.html`, `supabase/schema.sql` | M1 / M3 |
| `F22` | Adoption UX | Agent-readable `/llms.txt` & `/llms-full.txt` synchronized with all 7 standards & edge routes | `llms.txt`, `llms-full.txt` | M1 |
| `F23` | Stage 2 | Hosted Raw Markdown endpoint (`GET /u/:handle/:slug`) with provenance & audit headers | `worker.js` | M1 |
| `F24` | Stage 2 | **Cryptographically Signed Provenance Manifest** (`GET /u/:handle/:slug/manifest.json` + Supabase columns) | `worker.js`, `supabase/schema.sql` | M1 |
| `F25` | Stage 2 | **A2A Agent Card Directory & Endpoint Wrapper** (`GET /u/:handle/.well-known/agent-card.json`) | `worker.js` | M1 |
| `F26` | Stage 2 | **Cross-Harness Portable Memory Bridge** (`GET/POST /u/:handle/memory.md` + `rotate_memory_token` RPC) | `worker.js`, `supabase/schema.sql` | M1 |
| `F27` | Stage 2 | **Per-Profile Live Remote MCP Server** (`POST /mcp/:handle` Streamable HTTP JSON-RPC 2.0 on Supabase) | `worker.js` | M1 |
| `F28` | Core | Emerging Ecosystem Gap Radar & conditional Cloudflare Web Analytics snippet | `index.html` | M2 / M3 |
| `F29` | QA | Automated Node unit/integration tests + Browser Agent multi-viewport verification | `tests/*.mjs`, `tests/e2e/**` | M1–M4 |
| `F30` | Ops | Production GitHub Pages, Supabase & Cloudflare Worker deployment readiness | `README.md`, `docs/plans.md` | M4 |

---

## 2. Parallel 3-Agent Swarm Architecture (Execution Blueprint)

When building resumes, work splits cleanly across three parallel specialist tracks with disjoint file/module boundaries, followed by unified integration and browser verification:

### Agent A — Interactive Atlas Core & Adoption UX (`index.html` Shell + `<script id="atlas-core">` + `<script id="atlas-ui">`)
- Establish Editorial Void CSS tokens (`#000000`, `#0a0a0a`, `#121212`, `1px solid rgba(255,255,255,0.13)`, `#FF4F00`), responsive grid, and approved CDNs (`gsap`, `@supabase/supabase-js@2`, Google Fonts, conditional CF analytics).
- Implement pure `window.AtlasCore` (token estimator, directory precedence engine, `CTX-001` / `SKL-002` / `SEC-003` linter, UTF-8 `#pack=` codec, SHA-256 helper, YAML-safe Markdown builder, repo-to-standards synthesizer) and `window.AtlasStore`.
- Build Sticky Top Bar (3-Lens Switcher, Startup Token Counter, Vault/BYOK Drawer button), 7-Standard Strip + GSAP 3-Lens Dossier (**Analogy**, **Before vs. After Split**, **Actionable Template**), **Copy-Pasteable Persona Starter Kits**, **Vendor-Neutral Translation Matrix**, and **Live Context & Precedence Sandbox**; retire `app.js` and `styles.css`.

### Agent B — Simulator, Stage 1 Workbench & Stage 2 Marketplace UI (`index.html` `<script id="atlas-workbench">`)
- Build 5-step **Protocol Packet Trace Scrubber** (`AG-UI` -> `SKILL.md` -> `MCP` -> `A2A` -> `STATE_DELTA`) with GSAP timeline playback and JSON-RPC vs. plain-English toggle.
- Build **Multi-Standard Wizard** (`SKILL.md`, `AGENTS.md`, `MEMORY.md`, `llms.txt`), **One-Click "Repo-to-Standards" GitHub URL Analyzer**, **Security X-Ray** (`SEC-003` + optional BYOK semantic scan + **"Audited Safe" badge**), **Side-by-Side Skill Playground** (Raw vs. Governed output via BYOK Gemini/Groq or Simulated mode), `.md` download, `#pack=` URL sharing, and 1-command `curl` installer generator.
- Wire `@supabase/supabase-js@2` for Magic Link login, Cloud/Local Vault CRUD, `@handle` management, `rotate_memory_token`, Pro Stripe upgrade gate, live Edge Control Plane console (`/u/:handle/*`, `/mcp/:handle`), and the **Community Remix & Fork-to-Earn Marketplace**.

### Agent C — Supabase Schema, Stratosphere Edge Worker & Agent-Native Docs (`supabase/schema.sql`, `worker.js`, `llms.txt`, `llms-full.txt`, `tests/worker-corpus.test.mjs`)
- Extend `supabase/schema.sql` with Stage 2 telemetry & provenance columns (`token_footprint`, `verified_clients`, `provenance_sig`, `install_count`), `marketplace_packs` view, `creator_stripe_link` HTTPS check, count-protection trigger, and `increment_install` / `rotate_memory_token` RPCs.
- Extend `worker.js` with `GET /api/analyze-repo`, `GET /u/:handle/:slug/manifest.json` signed provenance manifests, case-insensitive slug normalization, singleton-deduplicated `install.sh`, MCP `ping` / `tools/list` / JSON-RPC SDK error compliance, and `install_count` tracking.
- Synchronize `/llms.txt` and `/llms-full.txt` with the complete 7-standard corpus, starter kits, translation matrix, and edge endpoint specs, backed by `tests/worker-corpus.test.mjs`.

---

## 3. Phased Milestone Schedule (`M1` -> `M4`)

1. **Milestone M1 — Edge, Supabase Schema & Agent Corpus (`Agent C`):**
   - Finalize Stage 1 + Stage 2 additions in `supabase/schema.sql`, `worker.js`, `llms.txt`, and `llms-full.txt`.
   - Pass `node --test tests/worker-corpus.test.mjs` covering every route, signature verification, RLS constraint, and MCP method.
2. **Milestone M2 — Standalone `index.html` Atlas Core & Adoption Modules (`Agent A`):**
   - Ship standalone `index.html` Wave 1 (`F1`–`F11`, `F17` codec, `F28`), delete legacy `app.js` & `styles.css`, and update `tests/smoke.mjs`.
3. **Milestone M3 — Simulator, Next-Level Workbench & Stratosphere Cloud UI (`Agent B`):**
   - Integrate Wave 2 modules (`F12`–`F21`) into `index.html`, add `tests/workbench-vault.test.mjs`, and update root `README.md`.
4. **Milestone M4 — Multi-Viewport Browser Audit & Production Release:**
   - Run automated Playwright + Node verification across all viewports and user journeys; push branch, open PR, verify checks, and merge to `main`.

---

## 4. Phase 3: Verification & Zero-Cost Production Deployment Runbook

### Step 4.1 — Automated Functional & Browser Verification
1. **Unit & Worker Suite:**
   ```sh
   node --test tests/*.mjs
   ```
2. **Local Static Preview:**
   ```sh
   python3 -m http.server 8000
   ```
3. **Multi-Viewport Browser Audit (`1440x900` Desktop, `1024x768` Tablet, `390x844` Mobile):**
   - Verify all 3 lenses (`Consumer`, `Knowledge Worker`, `Engineer`) across all 7 standards (`#std=agents-md` .. `#std=memory-md`) and confirm **Before vs. After** split rendering.
   - Download/copy each Persona Starter Kit and filter the Vendor-Neutral Translation Matrix.
   - Toggle Context Sandbox nodes & `cwd` paths; verify deterministic token math and `CTX-001` / `SKL-002` / `SEC-003` lint statuses.
   - Paste a GitHub repo URL in Repo-to-Standards, audit an untrusted skill in Security X-Ray, run a side-by-side Skill Playground dry-run, generate & download a `SKILL.md`, and reload a `#pack=...` URL in a fresh context to confirm exact state restoration.
   - Confirm **zero** `console.error` / `pageerror` events and **zero** horizontal overflow at `390px` width.

### Step 4.2 — Production Deployment (GitHub Pages + Supabase + Cloudflare Worker)
1. **GitHub Repository & Pages (Static Frontend + `/llms*.txt`):**
   - Repository: `https://github.com/iggym/agentic-atlas` (public).
   - GitHub Pages: **Settings -> Pages -> Deploy from a branch**, branch `main`, folder `/ (root)`. No build step; `.nojekyll` at the repo root disables Jekyll so every file is served as-is.
   - Live site: `https://iggym.github.io/agentic-atlas/` (also serves `/agentic-atlas/llms.txt` and `/agentic-atlas/llms-full.txt`). Every push to `main` redeploys automatically.
   - Because the site lives under the `/agentic-atlas/` subpath, `index.html` must use **relative** asset/link paths (no leading `/`).
2. **Supabase Setup (Replaces D1):**
   - Create a free Supabase project, open the SQL Editor, and execute [`supabase/schema.sql`](../supabase/schema.sql) (idempotent; safe to re-run).
   - Enable Email Magic Link OTP under **Authentication -> Providers -> Email** and add `https://iggym.github.io/agentic-atlas/` (and `http://localhost:8000`) to **Redirect URLs**.
   - Copy `SUPABASE_URL`, `SUPABASE_ANON_KEY` (for `window.ATLAS_CONFIG`), and `SUPABASE_SERVICE_KEY` (for Cloudflare Worker secrets only).
3. **Analytics (optional):**
   - GitHub Pages has no built-in analytics. Add a Cloudflare Web Analytics token via `window.ATLAS_CONFIG.cfBeaconToken` (loaded only on non-localhost origins).
4. **Cloudflare Worker (`worker.js` Edge Control Plane — separate origin):**
   - GitHub Pages only serves static files, so the dynamic routes run on Cloudflare Workers at their own origin (e.g. `https://agentic-atlas.<account>.workers.dev` or a custom domain). Set `window.ATLAS_CONFIG.edgeOrigin` in `index.html` to that origin.
   - Deploy [`worker.js`](../worker.js) and configure encrypted secrets:
     - `SUPABASE_URL`
     - `SUPABASE_SERVICE_KEY`
     - `STRIPE_WEBHOOK_SECRET`
     - `PROVENANCE_SIGNING_SECRET` *(optional, for Stage 2 signed manifests)*
   - Routes served by the Worker origin: `/u/*`, `/mcp/*`, `/api/*`, `/webhooks/stripe`. CORS headers already allow calls from the GitHub Pages origin.
5. **Stripe Webhook & Creator Monetization:**
   - Create a Stripe Payment Link for Pro upgrades (passing `?client_reference_id=<supabase_user_uuid>&prefilled_email=<email>` from the Vault Drawer) and point a Stripe webhook (`checkout.session.completed`) at `https://<worker-origin>/webhooks/stripe`.
