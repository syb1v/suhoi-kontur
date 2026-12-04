#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/prodrenazh}"
cd "$APP_DIR"

echo "==> Pulling latest main..."
git fetch origin main
git reset --hard origin/main

if [ ! -f .env.local ]; then
  echo "ERROR: .env.local not found in $APP_DIR"
  exit 1
fi

mkdir -p data public/uploads

echo "==> Building and starting prodrenazh stack..."
docker compose up -d --build --remove-orphans

echo "==> Waiting for prodrenazh-web healthcheck..."
for i in $(seq 1 30); do
  STATUS=$(docker inspect -f '{{.State.Health.Status}}' prodrenazh-web 2>/dev/null || echo "starting")
  if [ "$STATUS" = "healthy" ]; then
    echo "==> prodrenazh-web is healthy!"
    break
  fi
  if [ "$i" -eq 30 ]; then
    echo "ERROR: prodrenazh-web did not become healthy (status=$STATUS)"
    docker logs prodrenazh-web --tail 40
    exit 1
  fi
  sleep 2
done

echo "==> Pruning dangling build layers..."
docker image prune -f >/dev/null 2>&1 || true

echo "==> Deploy complete."
