#!/bin/sh
# Print src/resume_onepage.html to src/assets/resume.pdf with headless Chrome (macOS path).
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$ROOT/src/assets/resume.pdf" "file://$ROOT/src/resume_onepage.html" 2>/dev/null
echo "wrote src/assets/resume.pdf"
