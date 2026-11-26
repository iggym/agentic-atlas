/**
 * Agentic Standards Studio — Canonical Cloudflare Edge Worker
 * Required Secrets:
 *   SUPABASE_URL
 *   SUPABASE_SERVICE_KEY
 *   STRIPE_WEBHOOK_SECRET
 */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, Accept, MCP-Protocol-Version, Mcp-Method, Mcp-Name',
};

const SAFE_SLUG_RE = /^[a-z0-9][a-z0-9._-]{0,63}$/;
const STRIPE_TOLERANCE_SECONDS = 300;
const STARTER_MEMORY_MD = `# Working memory
## Distilled context
- Supersede outdated preferences rather than appending duplicate entries.
- Keep active memory concise and free of credentials or sensitive personal data.
`;

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const path = url.pathname;

    try {
      // 1. Stripe Checkout Webhook
      if (path === '/webhooks/stripe' && request.method === 'POST') {
        return await handleStripeWebhook(request, env);
      }

      // 2. Dynamic POSIX Installer: GET /u/:handle/install.sh
      const installMatch = path.match(/^\/u\/([a-z0-9-]+)\/install\.sh$/);
      if (installMatch && request.method === 'GET') {
        return await handleInstallScript(installMatch[1], url.origin, env);
      }

      // 3. A2A Agent Card: GET /u/:handle/.well-known/agent-card.json
      const cardMatch = path.match(/^\/u\/([a-z0-9-]+)\/\.well-known\/agent(?:-card)?\.json$/);
      if (cardMatch && request.method === 'GET') {
        return await handleAgentCard(cardMatch[1], url.origin, env);
      }

      // 4. Cross-Harness Portable MEMORY.md Sync: GET/POST /u/:handle/memory.md
      const memMatch = path.match(/^\/u\/([a-z0-9-]+)\/memory(?:\.md)?$/);
      if (memMatch && request.method === 'POST') {
        return await handleMemoryWrite(request, memMatch[1], env);
      }
      if (memMatch && request.method === 'GET') {
        return await handleMemoryRead(request, memMatch[1], env);
      }

      // 5. Hosted Raw Markdown Endpoint: GET /u/:handle/:slug
      const rawMatch = path.match(/^\/u\/([a-z0-9-]+)\/([a-z0-9._-]+)$/);
      if (rawMatch && request.method === 'GET') {
        return await handleRawMarkdown(rawMatch[1], rawMatch[2], env);
      }

      // 6. Stateless Streamable HTTP MCP Endpoint: POST /mcp/:handle
      const mcpMatch = path.match(/^\/mcp\/([a-z0-9-]+)$/);
      if (mcpMatch) {
        if (request.method !== 'POST') {
          return new Response('Method Not Allowed', { status: 405, headers: CORS_HEADERS });
        }
        return await handleMcpRequest(request, mcpMatch[1], env);
      }

      return jsonResponse({ error: 'Not Found', index: `${url.origin}/llms.txt` }, 404);
    } catch (err) {
      console.error('Worker error:', err);
      return jsonResponse({ error: 'Internal Edge Error' }, 500);
    }
  },
};

async function sbFetch(env, queryPath, init = {}) {
  return fetch(`${env.SUPABASE_URL}/rest/v1/${queryPath}`, {
    ...init,
    headers: {
      apikey: env.SUPABASE_SERVICE_KEY,
      Authorization: `Bearer ${env.SUPABASE_SERVICE_KEY}`,
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });
}

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function timingSafeEqual(a, b) {
  const enc = new TextEncoder();
  const ab = enc.encode(String(a));
  const bb = enc.encode(String(b));
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i++) {
    diff |= ab[i] ^ bb[i];
  }
  return diff === 0;
}

function extractBearerToken(request) {
  const authHeader = request.headers.get('Authorization') || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : '';
}

async function getProfile(env, handle) {
  const profRes = await sbFetch(
    env,
    `profiles?handle=eq.${encodeURIComponent(handle)}&select=id,handle,is_pro,memory_write_token`
  );
  if (!profRes.ok) throw new Error(`Supabase profile lookup failed: ${profRes.status}`);
  const profiles = await profRes.json();
  return profiles.length ? profiles[0] : null;
}

async function getUserPacks(env, handle, { includePrivate = false } = {}) {
  const profile = await getProfile(env, handle);
  if (!profile) return null;

  const filter = includePrivate ? '' : '&is_public=eq.true';
  const packsRes = await sbFetch(
    env,
    `skill_packs?user_id=eq.${profile.id}${filter}&order=updated_at.desc`
  );
  if (!packsRes.ok) throw new Error(`Supabase packs lookup failed: ${packsRes.status}`);
  const packs = await packsRes.json();
  return { profile, packs };
}

async function handleRawMarkdown(handle, slug, env) {
  const cleanSlug = slug.replace(/\.md$/i, '');
  const data = await getUserPacks(env, handle);
  if (!data) return new Response('# 404 Handle Not Found\n', { status: 404, headers: CORS_HEADERS });

  const pack = data.packs.find((p) => p.slug === cleanSlug || p.slug === slug);
  if (!pack) return new Response('# 404 Pack Not Found\n', { status: 404, headers: CORS_HEADERS });

  return new Response(pack.content, {
    status: 200,
    headers: {
      ...CORS_HEADERS,
      'Content-Type': 'text/markdown; charset=utf-8',
      'X-Provenance-SHA256': pack.sha256_hash,
      'X-Audit-Score': String(pack.audit_score),
    },
  });
}

async function handleMemoryRead(request, handle, env) {
  const token = extractBearerToken(request);
  const profile = await getProfile(env, handle);
  if (!profile) return new Response('# 404 Handle Not Found\n', { status: 404, headers: CORS_HEADERS });

  const isAuthorized = token && timingSafeEqual(profile.memory_write_token, token);
  const filter = isAuthorized ? '' : '&is_public=eq.true';
  const res = await sbFetch(
    env,
    `skill_packs?user_id=eq.${profile.id}&file_type=eq.memory_md${filter}&order=updated_at.desc&limit=1`
  );
  if (!res.ok) throw new Error(`Supabase memory read failed: ${res.status}`);
  const packs = await res.json();
  if (!packs.length) {
    return new Response('# 404 Memory Not Found\n', { status: 404, headers: CORS_HEADERS });
  }

  const pack = packs[0];
  return new Response(pack.content, {
    status: 200,
    headers: {
      ...CORS_HEADERS,
      'Content-Type': 'text/markdown; charset=utf-8',
      'X-Provenance-SHA256': pack.sha256_hash,
      'X-Audit-Score': String(pack.audit_score),
      'Cache-Control': pack.is_public ? 'public, max-age=60' : 'private, no-store',
    },
  });
}

async function handleMemoryWrite(request, handle, env) {
  const token = extractBearerToken(request);
  if (!token) return jsonResponse({ error: 'Missing Bearer memory_write_token' }, 401);

  const data = await getUserPacks(env, handle, { includePrivate: true });
  if (!data || !timingSafeEqual(data.profile.memory_write_token, token)) {
    return jsonResponse({ error: 'Unauthorized handle or token' }, 403);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  const mode = body.mode === 'replace' ? 'replace' : 'append';
  const entry = String(body.content || '').trim();
  if (!entry) return jsonResponse({ error: 'Empty content' }, 400);

  const existing = data.packs.find((p) => p.file_type === 'memory_md');
  const baseContent = existing ? existing.content : STARTER_MEMORY_MD;
  const nextContent =
    mode === 'replace'
      ? `${entry}\n`
      : `${baseContent.trim()}\n- [${new Date().toISOString().slice(0, 10)}] ${entry}\n`;
  const hash = await sha256Hex(nextContent);

  // Default MEMORY.md to private unless the user explicitly marked it public or passed is_public
  const isPublic =
    typeof body.is_public === 'boolean'
      ? body.is_public
      : existing
        ? existing.is_public
        : false;

  const upsertRes = await sbFetch(env, 'skill_packs?on_conflict=user_id,slug', {
    method: 'POST',
    headers: { Prefer: 'resolution=merge-duplicates' },
    body: JSON.stringify({
      user_id: data.profile.id,
      slug: existing ? existing.slug : 'memory',
      file_type: 'memory_md',
      title: 'Portable Agent Memory',
      description: 'Cross-harness distilled agent memory',
      content: nextContent,
      sha256_hash: hash,
      is_public: isPublic,
      updated_at: new Date().toISOString(),
    }),
  });

  if (!upsertRes.ok) {
    return jsonResponse({ error: 'Failed to persist memory' }, 502);
  }

  return jsonResponse({ ok: true, sha256: hash, bytes: nextContent.length, is_public: isPublic }, 200);
}

async function handleInstallScript(handle, origin, env) {
  const data = await getUserPacks(env, handle);
  if (!data) return new Response('echo "Handle not found" >&2; exit 1\n', { status: 404 });

  const lines = [
    '#!/usr/bin/env sh',
    'set -eu',
    `printf 'Installing Agentic Standards bundle for @%s...\\n' '${handle}'`,
    'mkdir -p .agents/skills',
  ];

  for (const pack of data.packs) {
    if (!SAFE_SLUG_RE.test(pack.slug)) continue;

    if (pack.file_type === 'agents_md') {
      lines.push(`curl -fsSL '${origin}/u/${handle}/${pack.slug}' -o AGENTS.md`);
      lines.push('[ ! -e CLAUDE.md ] && ln -sf AGENTS.md CLAUDE.md || true');
    } else if (pack.file_type === 'skill_md') {
      lines.push(`mkdir -p '.agents/skills/${pack.slug}'`);
      lines.push(`curl -fsSL '${origin}/u/${handle}/${pack.slug}' -o '.agents/skills/${pack.slug}/SKILL.md'`);
    } else if (pack.file_type === 'llms_txt') {
      lines.push(`curl -fsSL '${origin}/u/${handle}/${pack.slug}' -o llms.txt`);
    } else if (pack.file_type === 'memory_md') {
      lines.push(`curl -fsSL '${origin}/u/${handle}/${pack.slug}' -o MEMORY.md`);
    }
  }

  lines.push('echo "Done. Standards active in current directory."');
  return new Response(lines.join('\n') + '\n', {
    status: 200,
    headers: { ...CORS_HEADERS, 'Content-Type': 'text/x-shellscript; charset=utf-8' },
  });
}

async function handleAgentCard(handle, origin, env) {
  const data = await getUserPacks(env, handle);
  if (!data) return jsonResponse({ error: 'Handle not found' }, 404);

  return jsonResponse({
    name: `${handle} Agentic Standards Node`,
    description: `Published AGENTS.md, SKILL.md, and MEMORY.md workflows hosted by @${handle}`,
    version: '1.0.0',
    supportedInterfaces: [
      { url: `${origin}/mcp/${handle}`, protocolBinding: 'MCP-STREAMABLE-HTTP' },
    ],
    defaultInputModes: ['text/plain', 'text/markdown'],
    defaultOutputModes: ['text/markdown'],
    capabilities: { streaming: false, pushNotifications: false },
    skills: data.packs.map((p) => ({
      id: p.slug,
      name: p.title,
      description: p.description || `Standard module (${p.file_type})`,
      tags: [p.file_type, `sha256:${p.sha256_hash.slice(0, 12)}`],
    })),
  });
}

async function handleMcpRequest(request, handle, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400);
  }

  if (!body || body.jsonrpc !== '2.0') {
    return jsonResponse({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Invalid JSON-RPC' } }, 400);
  }
  if (body.id === undefined || body.id === null) {
    return new Response(null, { status: 202, headers: CORS_HEADERS });
  }

  const data = await getUserPacks(env, handle);
  if (!data) {
    return jsonResponse({ jsonrpc: '2.0', id: body.id, error: { code: -32001, message: 'Unknown handle' } }, 404);
  }

  const { method, params = {} } = body;

  if (method === 'initialize') {
    const protocolVersion =
      typeof params.protocolVersion === 'string' && params.protocolVersion
        ? params.protocolVersion
        : '2025-06-18';
    return jsonResponse({
      jsonrpc: '2.0',
      id: body.id,
      result: {
        protocolVersion,
        serverInfo: { name: `agentic-studio-${handle}`, version: '1.0.0' },
        capabilities: { prompts: {}, resources: {} },
      },
    });
  }

  if (method === 'prompts/list') {
    return jsonResponse({
      jsonrpc: '2.0',
      id: body.id,
      result: {
        prompts: data.packs.map((p) => ({
          name: p.slug,
          description: p.description || p.title,
          arguments: [{ name: 'task_input', description: 'Optional task context', required: false }],
        })),
      },
    });
  }

  if (method === 'prompts/get') {
    const pack = data.packs.find((p) => p.slug === params.name);
    if (!pack) {
      return jsonResponse({ jsonrpc: '2.0', id: body.id, error: { code: -32602, message: 'Prompt not found' } }, 404);
    }
    const extra = params.arguments?.task_input ? `\n\nUser Task:\n${params.arguments.task_input}` : '';
    return jsonResponse({
      jsonrpc: '2.0',
      id: body.id,
      result: {
        description: pack.title,
        messages: [{ role: 'user', content: { type: 'text', text: pack.content + extra } }],
      },
    });
  }

  if (method === 'resources/list') {
    return jsonResponse({
      jsonrpc: '2.0',
      id: body.id,
      result: {
        resources: data.packs.map((p) => ({
          uri: `standards://${handle}/${p.slug}`,
          name: p.title,
          mimeType: 'text/markdown',
          description: p.description,
        })),
      },
    });
  }

  if (method === 'resources/read') {
    const slug = String(params.uri || '').split('/').pop();
    const pack = data.packs.find((p) => p.slug === slug);
    if (!pack) {
      return jsonResponse({ jsonrpc: '2.0', id: body.id, error: { code: -32602, message: 'Resource not found' } }, 404);
    }
    return jsonResponse({
      jsonrpc: '2.0',
      id: body.id,
      result: { contents: [{ uri: params.uri, mimeType: 'text/markdown', text: pack.content }] },
    });
  }

  return jsonResponse({ jsonrpc: '2.0', id: body.id, error: { code: -32601, message: `Method not supported: ${method}` } }, 400);
}

async function handleStripeWebhook(request, env) {
  const sigHeader = request.headers.get('stripe-signature') || '';
  const rawBody = await request.text();

  let timestamp = '';
  const v1Sigs = [];
  for (const part of sigHeader.split(',')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key === 't') timestamp = val;
    if (key === 'v1') v1Sigs.push(val);
  }
  if (!timestamp || !v1Sigs.length) return new Response('Missing signature', { status: 400 });

  const tsNum = Number(timestamp);
  const nowSec = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(tsNum) || Math.abs(nowSec - tsNum) > STRIPE_TOLERANCE_SECONDS) {
    return new Response('Stale signature timestamp', { status: 401 });
  }

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(env.STRIPE_WEBHOOK_SECRET),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const mac = await crypto.subtle.sign('HMAC', key, encoder.encode(`${timestamp}.${rawBody}`));
  const expected = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');

  if (!v1Sigs.some((sig) => timingSafeEqual(expected, sig))) {
    return new Response('Invalid signature', { status: 401 });
  }

  const event = JSON.parse(rawBody);
  if (event.type === 'checkout.session.completed') {
    const session = event.data?.object || {};
    const userId = session.client_reference_id;
    const email = session.customer_details?.email;
    const customerId = session.customer || '';

    const query = userId
      ? `profiles?id=eq.${encodeURIComponent(userId)}`
      : email
        ? `profiles?email=eq.${encodeURIComponent(email)}`
        : null;

    if (query) {
      const patchRes = await sbFetch(env, query, {
        method: 'PATCH',
        body: JSON.stringify({ is_pro: true, stripe_customer_id: customerId }),
      });
      if (!patchRes.ok) {
        return jsonResponse({ error: 'Failed to update subscription status' }, 502);
      }
    }
  }

  return jsonResponse({ received: true }, 200);
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json; charset=utf-8' },
  });
}
