#!/usr/bin/env bash
# Renders the static site to one PDF per locale in public/, using the local
# Chrome. Run it on your machine after editing src/data, then commit the PDFs:
# the hosted site only serves them, it never generates them.
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser)}"
PORT=4319

npx next build
python3 -m http.server "$PORT" --directory out >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER' EXIT
sleep 1

for locale in en de; do
  "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
    --print-to-pdf="public/Mohamed_HANNANI_CV_${locale}.pdf" \
    "http://localhost:${PORT}/${locale}.html"
done
