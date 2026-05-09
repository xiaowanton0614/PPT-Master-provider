#!/usr/bin/env sh
set -eu

ROOT="$(CDPATH= cd "$(dirname "$0")" && pwd)"

if ! command -v uv >/dev/null 2>&1; then
  echo "uv was not found in the current shell environment."
  echo "Install uv or open the shell where uv works, then run sh start-dev.sh again."
  exit 1
fi

echo "==> Syncing backend dependencies with uv"
cd "$ROOT"
uv sync --locked

if [ ! -f "$ROOT/frontend/dist/index.html" ]; then
  echo "==> Building frontend (first time)"
  cd "$ROOT/frontend"
  npm install
  npm run build
fi

cleanup() {
  if [ -n "${BACKEND_PID:-}" ] && kill -0 "$BACKEND_PID" >/dev/null 2>&1; then
    kill "$BACKEND_PID" >/dev/null 2>&1 || true
  fi
}
trap cleanup EXIT INT TERM

echo "==> Starting backend (serving frontend from dist)"
cd "$ROOT"
PYTHONUNBUFFERED=1 uv run python -m uvicorn backend.app:app \
  --host 127.0.0.1 \
  --port 8000 \
  --reload \
  --reload-dir backend \
  --reload-include='*.py' &
BACKEND_PID=$!

echo
echo "Paper PPT Agent is starting:"
echo "  http://127.0.0.1:8000"
echo
echo "Press Ctrl+C to stop."

wait "$BACKEND_PID"
