#!/usr/bin/env bash
set -euo pipefail

# PlantTheVillage.com deploy script
# Builds static site locally, then rsyncs to A2 Hosting.

REMOTE="a2hosting"
REMOTE_PATH="~/plantthevillage.com"

echo "==> Building..."
npm run build

echo "==> Deploying to ${REMOTE}:${REMOTE_PATH}..."
ssh "${REMOTE}" "rm -rf ${REMOTE_PATH} && mkdir -p ${REMOTE_PATH}"
scp -r out/. "${REMOTE}:${REMOTE_PATH}/"

echo "==> Done! Visit https://plantthevillage.com"
