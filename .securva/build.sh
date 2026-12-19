#!/bin/sh
# Securva pre-launch gate (Cloudflare Pages build command: sh .securva/build.sh, output dir: dist).
# Copies only the public site into dist/ (no .git, internal READMEs or tooling), then runs the
# Securva check on exactly those files. A failed check fails the build, so nothing goes live.
set -e
rm -rf dist && mkdir dist
tar --exclude=./.git --exclude=./.github --exclude=./.securva --exclude=./dist \
    --exclude='./README*' --exclude='*.md' --exclude='./.gitignore' -cf - . | tar -xf - -C dist
python3 .securva/check.py dist --site "${CF_PAGES_URL:-local}"
