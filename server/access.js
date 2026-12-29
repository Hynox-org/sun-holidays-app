// Server-side admin authentication & HMAC session cookies.
// Secrets live strictly in environment variables (ADMIN_PASSWORD, SESSION_SECRET).
import { SITE_CONFIG } from "../src/site-config.js";

const SESSION_SECONDS = 8 * 60 * 60;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 8;

const enc = new TextEncoder();
const hex = (bytes) =>
  Array.from(new Uint8Array(bytes), (v) => v.toString(16).padStart(2, "0")).join("");
const fromHex = (s) => new Uint8Array(s.match(/../g).map((v) => parseInt(v, 16)));

export const secureHeaders = {
  "cache-control": "private, no-store",
  "x-robots-tag": "noindex, nofollow",
  "x-content-type-options": "nosniff",
  "referrer-policy": "same-origin",
  "content-security-policy":
    "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
};

export function isLocalHttpRequest(request) {
  try {
    const u = new URL(request.url);
    return (
      u.protocol === "http:" &&
      (u.hostname === "localhost" || u.hostname === "127.0.0.1")
    );
  } catch {
    return false;
  }
}

function getCookieName(request) {
  return isLocalHttpRequest(request) ? "sun_access" : "__Host-sun_access";
}

function getSessionSecret(env) {
  return typeof env.SESSION_SECRET === "string" ? env.SESSION_SECRET : "";
}

export function accessConfig(env) {
  return (
    typeof env?.ADMIN_PASSWORD === "string" &&
    env.ADMIN_PASSWORD.length >= 8 &&
    getSessionSecret(env).length >= 32
  );
}

async function samePassword(a, b) {
  if (typeof a !== "string" || a.length > 256) return false;
  const [x, y] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(a)),
    crypto.subtle.digest("SHA-256", enc.encode(b)),
  ]);
  const aa = new Uint8Array(x);
  const bb = new Uint8Array(y);
  let diff = 0;
  for (let i = 0; i < aa.length; i++) diff |= aa[i] ^ bb[i];
  return diff === 0;
}

async function hmacKey(env) {
  return crypto.subtle.importKey(
    "raw",
    enc.encode(getSessionSecret(env)),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

export async function createSession(role, env) {
  const expiry = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const payload = `${role}.${expiry}.${hex(crypto.getRandomValues(new Uint8Array(16)))}`;
  const sig = hex(
    await crypto.subtle.sign("HMAC", await hmacKey(env), enc.encode(payload)),
  );
  return `${payload}.${sig}`;
}

export async function sessionRole(request, env) {
  if (!accessConfig(env)) return "";
  const cookieName = getCookieName(request);
  const raw = request.headers.get("cookie") || "";
  const val =
    raw
      .split(";")
      .map((x) => x.trim())
      .find((x) => x.startsWith(`${cookieName}=`))
      ?.slice(cookieName.length + 1) || "";
  if (!/^admin\.\d{10,12}\.[0-9a-f]{32}\.[0-9a-f]{64}$/.test(val)) return "";
  const parts = val.split(".");
  const payload = parts.slice(0, 3).join(".");
  const now = Math.floor(Date.now() / 1000);
  const expiry = Number(parts[1]);
  if (expiry <= now || expiry > now + SESSION_SECONDS) return "";
  try {
    return (await crypto.subtle.verify(
      "HMAC",
      await hmacKey(env),
      fromHex(parts[3]),
      enc.encode(payload),
    ))
      ? parts[0]
      : "";
  } catch {
    return "";
  }
}

export function sameSiteRequest(request) {
  const own = new URL(request.url).origin;
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  const fetchSite = request.headers.get("sec-fetch-site");
  if (origin && origin !== "null") return origin === own;
  if (fetchSite === "cross-site") return false;
  try {
    if (referer && new URL(referer).origin === own) return true;
  } catch {
    // ignore malformed referer
  }
  return fetchSite === "same-origin";
}

function escapeHtml(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}

export function loginPage(error = false, status = 200) {
  const siteName = escapeHtml(SITE_CONFIG.name.toUpperCase());
  const creditName = escapeHtml(SITE_CONFIG.credit.name);
  const creditUrl = escapeHtml(SITE_CONFIG.credit.url);
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${escapeHtml(SITE_CONFIG.name)} | Tour administration</title><style>*{box-sizing:border-box}body{margin:0;background:#fff5ed;color:#173542;font:16px Arial,sans-serif;display:grid;min-height:100vh;place-items:center;padding:24px}main{width:min(100%,440px);padding:36px;background:white;border:1px solid #f1d0bb;border-radius:22px;box-shadow:0 16px 60px #a9592214}small{color:#9b4c25;font-weight:bold;letter-spacing:1.5px}h1{font:normal 38px Georgia,serif;line-height:1.1;margin:18px 0}p{color:#52636a;line-height:1.6}label{display:block;font-weight:600;margin:24px 0 8px}input,button{font:inherit;width:100%;padding:13px;border:1px solid #a0afb4;border-radius:12px}button{background:#ff9251;border:0;color:#173542;margin-top:15px;font-weight:700;cursor:pointer}.error{color:#a63121}.credit{font-size:12px;margin-top:28px;padding-top:14px;border-top:1px solid #e3e7e6}.credit a{color:inherit;font-weight:700}</style></head><body><main><small>${siteName} &nbsp; / &nbsp; ${creditName}</small><h1>Tour administration</h1><p>Enter your administrator password to continue.</p>${error ? '<p class="error" role="alert">That password was not accepted. Please try again.</p>' : ""}<form method="post" action="/admin-access"><label for="password">Password</label><input id="password" name="password" type="password" autocomplete="current-password" required maxlength="256"><button type="submit">Open dashboard</button></form><p class="credit">Powered by <a href="${creditUrl}" target="_blank" rel="noopener noreferrer">${creditName}</a></p></main></body></html>`;
  return new Response(html, {
    status,
    headers: { ...secureHeaders, "content-type": "text/html; charset=utf-8" },
  });
}

function buildCookieHeader(request, value, maxAge = SESSION_SECONDS) {
  const name = getCookieName(request);
  const secureFlag = isLocalHttpRequest(request) ? "" : "; Secure";
  return `${name}=${value}; Path=/${secureFlag}; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`;
}

export async function loginRequest(request, env, store) {
  if (!accessConfig(env)) {
    return new Response(
      "Admin authentication is not configured. Set ADMIN_PASSWORD (8+ chars) and SESSION_SECRET (32+ chars).",
      { status: 503, headers: secureHeaders },
    );
  }
  if (request.method !== "POST") {
    return new Response("Method not allowed", {
      status: 405,
      headers: secureHeaders,
    });
  }
  if (
    !sameSiteRequest(request) ||
    !request.headers
      .get("content-type")
      ?.startsWith("application/x-www-form-urlencoded")
  ) {
    return new Response("Invalid request", {
      status: 403,
      headers: secureHeaders,
    });
  }
  const len = Number(request.headers.get("content-length") || 0);
  if (len > 2048) {
    return new Response("Invalid request", {
      status: 413,
      headers: secureHeaders,
    });
  }
  let text;
  try {
    text = await request.text();
  } catch {
    return loginPage(true, 401);
  }
  if (text.length > 2048) {
    return new Response("Invalid request", {
      status: 413,
      headers: secureHeaders,
    });
  }
  const password = new URLSearchParams(text).get("password");
  if (!store) {
    return new Response("Database is unavailable.", {
      status: 503,
      headers: secureHeaders,
    });
  }
  const slot = Math.floor(Date.now() / RATE_WINDOW_MS);
  let allowed = false;
  try {
    const attempts = await store.reserveLoginAttempt("admin", slot);
    allowed = Number.isFinite(attempts) && attempts <= MAX_ATTEMPTS;
  } catch {
    allowed = false;
  }
  if (!allowed) {
    return new Response(
      "Too many login attempts. Please retry in 15 minutes.",
      {
        status: 429,
        headers: { ...secureHeaders, "retry-after": "900" },
      },
    );
  }
  if (!(await samePassword(password, env.ADMIN_PASSWORD))) {
    return loginPage(true, 401);
  }
  try {
    await store.resetLoginAttempts("admin");
  } catch {
    // Non-fatal
  }
  const token = await createSession("admin", env);
  return new Response(null, {
    status: 303,
    headers: {
      ...secureHeaders,
      location: "/admin",
      "set-cookie": buildCookieHeader(request, token, SESSION_SECONDS),
    },
  });
}

export function logoutRequest(request) {
  if (request.method !== "POST") {
    return new Response("Method not allowed", {
      status: 405,
      headers: secureHeaders,
    });
  }
  if (!sameSiteRequest(request)) {
    return new Response("Invalid request", {
      status: 403,
      headers: secureHeaders,
    });
  }
  return new Response(null, {
    status: 303,
    headers: {
      ...secureHeaders,
      location: "/",
      "set-cookie": buildCookieHeader(request, "", 0),
    },
  });
}

export function forbiddenApi() {
  return new Response(
    JSON.stringify({ error: "Administrator sign-in required" }),
    {
      status: 401,
      headers: {
        ...secureHeaders,
        "content-type": "application/json; charset=utf-8",
      },
    },
  );
}
