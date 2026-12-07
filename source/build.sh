#!/bin/sh
# Full Code Range build: fill SEC() placeholders, inject every RangeKit file, run the checker.
set -e
cd "$(dirname "$0")/.."
python3 source/build-sec.py
F="source/rk-labkinds.js source/rangekit/rk-base.js source/rk-win.js source/rk-ad.js source/rk-lnx.js source/rk-remote.js"
for t in py git sql js zero fix ai cpp; do [ -f source/rk-$t.src.js ] && F="$F source/rk-$t.js"; done
python3 source/rangekit/rk-inject.py index.html $F source/rk-build-code.js
node source/rangekit/rk-check.js index.html
