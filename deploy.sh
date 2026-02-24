#!/usr/bin/env bash
set -euo pipefail

# PlantTheVillage.com deploy script
# Builds locally, then syncs to A2 Hosting via rsync over SSH.

REMOTE="a2hosting"
REMOTE_PATH="~/plantthevillage.com"

echo "==> Building Next.js..."
npm run build

echo "==> Syncing files to server..."
rsync -avz --delete \
  --exclude 'node_modules' \
  --exclude '.git' \
  --exclude '.env*' \
  .next \
  public \
  app.js \
  server.js \
  package.json \
  package-lock.json \
  next.config.ts \
  .htaccess \
  "$REMOTE:$REMOTE_PATH/"

echo "==> Installing production dependencies on server..."
ssh "$REMOTE" "cd $REMOTE_PATH && source /home/lawsonen/nodevenv/plantthevillage.com/20/bin/activate && npm install --production"

echo "==> Restarting Passenger..."
ssh "$REMOTE" "mkdir -p $REMOTE_PATH/tmp && touch $REMOTE_PATH/tmp/restart.txt"

echo "==> Deploy complete! Visit https://plantthevillage.com"
