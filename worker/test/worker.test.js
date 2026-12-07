// Local tests for the Bond Gold Worker — no wrangler login needed.
// Run from ~/workspace/hackathons/pi-next-bondgold:
//   node --test worker/test/worker.test.js
import { test } from "node:test";
import assert from "node:assert/strict";

import worker from "../src/index.js";

// Mock Workers Static Assets binding: serves a marker body per path.
const env = {
  ASSETS: {
    async fetch(request) {
      const { pathname } = new URL(request.url);
      const known = new Set([
        "/index.html",
        "/app.js",
        "/styles.css",
        "/privacy.html",
        "/terms.html",
        "/license.html",
      ]);
      if (!known.has(pathname)) return new Response("not found", { status: 404 });
      return new Response(`asset:${pathname}`, {
        status: 200,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    },
  },
};

function req(path, init) {
  return new Request(`https://bond-gold-pi.example.workers.dev${path}`, init);
}

function postJson(path, payload) {
  return req(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

test("GET /health reports testnet with payments disabled", async () => {
  const res = await worker.fetch(req("/health"), env);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), {
    ok: true,
    network: "testnet",
    payments_enabled: false,
  });
  assert.match(
    res.headers.get("Content-Security-Policy"),
    /frame-ancestors 'self' https:\/\/\*\.pinet\.com https:\/\/\*\.minepi\.com/,
  );
  assert.match(res.headers.get("Content-Security-Policy"), /script-src 'self' https:\/\/sdk\.minepi\.com/);
  assert.equal(res.headers.get("Cache-Control"), "no-store");
  assert.equal(res.headers.get("X-Content-Type-Options"), "nosniff");
  assert.equal(res.headers.get("Referrer-Policy"), "no-referrer");
});

test("static routes /, /privacy, /terms, /license serve public assets", async () => {
  for (const [path, asset] of [
    ["/", "/index.html"],
    ["/privacy", "/privacy.html"],
    ["/terms", "/terms.html"],
    ["/license", "/license.html"],
  ]) {
    const res = await worker.fetch(req(path), env);
    assert.equal(res.status, 200, path);
    assert.equal(await res.text(), `asset:${asset}`);
    assert.ok(res.headers.get("Content-Security-Policy"));
  }
});

test("valid Pi access token returns uid/username (mock /me 200)", async () => {
  const originalFetch = globalThis.fetch;
  let seenAuth = null;
  globalThis.fetch = async (url, init) => {
    assert.equal(url, "https://api.minepi.com/v2/me");
    seenAuth = init.headers.Authorization;
    return new Response(JSON.stringify({ uid: "uid-123", username: "Tatang1124" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };
  try {
    const res = await worker.fetch(
      postJson("/api/auth/verify", { accessToken: "good-token" }),
      env,
    );
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), {
      authenticated: true,
      uid: "uid-123",
      username: "Tatang1124",
    });
    assert.equal(seenAuth, "Bearer good-token");
    assert.equal(res.headers.get("Cache-Control"), "no-store");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("invalid Pi access token is rejected with 401 (mock /me 401)", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ error: "unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  try {
    const res = await worker.fetch(
      postJson("/api/auth/verify", { accessToken: "bogus-token" }),
      env,
    );
    assert.equal(res.status, 401);
    const body = await res.json();
    assert.equal(body.authenticated, false);
    assert.match(body.reason, /tidak valid/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Pi upstream failure returns 502", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    throw new Error("network down");
  };
  try {
    const res = await worker.fetch(
      postJson("/api/auth/verify", { accessToken: "some-token" }),
      env,
    );
    assert.equal(res.status, 502);
    assert.equal((await res.json()).authenticated, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("missing, non-string, and oversized bodies return 400", async () => {
  const missing = await worker.fetch(postJson("/api/auth/verify", {}), env);
  assert.equal(missing.status, 400);
  const nonString = await worker.fetch(
    postJson("/api/auth/verify", { accessToken: { x: 1 } }),
    env,
  );
  assert.equal(nonString.status, 400);
  const oversized = await worker.fetch(
    postJson("/api/auth/verify", { accessToken: "x".repeat(17000) }),
    env,
  );
  assert.equal(oversized.status, 400);
  const malformed = await worker.fetch(
    req("/api/auth/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{not json",
    }),
    env,
  );
  assert.equal(malformed.status, 400);
});

test("unknown API route 404, wrong methods 405", async () => {
  assert.equal((await worker.fetch(req("/api/nope"), env)).status, 404);
  assert.equal(
    (await worker.fetch(postJson("/api/nope", {}), env)).status,
    404,
  );
  assert.equal((await worker.fetch(req("/api/auth/verify"), env)).status, 405);
  assert.equal(
    (await worker.fetch(req("/health", { method: "PUT" }), env)).status,
    405,
  );
  assert.equal(
    (await worker.fetch(req("/", { method: "POST" }), env)).status,
    405,
  );
});
