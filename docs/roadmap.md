# Roadmap

Agentic Standards Studio evolves across three cohesive stages while preserving a zero-dependency single-file frontend (`index.html`), a single-file Cloudflare Edge Worker (`worker.js`), and **Supabase** Postgres/Auth/RLS as the sole database layer:

1. **Foundation — Interactive Atlas & Adoption Core:**
   - 3-Lens Atlas (`Consumer`, `Knowledge Worker`, `Engineer`) across all 7 standards (`AGENTS.md`, `SKILL.md`, `MCP`, `A2A`, `AG-UI`, `llms.txt`, `MEMORY.md`).
   - Split-screen **Before vs. After** prompt comparisons, **Copy-Pasteable Persona Starter Kits**, **Vendor-Neutral Client Translation Matrix**, Live Context & Precedence Sandbox (`CTX-001`, `SKL-002`, `SEC-003`), 5-step Protocol Packet Trace Scrubber, Multi-Standard Wizard, `#pack=` stateless sharing, and synchronized `/llms.txt` + `/llms-full.txt`.
2. **Stage 1 — "Next Level" Daily Utility:**
   - **One-Click "Repo-to-Standards" Analyzer** generating tailored `AGENTS.md` + starter skills from any public GitHub URL.
   - **Prompt Injection & Permission Firewall (Security X-Ray)** issuing SHA-256 fingerprints and shareable **"Audited Safe"** badges.
   - **Live Client-Side "Skill Playground"** running side-by-side Raw vs. Governed dry-runs via ephemeral BYOK Gemini/Groq (or deterministic simulation).
   - **1-Command CLI Installer** (`curl -fsSL .../u/:handle/install.sh | sh`) materializing standards and `CLAUDE.md` symlinks locally.
3. **Stage 2 — "The Stratosphere" Programmable Infrastructure & Marketplace:**
   - **Live Remote Streamable HTTP MCP Server** per user profile (`POST /mcp/:handle`) backed by Supabase.
   - **Cryptographically Signed Skill Registry & Provenance Layer** (`X-Provenance-SHA256`, signed `manifest.json`, verified client & token telemetry).
   - **A2A Agent Card Directory** (`/u/:handle/.well-known/agent-card.json`) wrapping published packs for cross-agent discovery.
   - **Cross-Harness Portable `MEMORY.md` Bridge** (`GET/POST /u/:handle/memory.md`) with rotatable Bearer tokens and compaction hygiene.
   - **Community Remix & "Fork-to-Earn" Marketplace** with 1-Click Remix (`increment_remix` RPC) and direct Creator Stripe Payment Links.

See [goals.md](./goals.md), [specs.md](./specs.md), and [plans.md](./plans.md) for full details.
