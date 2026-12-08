#!/bin/sh
# Runs database migrations before starting the Next.js application.
set -e

echo "[entrypoint] Applying Drizzle migrations..."
node scripts/migrate.mjs

echo "[entrypoint] Starting Next.js standalone server..."
exec node server.js