#!/usr/bin/env bash
# Whose Dime v3 — one setup script for every session (D-90).
# Run from the repo root, or from its parent (environment setup script).
# Idempotent; installs only what is missing. No secrets: the rclone remote
# comes from the RCLONE_CONFIG_WDDRIVE_* variables of the environment.
set -euo pipefail
if [ -d Content_prod ]; then cd Content_prod; fi
[ -f system/bin/wd-ci ] || { echo "not the Whose Dime repo; skip"; exit 0; }

python3 -c "import jsonschema" 2>/dev/null || pip install -q jsonschema

if [ -f system/remotion/package-lock.json ] && [ ! -d system/remotion/node_modules ]; then
  (cd system/remotion && npm ci --no-audit --no-fund --loglevel=error)
fi

if ! command -v rclone >/dev/null; then
  v=v1.76.0; d=$(mktemp -d)
  curl -fsSL -o "$d/r.zip" "https://downloads.rclone.org/$v/rclone-$v-linux-amd64.zip"
  (cd "$d" && unzip -q r.zip) && install -m 755 "$d/rclone-$v-linux-amd64/rclone" /usr/local/bin/rclone
  rm -rf "$d"
fi
echo "setup ok: jsonschema, remotion node_modules, $(rclone version | head -1)"
# what the script does not install: said here rather than discovered in the middle of a film (docs/v4/install.md)
for c in node python3 ffmpeg git; do command -v $c >/dev/null || echo "MISSING: $c"; done
node -e "const fs=require('fs');const p=require('playwright').chromium.executablePath();if(!fs.existsSync(p))throw 1" 2>/dev/null || echo "MISSING: playwright with its Chromium (pictures)"
[ -n "${RCLONE_CONFIG_WDDRIVE_TYPE:-}" ] || rclone listremotes 2>/dev/null | grep -q '^wddrive:' || echo "MISSING: rclone remote wddrive (Drive)"
