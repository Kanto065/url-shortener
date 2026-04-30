# Development guide

## Stack summary

| Service | Runtime | Tech | Purpose |
|---------|---------|------|---------|
| `apps/write` | Node.js 20+ | Fastify, pg, ioredis | REST API to create short URLs |
| `apps/redirect` | Cloudflare Workers | Workers, wrangler, KV | Edge redirects (302) to long URLs |
| `packages/shared` | Node.js + Cloudflare | Native ES modules | Base62 codec (imported by both) |

## Key files

### Write API (`apps/write/src/server.js`)

- `POST /shorten` — Main endpoint. Validates URL, allocates ID via Redis INCR, encodes to Base62, persists to Postgres, caches in Redis, pushes to Cloudflare KV.
- `GET /health` — Liveness probe.
- Graceful shutdown on SIGTERM/SIGINT.

### Edge Worker (`apps/redirect/src/worker.js`)

- `GET /:code` — Lookup code in KV, return 302 redirect or 404.
- `GET /health` — Liveness probe.
- Uses Cloudflare's edge caching (`cacheTtl: 60`) to reduce KV reads.

### Shared (`packages/shared/src/base62.js`)

- `encode(id: number | bigint): string` — Convert ID to shortcode. Handles `BigInt` so IDs > 2^53 work.
- `decode(code: string): bigint` — Reverse lookup. Validates character set and returns `BigInt`.

## Local workflow

```bash
# One-time setup
docker-compose up -d
DATABASE_URL="postgres://postgres:postgres@localhost:5432/urlshortener" ./db/init.sh

# Dev (two terminals)
pnpm dev:write    # Terminal 1: http://localhost:3000
pnpm dev:redirect # Terminal 2: http://localhost:8787

# Test
curl -X POST http://localhost:3000/shorten \
  -H 'content-type: application/json' \
  -d '{"url":"https://example.com"}'
# Then visit http://localhost:8787/gP8Qqm (or whatever the code was)
```

## Scaling notes

### Write path bottlenecks

- Redis INCR is O(1) and serialized, so it scales to ~100k ops/sec.
- Postgres INSERT + pg pool can handle ~1k ops/sec per core.
- Cloudflare KV REST API has rate limits (~100 reqs/sec per namespace).

**Optimization ideas:**
- Batch KV writes (buffer IDs, async flush every 1s).
- Use connection pooling (pg-boss or similar queue).
- Pre-allocate ID ranges to avoid Redis on every write.

### Read path

- Cloudflare caches KV reads at the edge (60s TTL).
- Subsequent requests to the same code within 60s are served from edge memory (sub-50ms).
- No Postgres/Redis involved, so reads are limited only by CF's global capacity.

## Debugging

### Write API

```bash
# View logs in real time
tail -f /tmp/fastify.log

# Connect to Redis to inspect state
redis-cli
> GET url_shortener:id_counter
> GET url:gP8Qqm
> KEYS url:*

# Query Postgres directly
psql postgres://postgres:postgres@localhost:5432/urlshortener
# SELECT * FROM short_urls ORDER BY created_at DESC LIMIT 10;
```

### Edge Worker

```bash
# Wrangler logs (from `wrangler dev`)
pnpm dev:redirect

# Then trigger a request:
curl -v http://localhost:8787/gP8Qqm
# Look for "Response:" in the wrangler terminal
```

## Testing

### Unit tests

```bash
# Base62 codec (validates round-trip + error handling)
cd packages/shared
node src/base62.test.js
```

### Manual API tests

```bash
# Shorten a URL
RESPONSE=$(curl -s -X POST http://localhost:3000/shorten \
  -H 'content-type: application/json' \
  -d '{"url":"https://en.wikipedia.org"}')
echo $RESPONSE | jq .code

# Extract code and test the redirect
CODE=$(echo $RESPONSE | jq -r .code)
curl -v "http://localhost:8787/$CODE"
```

## Environment variables

### Write API (`.env`)

| Variable | Purpose | Default |
|----------|---------|---------|
| `PORT` | HTTP server port | `3000` |
| `HOST` | HTTP server bind address | `0.0.0.0` |
| `DATABASE_URL` | Postgres connection string | (required) |
| `REDIS_URL` | Redis connection string | (required) |
| `ID_COUNTER_KEY` | Redis key for ID counter | `url_shortener:id_counter` |
| `ID_COUNTER_START` | Initial counter value | `1000000000` |
| `CF_ACCOUNT_ID` | Cloudflare account ID | (required) |
| `CF_KV_NAMESPACE_ID` | Cloudflare KV namespace ID | (required) |
| `CF_API_TOKEN` | Cloudflare API token (KV:write scope) | (required) |
| `PUBLIC_BASE_URL` | Base URL for short links | `http://localhost:3000` |

### Edge Worker (`.dev.vars`)

| Variable | Purpose | Default |
|----------|---------|---------|
| `NOT_FOUND_URL` | Redirect target for unknown codes | (required) |

## Deployment

### Write API

```bash
# Docker build + push
docker build -t myregistry/url-shortener-write:latest apps/write
docker push myregistry/url-shortener-write:latest

# Configure secrets in your deployment (K8s, Cloud Run, etc.):
# DATABASE_URL, REDIS_URL, CF_ACCOUNT_ID, CF_KV_NAMESPACE_ID, CF_API_TOKEN
```

### Edge Worker

```bash
# Requires wrangler login
wrangler login

# Update wrangler.toml with real KV IDs, then:
pnpm deploy:redirect

# Or via CI (see .github/workflows/deploy-worker.yml)
```

## Common issues

| Issue | Cause | Fix |
|-------|-------|-----|
| `Connection refused` on Redis | Redis not running | `docker-compose up -d redis` |
| `Connection refused` on Postgres | Postgres not running | `docker-compose up -d postgres` |
| `UNIQUE violation on code` | Duplicate Base62 encoding | Shouldn't happen if Redis INCR works correctly; check for off-by-one bugs |
| Edge worker returns 404 | Code not in KV | Verify code was pushed to KV; check CF API credentials |
| Slow /shorten endpoint | KV write is blocking | Consider async queue; add metrics to measure latency |

## Performance targets

- Write API: <500ms p99 (dominated by Postgres round-trip + KV REST call).
- Redirect Worker: <50ms p99 (KV lookup + response generation).
- Edge cache hit rate: >95% (same shortcode accessed multiple times).
