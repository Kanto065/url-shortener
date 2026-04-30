# Developer Guide — URL Shortener

## Project Overview

This is a monorepo containing a production-ready URL shortener with a split-service architecture optimized for edge performance. The repo uses **pnpm workspaces**.

### Directory Structure

```
url-shortener/
├── apps/
│   ├── write/          # Fastify write API (POST /shorten)
│   ├── redirect/       # Cloudflare Worker for edge redirects
│   └── web/            # (Optional) Frontend or admin UI
├── packages/
│   └── shared/         # Shared utilities (Base62 encoding)
├── db/
│   ├── schema.sql      # PostgreSQL schema
│   └── init.sh         # Database initialization script
├── package.json        # Root package (pnpm workspaces config)
└── pnpm-workspace.yaml # Workspace definition
```

## Setup

### Prerequisites

- **Node.js** ≥ 20
- **pnpm** 9.0.0+ (package manager)
- **PostgreSQL** (local or Docker)
- **Redis** (local or Docker)
- **Cloudflare Account** (for edge deployment)

### Quick Start

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Set up databases:**
   ```bash
   # Option 1: Docker Compose (recommended)
   docker-compose up -d
   
   # Option 2: Manual PostgreSQL + Redis setup
   psql "$DATABASE_URL" -f db/schema.sql
   ```

3. **Configure write API:**
   ```bash
   cd apps/write
   cp .env.example .env
   # Edit .env with your credentials
   ```

4. **Configure edge worker:**
   ```bash
   cd apps/redirect
   cp .env.example .dev.vars
   # Edit .dev.vars with your Cloudflare credentials
   wrangler login  # Authenticate with Cloudflare
   ```

5. **Run locally:**
   ```bash
   # Terminal 1: Write API
   pnpm dev:write
   # Server runs on http://localhost:3000
   
   # Terminal 2: Edge Worker (dev mode)
   pnpm dev:redirect
   ```

## Development Workflows

### Adding a New API Endpoint

All endpoints are in `apps/write/src/routes/`:

```typescript
// Example: apps/write/src/routes/shorten.ts
import { FastifyRequest, FastifyReply } from 'fastify';

export async function shorten(req: FastifyRequest, reply: FastifyReply) {
  const { url } = req.body;
  
  // Validate URL
  // Get ID from Redis
  // Encode to Base62
  // Store in Postgres
  // Sync to Cloudflare KV
  // Return shortcode
}
```

### Testing an Endpoint

```bash
# Create a short URL
curl -X POST http://localhost:3000/shorten \
  -H 'content-type: application/json' \
  -d '{"url":"https://example.com/some/long/path"}'

# Response:
# { "shortcode": "aB3Xk" }
```

### Making Changes to Shared Code

Edit `packages/shared/src/` and the changes auto-apply to both apps:

```typescript
// packages/shared/src/base62.ts
export function encode(num: number): string {
  // Base62 encode logic
}

export function decode(code: string): number {
  // Base62 decode logic
}
```

Build if needed:
```bash
pnpm build
```

### Working with the Database

PostgreSQL schema is in `db/schema.sql`. Main table:

```sql
CREATE TABLE url_mappings (
  id SERIAL PRIMARY KEY,
  shortcode VARCHAR(12) UNIQUE NOT NULL,
  original_url TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  clicks INTEGER DEFAULT 0
);
```

Query the database:
```bash
psql "$DATABASE_URL"

# Example queries:
SELECT * FROM url_mappings WHERE shortcode = 'aB3Xk';
UPDATE url_mappings SET clicks = clicks + 1 WHERE shortcode = 'aB3Xk';
```

### Working with Redis

Redis is used for atomic counter allocation:

```javascript
// apps/write/src/lib/redis.ts
const id = await redis.incr('url:counter');
// Returns unique, incrementing ID each time
```

Test Redis connection:
```bash
redis-cli
> INCR url:counter
> GET url:counter
```

### Deploying the Edge Worker

The redirect service runs on Cloudflare Workers (globally distributed).

```bash
# Development (local emulation)
pnpm dev:redirect

# Production deployment
pnpm deploy:redirect
```

This syncs your worker to Cloudflare's edge and binds it to your KV namespace.

## Key Concepts

### Base62 Encoding

Why Base62? It's compact and URL-safe.

- **Decimal:** `123456789` (9 digits)
- **Base62:** `Gfy` (3 characters)
- Uses: `0-9`, `a-z`, `A-Z` (62 total characters)

Usage:
```typescript
import { encode, decode } from '@url-shortener/shared';

const num = 12345;
const code = encode(num);  // "3D7"
const back = decode(code); // 12345
```

### Redis Counter

Ensures every shortened URL gets a **unique ID**:

```
Client 1 → INCR url:counter → 1 → Base62(1) = "1"
Client 2 → INCR url:counter → 2 → Base62(2) = "2"
Client 3 → INCR url:counter → 3 → Base62(3) = "3"
```

Atomic operations guarantee no duplicates even under concurrent load.

### Cloudflare KV Edge Cache

KV is a key-value store replicated across Cloudflare's global edge. When syncing:

```javascript
// Write API
await cf_kv.put('shortcode:aB3Xk', 'https://example.com/long/url');

// Redirect Worker
const url = await env.KV.get('shortcode:' + shortcode);
```

This makes redirects **sub-millisecond** globally.

## Scripts

### Root Level

| Script | Purpose |
|--------|---------|
| `pnpm install` | Install all dependencies |
| `pnpm dev:write` | Start write API (Fastify) |
| `pnpm dev:redirect` | Start redirect worker (Wrangler) |
| `pnpm start:write` | Start write API in production mode |
| `pnpm deploy:redirect` | Deploy edge worker to Cloudflare |
| `pnpm build` | Build all packages |

### Per-App Scripts

```bash
pnpm --filter @url-shortener/write dev
pnpm --filter @url-shortener/redirect dev
pnpm --filter @url-shortener/shared build
```

## Environment Variables

### Write API (`apps/write/.env`)

```
DATABASE_URL=postgresql://user:pass@localhost:5432/url_shortener
REDIS_URL=redis://localhost:6379
CLOUDFLARE_ACCOUNT_ID=your_account_id
CLOUDFLARE_API_TOKEN=your_api_token
CLOUDFLARE_KV_NAMESPACE_ID=your_kv_namespace_id
PORT=3000
```

### Edge Worker (`apps/redirect/.dev.vars`)

```
CLOUDFLARE_KV_NAMESPACE_ID=your_kv_namespace_id
FALLBACK_DATABASE_URL=postgresql://user:pass@localhost:5432/url_shortener
```

## Troubleshooting

### "Cannot find module '@url-shortener/shared'"

Solution:
```bash
pnpm install
pnpm build
```

### Redis Connection Error

Check Redis is running:
```bash
redis-cli ping
# Expected: PONG
```

### PostgreSQL Connection Error

Check credentials in `.env`:
```bash
psql "$DATABASE_URL" -c "SELECT 1;"
```

### Edge Worker Not Deploying

Ensure `wrangler login` is done and credentials are valid:
```bash
wrangler whoami
pnpm deploy:redirect
```

## Performance Optimization Tips

1. **Increase Redis connection pool** for high-write workloads
2. **Use prepared statements** in Postgres to reduce query planning overhead
3. **Monitor Cloudflare KV hitrate** (higher is better for redirects)
4. **Cache aggressively** on the edge; set long TTLs for KV entries
5. **Use Postgres read replicas** for analytics queries

## Monitoring & Logging

### Write API Logs

```bash
# Follow real-time logs
pnpm dev:write 2>&1 | grep -i "error\|info"
```

### Cloudflare Worker Logs

```bash
wrangler tail
```

### Database Monitoring

```bash
# Active connections
SELECT count(*) FROM pg_stat_activity;

# Slow queries (if pg_stat_statements is enabled)
SELECT query, mean_exec_time FROM pg_stat_statements
ORDER BY mean_exec_time DESC LIMIT 10;
```

## Contributing

1. Create a feature branch
2. Make changes following the existing code style
3. Test locally (`pnpm dev:*`)
4. Build and verify no errors (`pnpm build`)
5. Push and create a PR

## Additional Resources

- [Fastify Documentation](https://www.fastify.io/)
- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Cloudflare KV](https://developers.cloudflare.com/workers/runtime-apis/kv/)
- [pnpm Workspaces](https://pnpm.io/workspaces)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Redis Docs](https://redis.io/documentation)
