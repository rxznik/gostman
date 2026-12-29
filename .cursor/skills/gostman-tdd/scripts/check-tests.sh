#!/bin/sh
# Reports modified or deleted lines in committed tests and fixtures.
set -eu

root=$(git rev-parse --show-toplevel)
cd "$root"

set -- \
  ':(glob)**/*_test.go' \
  ':(glob)**/*.test.ts' \
  ':(glob)**/*.test.js' \
  ':(glob)**/*.spec.ts' \
  ':(glob)**/testdata/**'

stats=$(git diff --no-renames --numstat HEAD -- "$@")
changes=$(printf '%s\n' "$stats" | awk 'NF && $2 != "0" { print }')

if [ -z "$changes" ]; then
  echo "OK: existing tests are unchanged"
  exit 0
fi

echo "Existing tests were modified or deleted (added, removed, file):"
echo "$changes"
git diff --no-renames HEAD -- "$@"
exit 1
