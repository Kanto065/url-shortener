# URL Shortener — What It Does

## Overview

This is a **production-ready URL shortening service** designed for high-performance edge deployment. It converts long URLs into short, memorable codes and redirects users from the shortcode back to the original URL.

## Key Features

### Fast Writes
- **Fastify HTTP API** accepts POST requests with a long URL
- Allocates unique numeric IDs via Redis `INCR` (thread-safe, atomic counter)
- Encodes the numeric ID into a Base62 shortcode (compact, human-readable)
- Persists the mapping to PostgreSQL
- Caches hot writes to Cloudflare KV for global availability

### Ultra-Fast Reads at the Edge
- **Cloudflare Worker** runs at edge locations worldwide
- Reads shortcodes from Cloudflare KV (no database query latency)
- Returns HTTP 302 redirects instantly
- Zero cold-path database queries

### Why This Architecture

URL shorteners see **vastly more reads than writes**. This split architecture optimizes for that:
- **Writes** (infrequent): Go through a normal Node.js service with full database consistency
- **Reads** (frequent): Served from Cloudflare's edge with millisecond latency and no database overhead

## How It Works

### User Creates a Short URL
```
POST /shorten
Content-Type: application/json

{ "url": "https://example.com/some/very/long/path?with=query&params=here" }
```

**Response:**
```json
{ "shortcode": "aB3Xk" }
```

### System Flow
1. Write API receives the long URL
2. Redis allocates a unique numeric ID (atomic increment)
3. ID is encoded to Base62 shortcode (e.g., ID `12345` → shortcode `3D7`)
4. URL mapping is stored in PostgreSQL (persistent)
5. Mapping is synced to Cloudflare KV (edge cache)
6. Shortcode is returned to user

### User Visits Short URL
```
GET https://short.example.com/aB3Xk
```

**System Flow**
1. Cloudflare Worker intercepts request at edge
2. Looks up `aB3Xk` in Cloudflare KV
3. Retrieves original URL: `https://example.com/some/very/long/path?with=query&params=here`
4. Returns HTTP 302 redirect

## Architecture

```
┌─────────────────────────────────────────┐
│   User Browser / Client                 │
└────────────┬────────────────────────────┘
             │
    ┌────────┴─────────┐
    │                  │
    ▼ POST /shorten    ▼ GET /<shortcode>
┌─────────────────┐    ┌──────────────────────┐
│ Write API       │    │ Cloudflare Worker    │
│ (Fastify)       │    │ (Edge)               │
│ Port 3000       │    │                      │
└────────┬────────┘    └─────────┬────────────┘
         │                       │
         ├──────────┬────────────┤
         │          │            │
         ▼          ▼            ▼
     ┌────────┐ ┌──────────┐ ┌─────────────┐
     │ Redis  │ │Postgres  │ │Cloudflare KV│
     │(Counts)│ │(Mappings)│ │(Cache/Edge) │
     └────────┘ └──────────┘ └─────────────┘
```

## Technology Stack

- **API Runtime:** Node.js + Fastify
- **Counter Service:** Redis (for atomic ID allocation)
- **Primary Database:** PostgreSQL
- **Edge Computing:** Cloudflare Workers
- **Edge Cache:** Cloudflare KV
- **Encoding:** Base62 (shared library)
- **Package Manager:** pnpm (monorepo)

## Use Cases

- **Social Media Links** – Short, shareable URLs for tweets and posts
- **Marketing Campaigns** – Trackable links with analytics potential
- **QR Codes** – Shorter URLs are easier to encode
- **API Rate Limiting** – Reduce bandwidth for very long URLs
- **User-Friendly Sharing** – `short.co/abc123` vs `https://example.com/blog/posts/2024/04/why-urls-are-too-long`

## Performance Characteristics

| Operation | Latency | Notes |
|-----------|---------|-------|
| Create Short URL | ~50ms | Includes Postgres write + Redis increment |
| Redirect (Edge) | ~1ms | Served from Cloudflare KV, no database query |
| Redirect (First Time) | ~50ms | Cold cache, falls through to database |

## Data Flow Summary

1. **Shortening Request** → Redis (ID) → Postgres (store) → Cloudflare KV (sync) → Response
2. **Redirect Request** → Cloudflare KV (hit) → 302 Redirect → User
3. **Redirect Request** → Cloudflare KV (miss) → Postgres (fallback) → 302 Redirect → User
