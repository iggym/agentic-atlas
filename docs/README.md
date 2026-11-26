# Agentic Standards Studio — Documentation Index

This `docs/` directory captures the complete product goals, UX adoption principles, technical specifications, interface contracts, and phased execution plans for **Agentic Standards Studio** (`jobsiggy/agentic-atlas`).

## Documents in `docs/`

| Document | Purpose |
|---|---|
| [goals.md](./goals.md) | Master vision, 3-tier product loop, Content & UX Adoption Principles, and Two-Stage Evolution (**Stage 1: Next Level** daily utility -> **Stage 2: The Stratosphere** programmable edge infrastructure & marketplace on Cloudflare + Supabase). |
| [specs.md](./specs.md) | Technical specifications & interface contracts: single-file zero-dependency `index.html` invariants, editorial visual tokens, 7-standard corpus, Vendor-Neutral Client Compatibility Matrix, `AtlasCore` / `AtlasStore` & DOM/hash contracts, Security X-Ray & SHA-256 provenance manifest, Cloudflare Edge Worker (`worker.js`) routes, and hardened Supabase Postgres/RLS schema (`supabase/schema.sql`). |
| [building.md](./building.md) | Implementation & build guide: zero-build frontend structure, local testing, Worker setup, and Supabase database provisioning. |
| [plans.md](./plans.md) | Master execution plan: 30-feature inventory (`F1`–`F30`), 3-Agent Parallel Swarm breakdown (`Agent A`, `Agent B`, `Agent C`), milestones `M1`–`M4` + parallel E2E testing track, Browser Agent verification protocol (`1440x900`, `1024x768`, `390x844`), and zero-cost production deployment runbook. |
| [roadmap.md](./roadmap.md) | High-level milestone sequence from Foundation -> Next Level -> The Stratosphere. |

## Root Canonical Files

| File | Role |
|---|---|
| [`/AGENTS.md`](../AGENTS.md) | Workspace guardrails, stack invariants, editorial visual tokens, and verification rules. |
| [`/ANTIGRAVITY-PLAN.md`](../ANTIGRAVITY-PLAN.md) | Concise master goal and canonical file map. |
| [`/supabase/schema.sql`](../supabase/schema.sql) | Hardened Supabase Postgres tables, public-safe views, triggers, RPCs, and Row-Level Security policies (used in place of Cloudflare D1/R2). |
| [`/worker.js`](../worker.js) | Single-file Cloudflare Edge Worker serving raw Markdown, `install.sh`, A2A Agent Cards, portable `MEMORY.md` sync, Streamable HTTP MCP, and Stripe webhooks. |
| [`/llms.txt`](../llms.txt) | Domain-root machine-readable index for external AI agents. |
| [`/llms-full.txt`](../llms-full.txt) | Full plain-text reference corpus and starter templates (`AGENTS.md`, `SKILL.md`, `MEMORY.md`). |
