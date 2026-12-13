#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

npm install --no-audit --no-fund --loglevel=error > /dev/null
npm run build --silent > /dev/null

exec node dist/src/main.js
