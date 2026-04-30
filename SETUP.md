# url-shortener development setup

## Quick start

1. **Start local services** (Postgres + Redis via Docker):

```bash
docker-compose up -d
```

2. **Wait for health checks** (~10s):

```bash
docker-compose ps
# Both services should show "healthy"
```

3. **Initialize the database**:

```bash
DATABASE_URL="postgres://postgres:postgres@localhost:5432/urlshortener" ./db/init.sh
```

4. **Start the write API** (terminal 1):

```bash
pnpm dev:write
```

5. **Start the edge worker** (terminal 2):

```bash
pnpm dev:redirect
```

## Test the write API

```bash
curl -X POST http://localhost:3000/shorten \
  -H 'content-type: application/json' \
  -d '{"url":"https://www.wikipedia.org/wiki/URL_shortening"}'
```

Response (example):

```json
{
  "code": "gP8Qqm",
  "short_url": "http://localhost:3000/gP8Qqm",
  "long_url": "https://www.wikipedia.org/wiki/URL_shortening"
}
```

## Test the edge worker

Visit the short URL in your browser:

```
http://localhost:8787/gP8Qqm
```

The worker should redirect you to the long URL.

## Environment files

- `apps/write/.env` — Already created with local defaults. Update if your Postgres/Redis are elsewhere.
- `apps/redirect/.dev.vars` — Copy from `.env.example` to enable secrets in `wrangler dev`.

## Postgres tips

Connect directly to inspect:

```bash
psql postgres://postgres:postgres@localhost:5432/urlshortener

# List all short URLs:
SELECT code, long_url, created_at FROM short_urls ORDER BY created_at DESC LIMIT 10;

# Check the current ID counter (in Redis, not Postgres):
redis-cli GET url_shortener:id_counter
```

## Cloudflare KV setup (production only)

The local `.env` has mock credentials. To deploy to production:

1. Create a KV namespace:

```bash
wrangler kv:namespace create URL_KV
wrangler kv:namespace create URL_KV --preview
```

2. Update `apps/redirect/wrangler.toml` with the real IDs.

3. Set secrets on the write API:

```bash
wrangler secret put CF_ACCOUNT_ID
wrangler secret put CF_KV_NAMESPACE_ID
wrangler secret put CF_API_TOKEN
```

4. Deploy:

```bash
pnpm deploy:redirect
```

## Project layout

- `packages/shared` — Base62 codec. Imported by both write API and worker.
- `apps/write` — Fastify write API. Persists to Postgres, caches in Redis, pushes to KV.
- `apps/redirect` — Cloudflare Worker. Reads from KV at the edge.
- `db/` — Postgres schema + init script.

## Architecture notes

- The **write path** (POST /shorten) is the only bottleneck: Redis INCR + Postgres INSERT + KV PUT. For high throughput, consider batching KV writes or using async queues.
- The **read path** (GET /:code) is served from the edge with no database calls, so latency is purely network + edge compute.
- Postgres is the source of truth; Redis and KV are caches that can be rebuilt from Postgres if needed.
