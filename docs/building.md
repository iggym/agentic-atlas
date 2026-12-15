# Implementation & Build Guide (`building.md`)

This guide outlines the exact, step-by-step procedures for building, assembling, and verifying **Agentic Standards Studio** (`iggym/agentic-atlas`).

---

## 1. Zero-Build Frontend Architecture (`index.html`)

Per `AGENTS.md`, the frontend is a **zero-dependency, single-file application**. There are **no build steps, bundlers, TypeScript transpilations, npm installs, or CSS preprocessors**.

### 1.1 Structural Assembly
`index.html` is structured in distinct, orderly layers inside a single file:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Agentic Standards Studio</title>

  <!-- Google Fonts: Bebas Neue, Fraunces, IBM Plex Mono -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">

  <!-- External Approved CDNs -->
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

  <style>
    /* Editorial Visual Tokens:
       --bg-void: #000000;
       --surface-raised: #0a0a0a;
       --surface-elevated: #121212;
       --border-hairline: 1px solid rgba(255,255,255,0.13);
       --accent-orange: #FF4F00;
       --font-display: 'Bebas Neue', sans-serif;
       --font-serif: 'Fraunces', serif;
       --font-mono: 'IBM Plex Mono', monospace;
    */
  </style>
</head>
<body>
  <!-- Header: Sticky Top Bar with 3-Lens Switcher & Token Counter -->
  <!-- Main: 7-Standard Strip & GSAP 3-Lens Dossier -->
  <!-- Adoption Modules: Persona Starter Kits & Vendor Translation Matrix -->
  <!-- Core Simulators: Precedence Sandbox & 5-Step Packet Scrubber -->
  <!-- Stage 1 Workbench: GitHub Analyzer, Security X-Ray, BYOK Dry-Run, #pack= Share -->
  <!-- Stage 2 Cloud: Pro Control Plane & Community Remix Marketplace -->

  <!-- Script Modules -->
  <script id="atlas-core">
    // window.AtlasCore: Pure functional engine (safe for browser & Node vm)
  </script>
  <script id="atlas-ui">
    // window.AtlasStore & UI event handlers, GSAP timelines, and DOM updates
  </script>
  <script id="atlas-workbench">
    // Stage 1 & 2 Workbench, GitHub Tree parser, Security X-Ray, Supabase integration
  </script>
</body>
</html>
```

---

## 2. Local Development & Preview

Because the project has zero dependencies:

### 2.1 Starting Local Server
```bash
# Serve current directory on port 8000
python3 -m http.server 8000
```
Open your browser to `http://localhost:8000`.

### 2.2 Local Verification Tests
Run the Node.js test runner directly without building:
```bash
node --test tests/*.mjs
```

---

## 3. Cloudflare Edge Worker Setup (`worker.js`)

`worker.js` is a single-file ES Module executing on Cloudflare Workers edge runtime.

### 3.1 Syntax & Import Check
Verify that the worker code has no syntax errors using Node:
```bash
cp worker.js /tmp/worker.mjs && node --check /tmp/worker.mjs && rm /tmp/worker.mjs
```

### 3.2 Required Edge Secrets
Configure these in the Cloudflare Workers dashboard or `wrangler secret put`:
- `SUPABASE_URL` — Your Supabase project URL (e.g. `https://xyz.supabase.co`)
- `SUPABASE_SERVICE_KEY` — Supabase `service_role` secret (bypasses RLS for secure edge operations)
- `STRIPE_WEBHOOK_SECRET` — Stripe signing secret `whsec_...`
- `PROVENANCE_SIGNING_SECRET` *(Optional)* — Secret key for signing Stage 2 provenance manifests.

---

## 4. Supabase Database Provisioning (`supabase/schema.sql`)

### 4.1 Applying the Schema
1. Open your Supabase Dashboard -> **SQL Editor**.
2. Paste the contents of `supabase/schema.sql`.
3. Execute the script. It is idempotent (`CREATE TABLE IF NOT EXISTS`, `DROP POLICY IF EXISTS`, etc.).

### 4.2 Configuring Auth
1. Under **Authentication -> Providers -> Email**, ensure Email Magic Link is enabled.
2. Under **Authentication -> URL Configuration**, add `https://iggym.github.io/agentic-atlas/` and `http://localhost:8000` to the **Redirect URLs**.

---

## 5. Verification Checklist

Before shipping code updates:
1. **Node tests pass:** `node --test tests/*.mjs` exits with code 0.
2. **Worker syntax valid:** `node --check` passes on `worker.js`.
3. **No horizontal overflow:** Viewport width `390px` exhibits zero horizontal scrolling (`scrollWidth <= innerWidth`).
4. **No console errors:** DevTools console shows zero unhandled errors.
5. **Clean Git tree:** All temporary artifacts kept out of git.
