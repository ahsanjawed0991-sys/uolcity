#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# publish-standalone.sh — publish the UOL Management System to its own repo.
#
# The sandbox token is a GitHub App installation token, so it can push to the
# existing uolcity repository but cannot create new repositories. Create the
# empty repository yourself (https://github.com/new → name:
# uol-management-system → no README/.gitignore/licence), then run:
#
#     bash tools/publish-standalone.sh
#
# Optional: publish somewhere else by exporting REPO first, e.g.
#     REPO=git@github.com:user/other-name.git bash tools/publish-standalone.sh
# ---------------------------------------------------------------------------
set -euo pipefail

REPO="${REPO:-https://github.com/ahsanjawed0991-sys/uol-management-system.git}"
BUNDLE="$(cd "$(dirname "$0")/.." && pwd)/standalone/uol-management-system.bundle"
WORK="$(mktemp -d)"

if [[ ! -f "$BUNDLE" ]]; then
  echo "Bundle not found: $BUNDLE" >&2
  exit 1
fi

echo "→ Restoring the prepared repository from the bundle…"
git clone --quiet "$BUNDLE" "$WORK/repo"
cd "$WORK/repo"

echo "→ Pushing main to $REPO"
git remote remove origin || true
git remote add origin "$REPO"
git push -u origin main

echo
echo "Done. Repository: ${REPO%.git}"
echo "Clone it with:"
echo "  git clone $REPO"
echo
echo "Then open UOLManagementSystem.sln in Visual Studio and press F5."
