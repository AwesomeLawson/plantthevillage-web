#!/usr/bin/env bash
set -euo pipefail

# PlantTheVillage.com deploy script
# Builds locally, then uploads to A2 Hosting via scp/ssh.

REMOTE="a2hosting"
REMOTE_PATH="plantthevillage.com"

echo "==> Building Next.js..."
npm run build

echo "==> Preparing deploy bundle..."
TMPDIR=$(mktemp -d)
# Copy only what the server needs
cp -r .next "$TMPDIR/"
cp -r public "$TMPDIR/"
cp app.js server.js package.json package-lock.json next.config.mjs .htaccess "$TMPDIR/"

echo "==> Uploading to server..."
# Ensure remote directory exists
ssh "$REMOTE" "mkdir -p ~/$REMOTE_PATH/tmp"

# Upload files via scp
scp -r "$TMPDIR/.next" "$REMOTE:~/$REMOTE_PATH/"
scp -r "$TMPDIR/public" "$REMOTE:~/$REMOTE_PATH/"
scp "$TMPDIR/app.js" "$TMPDIR/server.js" "$TMPDIR/package.json" "$TMPDIR/package-lock.json" "$TMPDIR/next.config.mjs" "$TMPDIR/.htaccess" "$REMOTE:~/$REMOTE_PATH/"

echo "==> Installing production dependencies on server..."
ssh "$REMOTE" "cd ~/$REMOTE_PATH && source /home/lawsonen/nodevenv/$REMOTE_PATH/20/bin/activate && npm install --production"

echo "==> Restarting Passenger..."
ssh "$REMOTE" "touch ~/$REMOTE_PATH/tmp/restart.txt"

# Clean up
rm -rf "$TMPDIR"

echo "==> Deploy complete! Visit https://plantthevillage.com"
