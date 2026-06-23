#!/bin/sh
set -e

echo "Running database migrations..."
npx prisma migrate deploy

echo "Seeding database..."
npx ts-node prisma/seed.ts

echo "Starting server..."
exec node dist/index.js
