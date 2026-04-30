// Cloudflare Worker: edge redirect service.
//
// Hot path is intentionally tiny: parse the shortcode from the URL path,
// read it from KV, and return a 302 to the long URL. No database, no API
// hop — Cloudflare runs this in ~300 PoPs, so the round trip is ~one RTT
// from the client.
//
// Native-app handoff: we deliberately do NOT serve a custom-scheme
// interstitial. iOS Universal Links and Android App Links already route
// short links into the native app (YouTube, Twitter/X, Spotify, Reddit,
// etc.) when the app is installed — and they only fire on a *real*
// 302 / user-tap navigation. A JS-driven interstitial would defeat that
// path and land users in mobile Safari instead. Trust the OS.
//
// Bindings (see wrangler.toml):
//   env.URL_KV       — KV namespace, code -> long URL
//   env.NOT_FOUND_URL — where to send unknown codes
//
// The `decode` import isn't strictly needed for the redirect (we look up by
// the encoded string), but importing it from the shared package keeps the
// alphabet authoritative in one place and validates that the code is
// well-formed Base62 before we even hit KV.

import { decode } from "@url-shortener/shared/base62";

// Base62 alphabet check — cheap regex, avoids a KV read for obvious garbage.
const CODE_PATTERN = /^[0-9A-Za-z]+$/;

export default {
  /**
   * @param {Request} request
   * @param {{ URL_KV: KVNamespace, NOT_FOUND_URL: string }} env
   */
  async fetch(request, env) {
    const url = new URL(request.url);

    // Health probe for uptime monitors and Cloudflare's deploy checks.
    if (url.pathname === "/" || url.pathname === "/health") {
      return new Response("ok", { status: 200 });
    }

    // Strip the leading slash. We don't support nested paths — a request
    // to /abc/def is treated as an unknown code.
    const code = url.pathname.slice(1);

    if (!code || !CODE_PATTERN.test(code)) {
      return Response.redirect(env.NOT_FOUND_URL, 302);
    }

    // Validate it decodes cleanly. This catches edge cases (e.g. a
    // suspiciously long code) before we burn a KV read on it.
    try {
      decode(code);
    } catch {
      return Response.redirect(env.NOT_FOUND_URL, 302);
    }

    // KV read. Returns null on miss. `cacheTtl` lets the Worker runtime
    // cache the value at the edge for 60s, cutting KV read costs for
    // popular links.
    const longUrl = await env.URL_KV.get(code, { cacheTtl: 60 });

    if (!longUrl) {
      return Response.redirect(env.NOT_FOUND_URL, 302);
    }

    // 302 (Found) rather than 301 (Moved Permanently) so that if a link is
    // ever rotated or revoked, browsers won't cache it forever.
    return Response.redirect(longUrl, 302);
  },
};
