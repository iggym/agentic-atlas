# Agentic Atlas

A starter, dependency-free educational atlas for the conventions and protocols used by AI agents. It translates the ideas in **AI Agent Standards and Conventions** into a small, local-first website for consumers, knowledge workers, and engineers.

## Run locally

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. No build, account, API key, or network connection is required. Live site: <https://iggym.github.io/agentic-atlas/> (GitHub Pages, deployed from `main` at the repository root with no build step).

## What's included

- Three audience lenses and six introductory standards dossiers.
- An illustrative context budget sandbox, a protocol trace, and a local SKILL.md builder and linter.
- `llms.txt` and `llms-full.txt` as agent-readable companion documents.
- `AGENTS.md` with instructions for contributors and coding agents.

Everything runs in the browser; generated content is not uploaded. Token counts and protocol traces are educational approximations, not measurements or compliance checks. Client behavior and specifications change: follow the linked primary sources before making implementation decisions.

## Project layout

- `index.html` — application markup
- `styles.css` — responsive presentation
- `app.js` — content and client-side interactions
- `llms.txt`, `llms-full.txt` — companion reference material
- `tests/smoke.mjs` — dependency-free interaction checks

Run checks with `node --test tests/*.mjs` (Node.js 18 or newer).

## Roadmap and limits

The attachment also proposes client compatibility tracking, a richer precedence simulator, AI-assisted dry runs, a community registry, a cloud vault, a hosted MCP endpoint, and payment integration. These are **not implemented** in this starter. They require verified specifications, security design, and deployment configuration before use. In particular, do not put API keys or service-role credentials in browser code. See `docs/roadmap.md` for the suggested sequence.
