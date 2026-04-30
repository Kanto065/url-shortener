-- Source-of-truth schema for the URL shortener.
--
-- Apply with:
--   psql "$DATABASE_URL" -f db/schema.sql
--
-- Notes:
--   - `id` is the BIGINT we get from Redis INCR. We store it explicitly
--     (rather than using a SERIAL) so the database row's primary key and
--     the encoded shortcode share a single, monotonic source of truth.
--   - `code` has its own UNIQUE index because lookups by code (e.g. for
--     analytics or rebuilding the KV cache) should be O(log n).
--   - `long_url` is TEXT, not VARCHAR(N). Postgres treats them identically
--     for storage but TEXT avoids arbitrary length cutoffs.

CREATE TABLE IF NOT EXISTS short_urls (
    id          BIGINT       PRIMARY KEY,
    code        TEXT         NOT NULL UNIQUE,
    long_url    TEXT         NOT NULL,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- Convenience index for created_at-ordered scans (e.g. recent-links views,
-- backfill jobs that replay into KV).
CREATE INDEX IF NOT EXISTS short_urls_created_at_idx
    ON short_urls (created_at DESC);
