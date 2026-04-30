#!/bin/bash
# Initialize the Postgres database with the schema.
# Prerequisites: psql must be in PATH, $DATABASE_URL must be set.
#
# Usage:
#   ./db/init.sh
# or:
#   DATABASE_URL="postgres://postgres:postgres@localhost:5432/urlshortener" ./db/init.sh

set -euo pipefail

if [ -z "${DATABASE_URL:-}" ]; then
    echo "Error: DATABASE_URL is not set" >&2
    exit 1
fi

echo "Applying schema to $DATABASE_URL..."
psql "$DATABASE_URL" -f db/schema.sql
echo "✓ Schema applied successfully"
