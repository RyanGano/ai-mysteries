#!/usr/bin/env bash
# Prepare a Claude cloud session to build and ship a book. Run it once at the start of the run, from
# this repo's root, with the private data repo cloned beside it (or AI_MYSTERIES_PRIVATE set).
# The cloud environment's own setup script installs the .NET SDK; this does the per-session part.
set -euo pipefail
cd "$(dirname "$0")/.."

# This repo is public and the session holds spoilers, so make pushing it impossible by accident.
git remote set-url --push origin disabled://public-repo-is-read-only-here

node scripts/link-private-data.cjs
node scripts/ship-book.cjs --sync
(cd scripts && npm ci --no-audit --no-fund --silent)
dotnet build ai-mysteries-tools -v quiet
node scripts/queue-check.cjs

if [ -n "$(git status --porcelain)" ]; then
  echo "Private files are visible to git in the public repo:" >&2
  git status --short >&2
  exit 1
fi
echo "Cloud session ready."
