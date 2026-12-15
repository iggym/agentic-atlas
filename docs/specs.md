# Technical Specifications & Interface Contracts

## 1. Architecture & Stack Invariants

| Layer | Specification | Hard Guardrails |
|---|---|---|
| **Frontend (`index.html`)** | Single standalone file: 100% vanilla HTML5, inline CSS3, inline ES2023+ JS | Strictly **NO** React, Vue, Svelte, TypeScript, Tailwind, npm build step, Vite, or bundlers. Retire separate `app.js` / `styles.css` when building the unified SPA. |
| **Approved CDNs** | `gsap@3.12.5` (`gsap.min.js`), `@supabase/supabase-js@2` (jsDelivr), Google Fonts (`Bebas Neue`, `Fraunces`, `IBM Plex Mono`), optional Cloudflare Web Analytics (`beacon.min.js`) | Load analytics beacon conditionally only when `window.ATLAS_CONFIG.cfBeaconToken` is non-empty on a non-localhost origin. App must degrade gracefully if CDNs are offline. |
| **Visual Design Tokens** | Void `#000000`, surfaces `#0a0a0a` & `#121212`, hairline `1px solid rgba(255,255,255,0.13)`, accent `#FF4F00` (International Orange), semantic status `#00E676` (PASS) / `#FFB300` (WARN) / `#FF3D00` (FAIL) | Zero horizontal overflow (`scrollWidth <= innerWidth`) and zero console errors across `1440x900`, `1024x768`, and `390x844`. |
| **Static Hosting** | GitHub Pages at `https://iggym.github.io/agentic-atlas/` (branch `main`, folder `/`, no build step, `.nojekyll`) | Serves `/index.html`, `/llms.txt`, and `/llms-full.txt` directly from repository root. |
| **Database & Auth** | **Supabase** (Postgres 15+ with `pgcrypto`, Magic Link Auth, Row-Level Security, SECURITY DEFINER RPCs) | **Use Supabase exclusively** for persistence, registry, telemetry, and memory sync. Do **NOT** use Cloudflare D1, KV, or R2. |
| **Edge Compute** | Single-file Cloudflare Worker (`worker.js`, ES Module) | Uses Web Crypto (`crypto.subtle`) for SHA-256 digests, HMAC-SHA256 Stripe webhook verification, and Ed25519/HMAC provenance signing, plus `fetch()` against Supabase PostgREST. |

---

## 2. The 7-Standard Corpus Specification

Every standard in the Atlas (`#std=<id>`) exposes 3 audience lenses (`consumer`, `worker`, `engineer`), a **Before vs. After** prompt/token comparison, a primary spec URL, and an actionable starter template:

| # |Hash ID | Standard | Layer | Primary Source |
|---|---|---|---|---|
| `01` | `agents-md` | `AGENTS.md` | Repo Instructions & Invariants | `https://agents.md/` |
| `02` | `skill-md` | `SKILL.md` (Agent Skills) | Reusable On-Demand Procedures | `https://agentskills.io/` |
| `03` | `mcp` | `MCP` | JSON-RPC Tool, Resource & Prompt Bus | `https://modelcontextprotocol.io/` |
| `04` | `a2a-acp` | `A2A` | Agent Cards & Cross-Agent Delegation | `https://a2a-protocol.org/` |
| `05` | `ag-ui` | `AG-UI` | Streaming Agent-to-UI Event Protocol | `https://docs.ag-ui.com/` |
| `06` | `llms-txt` | `llms.txt` | Domain-Root Agent Documentation Index | `https://llmstxt.org/` |
| `07` | `memory-md` | `MEMORY.md` | Portable Cross-Harness Working Memory | Hosted Studio Bridge (`/u/:handle/memory.md`) |

---

## 3. Vendor-Neutral Client Compatibility & Precedence Matrix

Verified against current vendor documentation so the interactive matrix accurately models real client lookup behavior:

| Client / Harness | Native `AGENTS.md` | Vendor-Specific Files | Skills Directory | Precedence & Lookup Behavior | Recommended Single-Source Bridge |
|---|---|---|---|---|---|
| **OpenAI Codex CLI / Cloud** | Yes (Primary) | `AGENTS.override.md` | `.agents/skills/<slug>/SKILL.md` | Concatenates `~/.codex/AGENTS.md` -> repo root `AGENTS.md` -> nested `cwd` `AGENTS.md` (`AGENTS.override.md` wins per level). | Author canonical `AGENTS.md` at repo root. |
| **Claude Code (v2.1.277+)** | Yes (Fallback when no `CLAUDE.md`) | `CLAUDE.md`, `.claude/CLAUDE.md`, `CLAUDE.local.md`, `.claude/rules/*.md` | `.claude/skills/<slug>/SKILL.md` | Managed policy -> `~/.claude/CLAUDE.md` -> ancestor-to-`cwd` `CLAUDE.md` (or `AGENTS.md` if no `CLAUDE.md` exists) -> `CLAUDE.local.md`. Supports `@path` imports and auto-memory `MEMORY.md` (first 200 lines / 25 KB). | Keep canonical `AGENTS.md`; either omit `CLAUDE.md`, symlink `ln -s AGENTS.md CLAUDE.md`, or put `@AGENTS.md` inside `CLAUDE.md`. |
| **Cursor** | Yes | `.cursor/rules/*.mdc` (legacy `.cursorrules` deprecated), `CLAUDE.md` | `.agents/skills/` & `.claude/skills/` | Team Rules -> Project `.cursor/rules/*.mdc` + root `AGENTS.md` / `CLAUDE.md` -> User Rules. | Author root `AGENTS.md`; use `.cursor/rules/*.mdc` only for file-glob rules. |
| **Gemini CLI / Antigravity** | Via `contextFileName` or skill bridge | `GEMINI.md`, `~/.gemini/GEMINI.md` | `.agents/skills/<slug>/SKILL.md` | Loads `~/.gemini/GEMINI.md` -> repo root -> `cwd` hierarchy; supports `@file` imports and configurable `contextFileName: ["AGENTS.md", "GEMINI.md"]`. | Set `contextFileName` or import `@AGENTS.md` in `GEMINI.md`; store skills in `.agents/skills/`. |
| **GitHub Copilot (VS Code & Coding Agent)** | Yes | `.github/copilot-instructions.md`, `.github/instructions/**/*.instructions.md` | `.github/skills/` / `.agents/skills/` | Reads `.github/copilot-instructions.md` and `AGENTS.md` (plus path-scoped `.instructions.md` and `CLAUDE.md` / `GEMINI.md` compatibility). | Author root `AGENTS.md`; optionally link `.github/copilot-instructions.md` for org templates. |
| **Windsurf / Devin Desktop** | Yes | `.windsurf/rules/*.md`, `.devin/rules/*.md` (legacy `.windsurfrules`) | `.agents/skills/<slug>/SKILL.md` | Global rules -> workspace rules + `AGENTS.md` directory hierarchy. | Author root `AGENTS.md` + `.agents/skills/`. |
| **Zed Agent** | Yes | `.rules`, `AGENT.md`, `CLAUDE.md`, `GEMINI.md` | `~/.config/zed/skills` / project skills | Uses first match in project: `.rules` -> `.cursorrules` -> `.windsurfrules` -> `.clinerules` -> `.github/copilot-instructions.md` -> `AGENT.md` -> `AGENTS.md` -> `CLAUDE.md` -> `GEMINI.md` (overrides `~/.config/zed/AGENTS.md`). | Remove legacy `.rules`/`.cursorrules` so `AGENTS.md` is selected directly. |

---

## 4. `index.html` Internal Architecture & DOM Contracts

### 4.1 Runtime Configuration (`window.ATLAS_CONFIG`)

```js
window.ATLAS_CONFIG = Object.assign({
  supabaseUrl: '',          // Optional: enables Cloud Vault, Magic Link Auth & live Registry
  supabaseAnonKey: '',      // Optional: public anon key (RLS enforced in Supabase)
  edgeOrigin: '',           // Defaults to window.location.origin for /u/*, /mcp/*, /api/*
  stripePaymentLink: '',    // Stripe Checkout / Payment Link for Pro upgrade
  cfBeaconToken: ''         // Optional Cloudflare Web Analytics token (skipped on localhost)
}, window.ATLAS_CONFIG || {});
```

 When `supabaseUrl` / `supabaseAnonKey` are empty, `index.html` runs in **Local Vault Mode** (`localStorage` CRUD + curated offline Marketplace seed packs + deterministic Dry-Run simulation) with zero network/console errors.

### 4.2 Pure Testable Core (`<script id="atlas-core">` -> `window.AtlasCore`)

`AtlasCore` must execute cleanly in both browsers and Node `node:vm` without touching the DOM prior to `DOMContentLoaded`:

- **Datasets:** `STANDARDS` (7 items), `STARTER_KITS` (`solo-dev`, `marketing-ops`, `research-vault`), `CLIENT_MATRIX`, `TRACE_STEPS` (5 protocol trace frames), `SANDBOX_FIXTURES`, `SEED_MARKETPLACE_PACKS`.
- **`estimateTokens(text)`:** Deterministic heuristic (`0` for empty/whitespace, else `Math.max(1, Math.ceil(trimmed.length / 4))`).
- **`computePrecedence(cwd, nodes)`:** Given `cwd` (`'/'`, `'/apps/billing'`, `'/apps/web'`) and toggleable repo nodes, returns `{ activeNodes, shadowedNodes, outOfScopeNodes, startupTokens, chain }`.
- **`lintArtifact({ fileType, slug, title, description, content, permissions, startupTokens })`:** Evaluates:
  - `CTX-001` (Context Budget): `PASS` <= 2,000 tokens; `WARN` 2,001–4,000 tokens; `FAIL` > 4,000 tokens.
  - `SKL-002` (Schema & Naming): Validates slug `^[a-z0-9][a-z0-9._-]{0,63}$`, blocks reserved route names (`install.sh`, `memory.md`, `agent-card.json`, `agent.json`, `manifest.json`), and for `skill_md` validates YAML frontmatter (`name` kebab-case <= 64 chars, non-empty `description` <= 1,024 chars).
  - `SEC-003` (Security X-Ray — Prompt Injection, Secrets & Permissions): Flags leaked credentials (`sk-`, `ghp_`, `AKIA`, `whsec_`, `eyJ`, `SUPABASE_SERVICE_KEY`), prompt-injection directives (`ignore previous instructions`, `disregard system prompt`, hidden zero-width Unicode `\u200B-\u200F\uFEFF`, untrusted `curl ... | sh` / `wget ... | bash` exfiltration), and high-risk permissions (`shell: 'exec'`, `net: 'unrestricted'`). Computes `auditScore` (`0–100`) and `auditedSafe` boolean (`auditScore >= 90 && no SEC-003 FAIL`).
- **`sha256Hex(text)`:** Async Web Crypto `SHA-256` returning 64 lowercase hex characters.
- **`encodePackHash(pack)` / `decodePackHash(hash)`:** UTF-8-safe Base64url (`TextEncoder` -> `btoa` URL-safe) encoding `{ v: 1, file_type, slug, title, description, content, permissions, lens }`. Never throws on malformed `#pack=` input (returns `null`) and renders exclusively via `textContent` / form `.value` (never `innerHTML`).
- **`buildPackMarkdown(state)`:** Emits canonical Markdown (`JSON.stringify` scalar escaping in YAML frontmatter for `SKILL.md`).
- **`synthesizeRepoStandards(repoTreeAndManifests)`:** Pure analyzer converting GitHub repo metadata + detected manifests (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, `Makefile`, existing rule files) into a tailored `AGENTS.md` + starter `SKILL.md` bundle.
- **`validateStripeTipUrl(url)`:** Allows only `https://buy.stripe.com/[A-Za-z0-9_-]+` URLs.

### 4.3 Canonical URL Hash & DOM Selectors

- **Hash routes:**
  - `#std=<agents-md|skill-md|mcp|a2a-acp|ag-ui|llms-txt|memory-md>` -> selects standard & scrolls/updates dossier.
  - `#pack=<base64url>` -> hydrates Workbench on initial load and `hashchange`.
- **Key section IDs:**
  - `#top-bar` (`[data-lens]`, `#startup-token-counter`, `#open-vault-btn`)
  - `#standards-strip` & `#standard-dossier` (`#dossier-before`, `#dossier-after`, `#dossier-template`)
  - `#starter-kits` (`[data-kit="solo-dev"|"marketing-ops"|"research-vault"]`)
  - `#translation-matrix` (`#matrix-table`, `[data-client-filter]`)
  - `#context-sandbox` (`#sandbox-cwd`, `#sandbox-files`, `#sandbox-precedence-chain`, `#sandbox-lint-output`)
  - `#trace-module` (`#trace-scrubber`, `[data-trace-step="0..4"]`, `[data-trace-mode="jsonrpc"|"english"]`)
  - `#workbench-module` (Multi-standard wizard, `#gh-repo-input` Repo-to-Standards analyzer, `#security-xray` auditor + badge, `#dryrun-panel` side-by-side Gemini/Groq/Simulated playground, `#wb-share-url` + `install.sh` snippet)
  - `#marketplace-module` (`#mp-search`, `#mp-grid`, 1-Click Remix, creator Stripe tip links)
  - `#vault-drawer` (Supabase Magic Link Auth, `@handle` settings, Cloud/Local pack list, Pro upgrade gate, live Edge endpoints & `rotate_memory_token` control)

---

## 5. Edge Worker (`worker.js`) Route & Protocol Specifications

Required Worker secrets:
- `SUPABASE_URL`
- `SUPABASE_SERVICE_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `PROVENANCE_SIGNING_SECRET` (optional HMAC-SHA256 / Ed25519 key for signed provenance manifests; falls back to SHA-256 integrity headers when unset)
- `GITHUB_PUBLIC_TOKEN` (optional higher-rate-limit read-only token for server-side GitHub tree fetches; works unauthenticated at 60 req/hr per IP or client-side)

| Route | Method | Auth | Response & Behavior |
|---|---|---|---|
| `/u/:handle/:slug` | `GET` | Public | Case-insensitive `.md` normalization (`/u/alice/AGENTS.md` or `/u/alice/agents-md`). Returns `200 text/markdown; charset=utf-8` with `X-Provenance-SHA256`, `X-Audit-Score`, `X-Provenance-Sig` (when signed), and CORS headers. Increments `install_count` asynchronously via `ctx.waitUntil`. |
| `/u/:handle/:slug/manifest.json` | `GET` | Public | Stage 2 **Cryptographic Provenance Manifest**: returns `{ handle, slug, file_type, sha256_hash, token_footprint, audit_score, permissions, verified_clients, updated_at, signature }` signed by the Edge Worker. |
| `/u/:handle/install.sh` | `GET` | Public | Returns POSIX `#!/usr/bin/env sh` (`set -eu`) installer. Enforces `SAFE_SLUG_RE`, single-quotes all URLs/paths, deduplicates singleton `agents_md` (+ `CLAUDE.md` symlink), `llms_txt`, and `memory_md`, and writes all public `skill_md` packs under `.agents/skills/<slug>/SKILL.md`. |
| `/u/:handle/.well-known/agent-card.json` (alias `agent.json`) | `GET` | Public | Returns A2A-compliant Agent Card JSON (`name`, `description`, `url`, `version`, `supportedInterfaces` pointing to `/mcp/:handle` `MCP-STREAMABLE-HTTP`, `capabilities`, and SHA-256-tagged `skills`). |
| `/u/:handle/memory.md` | `GET`, `POST` | Bearer `memory_write_token` (`GET` also allows public if user opted in) | Cross-harness portable memory bridge. `GET` sends `Cache-Control: private, no-store` for private memory. `POST` accepts `{ content, mode: "replace" \| "append", is_public? }`, enforces constant-time token check, recomputes SHA-256, and upserts `memory_md` in Supabase. |
| `/mcp/:handle` | `POST` | Public read (optional Bearer for private packs) | Stateless **Streamable HTTP MCP** (JSON-RPC 2.0). Supports `initialize` (version negotiation), `ping`, `tools/list`, `prompts/list`, `prompts/get`, `resources/list`, `resources/read`, `202` for notifications, and JSON-RPC error envelopes. |
| `/api/analyze-repo?repo=owner/name` | `GET` | Public (rate-limited / cached 5 min at edge) | Stage 1 **Repo-to-Standards Analyzer** helper: fetches GitHub repo metadata, root tree, and manifest snippets with `User-Agent: Agentic-Standards-Studio/1.0`, returning normalized JSON so the client synthesizes `AGENTS.md` + starter `SKILL.md` in <3s without browser CORS friction. |
| `/webhooks/stripe` | `POST` | `stripe-signature` (`t` <= 300s + HMAC-SHA256 `v1`) | Constant-time signature verification; handles `checkout.session.completed`, matching `client_reference_id` (UUID) first and case-insensitive email second to `PATCH public.profiles SET is_pro = true, stripe_customer_id = ...`. |

---

## 6. Supabase Database & Security Specification (`supabase/schema.sql`)

All persistent state lives in **Supabase Postgres** (never D1):

1. **`public.profiles`:**
   - Columns: `id uuid PK` (`references auth.users`), `email text`, `handle text unique check (handle ~ '^[a-z0-9][a-z0-9-]{0,63}$')`, `is_pro boolean default false`, `stripe_customer_id text`, `memory_write_token text default encode(gen_random_bytes(24), 'hex')`, `created_at timestamptz`.
   - RLS & Privileges: `SELECT` restricted to `auth.uid() = id`; `UPDATE` revoked at table level and granted **only** on `UPDATE (handle)` to `authenticated` so users cannot self-upgrade `is_pro` or tamper with billing/tokens.
   - Public projection: `public.public_profiles` view (`id, handle, is_pro, created_at`) granted `SELECT` to `anon, authenticated`.
2. **`public.skill_packs`:**
   - Columns: `id uuid PK`, `user_id uuid FK`, `slug text` (`^[a-z0-9][a-z0-9._-]{0,63}$`, reserved-slug check), `file_type` (`agents_md`, `skill_md`, `llms_txt`, `memory_md`), `title`, `description`, `content`, `sha256_hash`, `token_footprint integer default 0`, `permissions jsonb`, `verified_clients text[] default '{}'`, `audit_score integer default 100`, `provenance_sig text default ''`, `is_public boolean default true`, `remix_count integer default 0`, `install_count integer default 0`, `creator_stripe_link text` (`check (creator_stripe_link = '' or creator_stripe_link ~ '^https://buy\.stripe\.com/[A-Za-z0-9_-]+')`), `updated_at timestamptz`, `unique(user_id, slug)`.
   - Trigger protection: `BEFORE UPDATE` trigger prevents direct client-side inflation of `remix_count` / `install_count` and auto-updates `updated_at`.
3. **Views & `SECURITY DEFINER` RPCs:**
   - `public.marketplace_packs` view: joins public `skill_packs` (`is_public = true` and `file_type <> 'memory_md'`) with `profiles.handle` (`author_handle`) and `profiles.is_pro` (`author_is_pro`) for single-query Marketplace discovery without exposing private profile columns.
   - `public.increment_remix(pack_id uuid)`: Atomically increments `remix_count` on public packs.
   - `public.increment_install(pack_id uuid)`: Atomically increments `install_count` when served via `worker.js`.
   - `public.rotate_memory_token() returns text`: Regenerates `memory_write_token` for `auth.uid()` and returns the new token.
