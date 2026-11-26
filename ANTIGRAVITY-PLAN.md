# ANTIGRAVITY-PLAN.md — Master Goal & Execution Blueprint

## Master Goal
Build and maintain **Agentic Standards Studio** (`index.html`, `worker.js`, `supabase/schema.sql`, `llms.txt`, `llms-full.txt`) as a zero-dependency, freemium interactive web application and edge control plane for AI agent conventions:
1. **3-Lens Interactive Atlas & Sandbox (Free):** Dynamically morph every standard across *Consumer*, *Knowledge Worker*, and *Engineer* lenses, simulate hierarchical directory precedence and token budgets, and scrub end-to-end `AG-UI` -> `SKILL.md` -> `MCP` -> `A2A` packet traces.
2. **Next-Level Browser Workbench (Free):** Generate tailored `AGENTS.md` files from any public GitHub URL, audit third-party skills for prompt injections/secrets with SHA-256 provenance fingerprinting, dry-run skills side-by-side via BYOK Gemini/Groq, and share packs via `.md` downloads or stateless `#pack=` URLs.
3. **Stratosphere Edge Control Plane & Marketplace (Pro via Cloudflare + Supabase):** Turn every user profile into live infrastructure—serving raw Markdown (`/u/:handle/:slug`), one-line `install.sh` scripts, A2A Agent Cards (`/.well-known/agent-card.json`), a remote Streamable HTTP MCP server (`/mcp/:handle`), portable cross-agent `MEMORY.md` read/write sync, and a remixable community registry with creator Stripe links.

## Canonical File Map
- `AGENTS.md`: Workspace guardrails and Browser Agent verification contract.
- `supabase/schema.sql`: `profiles` (with `memory_write_token` for agent memory writes) and `skill_packs` (with `sha256_hash`, `permissions`, `audit_score`, `remix_count`, `creator_stripe_link`) + RLS policies.
- `worker.js`: Edge router handling `GET/POST /u/:handle/memory.md`, `GET /u/:handle/:slug`, `GET /u/:handle/install.sh`, `GET /u/:handle/.well-known/agent-card.json`, `POST /mcp/:handle`, and `POST /webhooks/stripe`.
- `index.html`: Complete self-contained SPA.
- `llms.txt` & `llms-full.txt`: Root agent-discovery index and reference corpus.
