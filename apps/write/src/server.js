// Fastify write API for the URL shortener.
//
// Responsibilities:
//   - Accept POST /shorten { url } and return a short URL.
//   - Allocate a unique numeric ID via Redis INCR (atomic, fast, monotonic).
//   - Encode the ID as a Base62 shortcode.
//   - Persist (code, long_url) to Postgres (source of truth).
//   - Cache (code -> long_url) in Redis (warm cache for the worker if it
//     ever falls back; also useful for analytics consumers).
//   - Push (code -> long_url) to Cloudflare KV so the edge worker can serve
//     redirects without touching this service or the database.

import Fastify from "fastify";
import cors from "@fastify/cors";
import Redis from "ioredis";
import pg from "pg";
import { encode } from "@url-shortener/shared/base62";

const {
  PORT = "3000",
  HOST = "0.0.0.0",
  DATABASE_URL,
  REDIS_URL,
  ID_COUNTER_KEY = "url_shortener:id_counter",
  ID_COUNTER_START = "1000000000",
  CF_ACCOUNT_ID,
  CF_KV_NAMESPACE_ID,
  CF_API_TOKEN,
  PUBLIC_BASE_URL = "http://localhost:3000",
} = process.env;

// --- Validate required config up front so failures are loud, not lazy. ---
for (const [name, value] of Object.entries({
  DATABASE_URL,
  REDIS_URL,
  CF_ACCOUNT_ID,
  CF_KV_NAMESPACE_ID,
  CF_API_TOKEN,
})) {
  if (!value) throw new Error(`Missing required env var: ${name}`);
}

// --- Postgres pool. One pool per process; Fastify reuses it across requests. ---
const pool = new pg.Pool({ connectionString: DATABASE_URL });

// --- Redis client. ioredis auto-reconnects on transient failures. ---
const redis = new Redis(REDIS_URL);

// Seed the counter once on boot if it doesn't exist yet. SETNX is atomic so
// it's safe to run from multiple instances.
await redis.setnx(ID_COUNTER_KEY, ID_COUNTER_START);

const fastify = Fastify({
  logger: {
    level: process.env.LOG_LEVEL ?? "info",
    transport: process.env.NODE_ENV === "production" ? undefined : { target: "pino-pretty" },
  },
});

// CORS: the React frontend (and any future client) calls this API from a
// different origin. We allow all origins for now; tighten this once the
// frontend has a stable production URL by setting the ALLOWED_ORIGINS env
// var to a comma-separated list (e.g. "https://app.example.com,http://localhost:5173").
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",").map((o) => o.trim())
  : true; // `true` = reflect the request origin (effectively allow all).
await fastify.register(cors, {
  origin: allowedOrigins,
  methods: ["GET", "POST", "OPTIONS"],
});

// --- Schema for POST /shorten. Fastify validates+coerces using ajv. ---
const shortenSchema = {
  body: {
    type: "object",
    required: ["url"],
    additionalProperties: false,
    properties: {
      url: { type: "string", minLength: 1, maxLength: 2048 },
    },
  },
};

/**
 * Push a (code, longUrl) pair into Cloudflare KV via the REST API.
 * The edge worker reads from this same namespace.
 *
 * Returns nothing on success, throws on non-2xx so the caller can decide
 * whether to fail the request or just log.
 */
async function writeToKV(code, longUrl) {
  const url = `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/storage/kv/namespaces/${CF_KV_NAMESPACE_ID}/values/${encodeURIComponent(code)}`;

  const res = await fetch(url, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${CF_API_TOKEN}`,
      "Content-Type": "text/plain",
    },
    body: longUrl,
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Cloudflare KV write failed: ${res.status} ${detail}`);
  }
}

/**
 * Reject obviously invalid URLs before we burn an ID on them. We allow only
 * http/https — no javascript:, file:, data:, etc.
 */
function parseAndValidateUrl(input) {
  let parsed;
  try {
    parsed = new URL(input);
  } catch {
    return null;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
  return parsed.toString();
}

fastify.post("/shorten", { schema: shortenSchema }, async (request, reply) => {
  const longUrl = parseAndValidateUrl(request.body.url);
  if (!longUrl) {
    return reply.code(400).send({ error: "url must be a valid http(s) URL" });
  }

  // 1. Atomically allocate a fresh numeric ID. INCR is O(1) and serialized
  //    by Redis so two concurrent writers can never get the same value.
  const id = await redis.incr(ID_COUNTER_KEY);

  // 2. Encode to Base62 for a compact, URL-safe shortcode.
  const code = encode(id);

  // 3. Persist to Postgres. The unique constraint on `code` is a safety net;
  //    Redis INCR already guarantees uniqueness under correct operation.
  await pool.query(
    `INSERT INTO short_urls (id, code, long_url)
     VALUES ($1, $2, $3)`,
    [id, code, longUrl]
  );

  // 4. Warm the Redis cache. Use a long TTL — these mappings are immutable.
  await redis.set(`url:${code}`, longUrl, "EX", 60 * 60 * 24 * 30);

  // 5. Push to Cloudflare KV so the edge worker can serve the redirect.
  //    KV is eventually consistent (~60s globally) but reads in the same
  //    region as the write are usually fast. If this fails, we still
  //    succeeded at the database level — surface the failure to the client
  //    so they can retry rather than handing out a code that 404s.
  await writeToKV(code, longUrl);

  return reply.code(201).send({
    code,
    short_url: `${PUBLIC_BASE_URL.replace(/\/$/, "")}/${code}`,
    long_url: longUrl,
  });
});

fastify.get("/health", async () => ({ ok: true }));

// --- Graceful shutdown so connections drain cleanly on SIGTERM. ---
async function shutdown(signal) {
  fastify.log.info({ signal }, "shutting down");
  try {
    await fastify.close();
    await redis.quit();
    await pool.end();
  } finally {
    process.exit(0);
  }
}
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

await fastify.listen({ port: Number(PORT), host: HOST });
