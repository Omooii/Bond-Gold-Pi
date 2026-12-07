// Bond Gold — Cloudflare Worker (Pi Testnet).
//
// Serves the static game from the ASSETS binding (public/) and verifies
// Pi Login server-side: the browser POSTs the Pi access token to
// /api/auth/verify, and this Worker checks it against the Pi Platform
// API /me endpoint. The token is never logged, stored, or echoed back.
// No Pi payment is created; points remain simulation/entertainment only.

const PI_ME_URL = "https://api.minepi.com/v2/me";
const MAX_BODY_BYTES = 16384;

const CSP =
  "default-src 'self'; " +
  "script-src 'self' https://sdk.minepi.com; " +
  "style-src 'self'; " +
  "img-src 'self' data:; " +
  "connect-src 'self' https://socialchain.app; " +
  "object-src 'none'; " +
  "frame-ancestors 'self' https://*.pinet.com https://*.minepi.com; " +
  "base-uri 'none'; form-action 'self'";

function securityHeaders(headers) {
  headers.set("Content-Security-Policy", CSP);
  headers.set("Referrer-Policy", "no-referrer");
  headers.set("X-Content-Type-Options", "nosniff");
  return headers;
}

function jsonResponse(request, status, payload) {
  const headers = securityHeaders(
    new Headers({ "Content-Type": "application/json; charset=utf-8" }),
  );
  headers.set("Cache-Control", "no-store");
  return new Response(request.method === "HEAD" ? null : JSON.stringify(payload), {
    status,
    headers,
  });
}

// Read a JSON object body with a hard 16 KB limit. Returns null for an
// oversized, empty, malformed, or non-object body.
async function readJson(request) {
  const declared = Number(request.headers.get("Content-Length") ?? "0");
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) return null;
  let text;
  try {
    text = await request.text();
  } catch {
    return null;
  }
  if (!text || new TextEncoder().encode(text).length > MAX_BODY_BYTES) return null;
  try {
    const payload = JSON.parse(text);
    return payload && typeof payload === "object" && !Array.isArray(payload)
      ? payload
      : null;
  } catch {
    return null;
  }
}

export async function verifyPiToken(accessToken) {
  if (typeof accessToken !== "string" || !accessToken || accessToken.length > 4096) {
    return [400, { authenticated: false, reason: "Access token tidak valid." }];
  }
  let data;
  try {
    const response = await fetch(PI_ME_URL, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(15000),
    });
    if (response.status === 401) {
      return [401, { authenticated: false, reason: "Token Pi tidak valid." }];
    }
    if (!response.ok) {
      return [502, { authenticated: false, reason: "Pi gagal memverifikasi token." }];
    }
    data = await response.json();
  } catch {
    return [502, { authenticated: false, reason: "Verifikasi Pi tidak dapat dihubungi." }];
  }

  if (typeof data?.uid !== "string" || !data.uid) {
    return [502, { authenticated: false, reason: "Respons Pi tidak memuat UID." }];
  }
  return [
    200,
    {
      authenticated: true,
      uid: data.uid,
      username: typeof data.username === "string" ? data.username : null,
    },
  ];
}

// Clean routes mirrored to their static files; everything else under
// public/ is served by the ASSETS binding as-is.
const STATIC_REWRITES = new Map([
  ["/", "/index.html"],
  ["/privacy", "/privacy.html"],
  ["/terms", "/terms.html"],
  ["/license", "/license.html"],
]);

async function serveStatic(request, env, pathname) {
  if (!env?.ASSETS?.fetch) return jsonResponse(request, 404, { error: "not_found" });
  const target = new URL(request.url);
  target.pathname = STATIC_REWRITES.get(pathname) ?? pathname;
  const assetHeaders = new Headers(request.headers);
  assetHeaders.delete("Cookie");
  assetHeaders.delete("Authorization");
  const assetResponse = await env.ASSETS.fetch(
    new Request(target, { method: request.method, headers: assetHeaders }),
  );
  const headers = securityHeaders(new Headers(assetResponse.headers));
  return new Response(assetResponse.body, {
    status: assetResponse.status,
    headers,
  });
}

export async function handleRequest(request, env) {
  const { pathname } = new URL(request.url);

  if (pathname === "/health") {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return jsonResponse(request, 405, { error: "method_not_allowed" });
    }
    return jsonResponse(request, 200, {
      ok: true,
      network: "testnet",
      payments_enabled: false,
    });
  }

  if (pathname === "/api/auth/verify") {
    if (request.method !== "POST") {
      return jsonResponse(request, 405, { error: "method_not_allowed" });
    }
    const payload = await readJson(request);
    if (payload === null) return jsonResponse(request, 400, { error: "invalid_json" });
    const [status, result] = await verifyPiToken(
      payload.accessToken ?? payload.access_token,
    );
    return jsonResponse(request, status, result);
  }

  if (pathname.startsWith("/api/")) {
    return jsonResponse(request, 404, { error: "not_found" });
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    return jsonResponse(request, 405, { error: "method_not_allowed" });
  }
  return serveStatic(request, env, pathname);
}

export default {
  fetch(request, env) {
    return handleRequest(request, env);
  },
};
