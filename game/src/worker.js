import { INITIAL_STATE, QUESTS, buildBlueprint, computeScore } from '../public/quests.js';

const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

/** Build a JSON response with strict security and zero-cache API headers. */
export function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...SECURITY_HEADERS,
    },
  });
}

/** Attach strict security headers to a static asset response cleanly. */
export function withSecurityHeaders(response) {
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) headers.set(k, v);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

async function handleBlueprint(request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== 'object') return jsonResponse({ error: 'invalid json payload' }, 400);
    return jsonResponse(buildBlueprint(body));
  } catch {
    return jsonResponse({ error: 'invalid json body' }, 400);
  }
}

function routeApi(pathname, request) {
  if (pathname === '/api/health') {
    return jsonResponse({ ok: true, character: INITIAL_STATE.character, pronunciation: INITIAL_STATE.pronunciation, version: '0.2.2' });
  }
  if (pathname === '/api/quests') {
    return jsonResponse({ quests: QUESTS, defaults: INITIAL_STATE, score: computeScore(INITIAL_STATE.activeQuests) });
  }
  if (pathname === '/api/blueprint' && request.method === 'POST') {
    return handleBlueprint(request);
  }
  return null;
}

/** Route /api endpoints and delegate static assets with strict CSP enforcement. */
export async function handleRequest(request, env = {}) {
  const { pathname } = new URL(request.url);
  const api = routeApi(pathname, request);
  if (api) return api;
  if (env.ASSETS && typeof env.ASSETS.fetch === 'function') {
    return withSecurityHeaders(await env.ASSETS.fetch(request));
  }
  return jsonResponse({ error: 'not found' }, 404);
}

/** Cloudflare Worker entrypoint serving Webseidon API routes and static assets. */
export default {
  fetch: handleRequest,
};
