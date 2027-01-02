#!/bin/sh
# Render scripts/og_image.html to src/assets/og-window.jpg (1200x630 link preview) with headless Chrome (macOS path).
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
TMP="$(mktemp -d)"
"$CHROME" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 \
  --allow-file-access-from-files --virtual-time-budget=3000 \
  --screenshot="$TMP/og.png" "file://$ROOT/scripts/og_image.html" 2>/dev/null
sips -s format jpeg -s formatOptions 88 "$TMP/og.png" --out "$ROOT/src/assets/og-window.jpg" >/dev/null
rm -rf "$TMP"
echo "wrote src/assets/og-window.jpg"
