#!/usr/bin/env bash
# Safe deploy: build, verify the build is complete, then publish build/ to the `deploy` branch (served at arshanaslam.me).
set -euo pipefail
cd "$(dirname "$0")"
cp ../cv/out/Arshan-Aslam-CV-AI-Engineer.pdf public/Arshan-Aslam-CV.pdf
CI=false npm run build
# Guard: never publish an incomplete build
test -f build/index.html && ls build/static/js/main.*.js >/dev/null && grep -q 'static/js/main' build/index.html || { echo "Build incomplete — NOT deploying"; exit 1; }
git add -A && git commit -qm "${1:-Update portfolio}" || true
git push -q origin source
REPO=.   # same GitHub repo (arshanaslam1.github.io); the `deploy` branch is served at arshanaslam.me
WT=$(mktemp -d)/deploy
git -C "$REPO" fetch -q origin deploy
git -C "$REPO" worktree add -q -B deploy "$WT" origin/deploy
trap 'git -C "$REPO" worktree remove --force "$WT"' EXIT
(cd "$WT" && git rm -rq . && cp -r "$OLDPWD/build/." . && git add -A && git commit -qm "${1:-Update portfolio}" && git push -q origin deploy)
echo "Deployed."
