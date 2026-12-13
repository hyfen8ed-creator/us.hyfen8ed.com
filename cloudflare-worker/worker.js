// Free Cloudflare Worker for US — Unified Source Web Push Notifications
// Zero dependencies — paste directly into Cloudflare Dashboard -> Workers & Pages -> Create Worker.
//
// Add 3 Environment Secrets in Cloudflare Worker Settings -> Variables and Secrets:
//   1. VAPID_PUBLIC_KEY   = BKX1nQp-S59yUhQQe_0jNXCtI98PWaTGGbKRPlPBroy_OWJESPOjYD9opxU4ZWwLtvXVE0V9iIesKcD_KraYw4Q
//   2. VAPID_PRIVATE_JWK  = (the private JWK JSON provided during setup)
//   3. VAPID_SUBJECT      = mailto:info@hyfen8ed.com

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function base64UrlEncode(input) {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : new Uint8Array(input);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function createVapidJwt(audience, subject, privateJwkStr) {
  const jwk = JSON.parse(privateJwkStr);
  const key = await crypto.subtle.importKey(
    "jwk",
    jwk,
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"]
  );
  const header = base64UrlEncode(JSON.stringify({ typ: "JWT", alg: "ES256" }));
  const exp = Math.floor(Date.now() / 1000) + 12 * 3600;
  const payload = base64UrlEncode(JSON.stringify({ aud: audience, exp, sub: subject }));
  const unsigned = `${header}.${payload}`;
  const sig = await crypto.subtle.sign(
    { name: "ECDSA", hash: "SHA-256" },
    key,
    new TextEncoder().encode(unsigned)
  );
  return `${unsigned}.${base64UrlEncode(sig)}`;
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method !== "POST") {
      return new Response("US Push Worker OK", { status: 200, headers: CORS_HEADERS });
    }

    try {
      const { subscription } = await request.json();
      if (!subscription || !subscription.endpoint) {
        return new Response(JSON.stringify({ error: "Missing subscription endpoint" }), {
          status: 400,
          headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
        });
      }

      const url = new URL(subscription.endpoint);
      const audience = `${url.protocol}//${url.host}`;
      const subject = env.VAPID_SUBJECT || "mailto:info@hyfen8ed.com";
      const jwt = await createVapidJwt(audience, subject, env.VAPID_PRIVATE_JWK);

      const pushRes = await fetch(subscription.endpoint, {
        method: "POST",
        headers: {
          Authorization: `vapid t=${jwt}, k=${env.VAPID_PUBLIC_KEY}`,
          TTL: "86400",
          Urgency: "high",
          "Content-Length": "0",
        },
      });

      return new Response(
        JSON.stringify({ ok: pushRes.ok, status: pushRes.status }),
        {
          status: pushRes.ok ? 200 : pushRes.status,
          headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
        }
      );
    } catch (err) {
      return new Response(JSON.stringify({ error: String(err) }), {
        status: 500,
        headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
      });
    }
  },
};
