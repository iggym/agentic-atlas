# Goals, Product Vision & Two-Stage Evolution

## 1. Master Goal

Transform **Agentic Standards Studio** from a static educational reference into the **de facto interactive workbench, edge control plane, and distribution hub** for AI agent conventions—enabling curious consumers, knowledge workers, and engineers to adopt, audit, simulate, host, and monetize the 7 open agentic standards:

1. **`AGENTS.md`** — Repository-scoped project instructions and invariants
2. **`SKILL.md` (Agent Skills)** — Reusable procedures with YAML metadata and progressive disclosure
3. **`MCP` (Model Context Protocol)** — JSON-RPC 2.0 connectivity for prompts, resources, and tools
4. **`A2A` (Agent-to-Agent Protocol)** — Cross-framework agent discovery (`agent-card.json`) and task delegation
5. **`AG-UI` (Agent-User Interaction)** — Event-based streaming protocol connecting agent loops to UIs
6. **`llms.txt` / `llms-full.txt`** — Domain-root Markdown discovery index and full reference corpus
7. **`MEMORY.md`** — Portable, private-by-default cross-harness working memory with distilled context

All persistence, auth, registry telemetry, and portable memory storage standardize on **Supabase** (Postgres + Magic Link Auth + Row-Level Security) paired with **GitHub Pages** (static frontend at `https://iggym.github.io/agentic-atlas/`) and a single-file **Cloudflare Edge Worker (`worker.js`)**—strictly **never** Cloudflare D1 or R2—while keeping the frontend a zero-build, single-file `index.html`.

---

## 2. Three-Tier Core Product Loop

1. **Free Tier — 3-Lens Interactive Atlas & Precedence Sandbox:**
   - Dynamically morph every standard across **Consumer**, **Knowledge Worker**, and **Engineer** lenses.
   - Simulate hierarchical monorepo directory precedence (`cwd` selector + toggleable repo nodes) and live startup token budgets.
   - Scrub end-to-end `AG-UI` -> `SKILL.md` -> `MCP` -> `A2A` -> `STATE_DELTA` protocol traces with JSON-RPC vs. plain-English callouts.
2. **Free Tier — Zero-Setup Browser Workbench:**
   - Author `SKILL.md`, `AGENTS.md`, `MEMORY.md`, and `llms.txt` packs with live preview, `.md` download, and stateless `#pack=` URL-hash sharing.
   - Auto-generate repo-tailored `AGENTS.md` + starter skills from any public GitHub URL.
   - Audit third-party packs in a client-side **Security X-Ray** with SHA-256 provenance fingerprinting, and dry-run prompts side-by-side via BYOK Gemini/Groq (or deterministic local simulation).
3. **Pro Tier — Stratosphere Edge Control Plane & Marketplace (Cloudflare + Supabase):**
   - Turn every `@handle` profile into live infrastructure: hosted raw Markdown (`/u/:handle/:slug`), one-line `install.sh` scripts, A2A Agent Cards (`/u/:handle/.well-known/agent-card.json`), a remote Streamable HTTP MCP server (`/mcp/:handle`), portable `MEMORY.md` read/write sync, cryptographically signed provenance manifests, and a remixable community marketplace with creator Stripe Payment Links.

---

## 3. Content & UX Principles That Drive Adoption

Every screen and standard module must enforce four adoption principles:

1. **Show the "Before vs. After" Prompt:**
   - Every standard opens with a concrete split-screen comparison:
     - **Without the standard:** Copy-pasting ~4,000 words of boilerplate into every chat, context bloat, and brittle hallucinations.
     - **With the standard:** ~100 tokens of structured metadata, progressive disclosure, and deterministic tool execution.
2. **Copy-Pasteable Persona Starter Kits:**
   - Provide instant one-click copy, `.md` download, `#pack=` share link, and "Load in Workbench" actions for common personas:
     - **Solo Developer Starter Pack** (`AGENTS.md` + pre-commit test/lint skill + portable `MEMORY.md`)
     - **Marketing Ops Skill Bundle** (`weekly-synthesis`, campaign brief generator, brand guardrail `AGENTS.md`)
     - **Personal Research Vault** (citation-first synthesis `SKILL.md`, source index `llms.txt`, distilled `MEMORY.md`)
3. **Vendor-Neutral Translation Matrix:**
   - Eliminate confusion across overlapping instruction filenames (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules/*.mdc` / legacy `.cursorrules`, `GEMINI.md`, `.github/copilot-instructions.md`, `.windsurfrules`, `.rules`) with an interactive live compatibility matrix showing **which client reads which file, in what precedence order, and how to bridge them cleanly** (`ln -s AGENTS.md CLAUDE.md` or `@AGENTS.md` import).
4. **Lightweight, Fast & Agent-Readable Itself:**
   - Practice what the Studio preaches: ship synchronized `/llms.txt` and `/llms-full.txt` at the domain root so visitors can point Claude Code, Cursor, Codex, Gemini CLI, or Antigravity directly at the site as a live reference manual.

---

## 4. Two-Stage Product Evolution

### Stage 1: "Next Level" (From Static Reference to Active Daily Utility)

1. **One-Click "Repo-to-Standards" Analyzer (GitHub URL Input):**
   - Users paste any public GitHub URL (`https://github.com/owner/repo`).
   - The Edge Worker (or client-side GitHub REST fetcher with offline fallback) inspects the root tree via GitHub's public API, detects existing `AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, or `Makefile`, and synthesizes a ready-to-merge `AGENTS.md` + starter `.agents/skills/` bundle in seconds.
2. **"Prompt Injection & Permission Firewall" Auditor (Security X-Ray):**
   - Users paste any third-party `SKILL.md`, `AGENTS.md`, or `mcp.json` into the Security X-Ray before installing it.
   - Deterministic client-side static rules (`CTX-001`, `SKL-002`, `SEC-003`) + optional BYOK Gemini/Groq semantic analysis flag indirect prompt injections, exfiltration URLs, over-broad `fs`/`net`/`shell` permissions, hidden zero-width characters, and leaked secrets—computing a `0–100` `audit_score` and issuing a shareable **"Audited Safe" badge**.
3. **Live Client-Side "Skill Playground" (Side-by-Side Dry-Run Simulator):**
   - Users test their `SKILL.md` or `AGENTS.md` in-browser against a realistic task prompt using ephemeral memory-only BYOK Gemini Free API or Groq keys (plus a zero-key deterministic preview mode).
   - Renders a live side-by-side comparison: **Raw Model Output (No Standard)** vs. **Governed Agent Output (With `AGENTS.md` + `SKILL.md`)** to prove ROI immediately.
4. **1-Command CLI Installer (`curl ... | sh` One-Liner):**
   - Every profile and pack generates a zero-dependency POSIX shell snippet (`curl -fsSL https://<domain>/u/<handle>/install.sh | sh`) that materializes `.agents/skills/<slug>/SKILL.md`, `AGENTS.md`, `MEMORY.md`, `llms.txt`, and `CLAUDE.md` symlinks directly into the current working directory on macOS, Linux, and Chromebook Crostini.

### Stage 2: "The Stratosphere" (Network Effects & Protocol-Level Lock-In on Supabase + Cloudflare)

1. **Every User Profile as a Live Remote MCP Server (`POST /mcp/:handle`):**
   - `worker.js` speaks **Streamable HTTP MCP (JSON-RPC 2.0)** backed directly by **Supabase Postgres** (`skill_packs` + `profiles`).
   - Connecting a single URL in Claude Desktop, Cursor, Gemini CLI, or custom agents exposes all of a user's published `SKILL.md` and `AGENTS.md` packs as live MCP `prompts` and `resources`, synced across every device.
2. **Cryptographically Signed Skill Registry & Provenance Layer (Supabase-Backed):**
   - On publish to Supabase (`public.skill_packs`), the studio/worker computes a SHA-256 content digest, records static/LLM security scan metadata (`audit_score`, `permissions`, `token_footprint`, `verified_clients`), and attaches a Worker-signed **Provenance Manifest** (`X-Provenance-SHA256`, `X-Provenance-Sig`, `GET /u/:handle/:slug/manifest.json`) so agents and harnesses can verify integrity and authorship before loading a skill.
3. **A2A "Agent Card" Directory & Instant Endpoint Wrapper:**
   - Pro users expose their profile and skill packs as a compliant **A2A Agent Card** at `/u/:handle/.well-known/agent-card.json` (and `agent.json`), binding their `/mcp/:handle` Streamable HTTP interface and SHA-256-tagged skill descriptors so A2A-capable orchestrators can discover and delegate tasks to them.
4. **Cross-Harness Portable Memory Bridge (`GET/POST /u/:handle/memory.md`):**
   - Provides a private-by-default personal working-memory endpoint stored in Supabase (`skill_packs` with `file_type = 'memory_md'`) and authenticated via rotatable Bearer `memory_write_token`.
   - Enforces compaction and write-hygiene rules (`mode: "replace"` to supersede outdated preferences, `mode: "append"` for dated distilled notes, secret-redaction checks) across Claude, Gemini, Cursor, and background agents.
5. **Community Remix & "Fork-to-Earn" Marketplace Flywheel:**
   - Public packs in Supabase (`marketplace_packs` view) feature a **1-Click Remix** button (`increment_remix` RPC), live telemetry (`remix_count`, `install_count`, token efficiency score, verified client badges), and optional validated **Creator Stripe Payment Links** (`https://buy.stripe.com/...`)—creating an open registry for domain packs with zero marketplace escrow overhead.
