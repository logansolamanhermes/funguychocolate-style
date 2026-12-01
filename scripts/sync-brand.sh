#!/usr/bin/env bash
# Copy the production brand layer out of the theme repo into src/brand/.
#
# The styleguide does not own these files. It renders the theme's real stylesheets so a demo
# cannot drift from what ships. Run this after any theme CSS change, and commit the result —
# the deploy fails if src/brand/ is behind the theme.
#
#   THEME_DIR=/path/to/funguy-theme ./scripts/sync-brand.sh
#   ./scripts/sync-brand.sh --check     # exit 1 if out of date (used by CI)
set -euo pipefail

THEME_DIR="${THEME_DIR:-/home/ubuntu/projects/fungi-socolatae/funguy-theme}"
FILES=(fgc-tokens.css fgc-sections.css fgc-components.css fgc-nav.css fgc-search.css fgc-cart.css)
HERE="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$HERE/src/brand"
CHECK=0
[[ "${1:-}" == "--check" ]] && CHECK=1

if [[ ! -d "$THEME_DIR/assets" ]]; then
  echo "theme not found at $THEME_DIR — set THEME_DIR to the theme repo root" >&2
  exit 2
fi

drift=0
mkdir -p "$DEST"
for f in "${FILES[@]}"; do
  src="$THEME_DIR/assets/$f"
  if [[ ! -f "$src" ]]; then echo "missing in theme: $f" >&2; drift=1; continue; fi
  if cmp -s "$src" "$DEST/$f"; then
    echo "ok      $f"
  else
    drift=1
    if [[ $CHECK -eq 1 ]]; then
      echo "DRIFT   $f" >&2
    else
      cp "$src" "$DEST/$f"; echo "synced  $f"
    fi
  fi
done

if [[ $CHECK -eq 1 && $drift -eq 1 ]]; then
  echo "" >&2
  echo "src/brand/ is out of date with the theme. Run ./scripts/sync-brand.sh and commit." >&2
  exit 1
fi
