#!/usr/bin/env bash
set -euo pipefail
rm -rf dist
mkdir -p dist
cp -- *.html *.js *.css *.json *.md *.pdf LICENSE dist/
cp -- robots.txt sitemap.xml dist/
cp -- netlify/_redirects dist/_redirects
cp -R assets docs dist/
