#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
test -f dist/index.html
if curl -fsS http://127.0.0.1:4173/HG_Film_Producer/ >/dev/null 2>&1; then
  exit 0
fi
if [[ -n "${CODESPACE_NAME:-}" && -n "${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN:-}" ]]; then
  export __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS="${CODESPACE_NAME}-4173.${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}"
fi
nohup npm run preview -- --host 0.0.0.0 --port 4173 --strictPort </dev/null >/tmp/filmwork-4-7-5-preview.log 2>&1 &
for i in {1..30}; do
  if curl -fsS http://127.0.0.1:4173/HG_Film_Producer/ >/dev/null 2>&1; then
    echo "FilmWork preview ready: open port 4173 and use /HG_Film_Producer/#/atlas"
    exit 0
  fi
  sleep 1
done
cat /tmp/filmwork-4-7-5-preview.log
exit 1
