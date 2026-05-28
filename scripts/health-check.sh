#!/bin/bash

MAX_RETRIES=5
WAIT_SECONDS=3

check_service() {
  local name=$1
  local url=$2

  echo "🔍 Provjeravam $name na $url..."

  for i in $(seq 1 $MAX_RETRIES); do
    STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$url")

    if [ "$STATUS" -eq 200 ]; then
      echo "✅ $name radi! (HTTP $STATUS)"
      return 0
    else
      echo "⚠️  $name ne odgovara (HTTP $STATUS) — pokušaj $i/$MAX_RETRIES"
      sleep $WAIT_SECONDS
    fi
  done

  echo "❌ $name nije dostupan nakon $MAX_RETRIES pokušaja!"
  return 1
}

echo "================================"
echo "   HEALTH CHECK - Food Guide    "
echo "================================"

check_service "Frontend" "http://localhost:80"
FRONTEND_STATUS=$?

check_service "Backend" "http://localhost:3001/restaurants"
BACKEND_STATUS=$?

echo "================================"
if [ $FRONTEND_STATUS -eq 0 ] && [ $BACKEND_STATUS -eq 0 ]; then
  echo "✅ Svi servisi rade!"
  exit 0
else
  echo "❌ Neki servisi nisu dostupni!"
  exit 1
fi