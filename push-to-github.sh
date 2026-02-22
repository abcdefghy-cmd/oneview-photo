#!/bin/bash
# Pousser OneView Photo vers ton dépôt GitHub
# 1. Crée un repo sur https://github.com/new (ex: oneview-photo)
# 2. Par défaut: https://github.com/abcdefghy/oneview-photo.git
# 3. Dans le Terminal : chmod +x push-to-github.sh && ./push-to-github.sh

set -e
cd "$(dirname "$0")"

REPO_URL="${1:-https://github.com/abcdefghy/oneview-photo.git}"

if [[ ! -d .git ]]; then
  git init
  echo "✓ Dépôt Git initialisé"
fi

git add .
git status --short

if git diff --cached --quiet 2>/dev/null && git rev-parse HEAD >/dev/null 2>&1; then
  echo "✓ Aucun changement à committer (tout est déjà commité)."
else
  git commit -m "Initial commit: OneView Photo + déploiement Vercel" || true
  echo "✓ Commit créé"
fi

if ! git remote get-url origin >/dev/null 2>&1; then
  git remote add origin "$REPO_URL"
  echo "✓ Remote origin ajouté: $REPO_URL"
else
  git remote set-url origin "$REPO_URL"
  echo "✓ Remote origin mis à jour: $REPO_URL"
fi

git branch -M main
git push -u origin main

echo ""
echo "✅ Projet poussé sur GitHub."
