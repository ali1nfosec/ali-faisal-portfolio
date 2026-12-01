#!/usr/bin/env bash
set -euo pipefail
rm -rf dist
mkdir -p dist
cp -- *.html *.js *.css *.json *.md LICENSE dist/
cp -R assets docs dist/
