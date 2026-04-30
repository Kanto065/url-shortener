# url-shortener

A small, production-shaped URL shortener split across two services:

- **`apps/write`** — Fastify HTTP API that accepts a long URL, allocates a numeric ID via `Redis INCR`, encodes it as a Base62 shortcode, persists the mapping to Postgres, and writes a hot copy to Cloudflare KV (via Redis cache + KV write).
- **`apps/redirect`** — Cloudflare Worker that runs at the edge, reads the shortcode from KV, and returns a `302` redirect.
- **`packages/shared`** — Base62 encode/decode, shared between services.

## Why this split

Reads vastly outnumber writes for a URL shortener. Writes go through a normal Node service that can talk to Postgres; reads are served from Cloudflare's edge with no cold-path database query.

## Getting started

```bash
pnpm install

# write API
cp apps/write/.env.example apps/write/.env
pnpm dev:write

# edge redirect worker (requires `wrangler login` first)
cp apps/redirect/.env.example apps/redirect/.dev.vars
pnpm dev:redirect
```

Apply the schema:

```bash
psql "$DATABASE_URL" -f db/schema.sql
```

## Shorten a URL

```bash
curl -X POST http://localhost:3000/shorten \
  -H 'content-type: application/json' \
  -d '{"url":"https://example.com/some/long/path"}'
```
