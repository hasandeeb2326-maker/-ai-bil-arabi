#!/usr/bin/env bash
set -euo pipefail

echo "AI بالعربي - HyperFrames skill setup"
echo "This installs official core skill instructions; it does not publish videos or buy credits."

command -v node >/dev/null 2>&1 || { echo "Node.js 22.19+ is required."; exit 1; }
command -v npm >/dev/null 2>&1 || { echo "npm is required."; exit 1; }

node -e 'const [major, minor] = process.versions.node.split(".").map(Number); if (major < 22 || (major === 22 && minor < 19)) { console.error("Node.js 22.19+ is required. Current version: " + process.versions.node); process.exit(1); }'
node --version
npm --version
echo "In the installer, select Claude Code, then choose Core Skills."
echo "Core set: hyperframes, hyperframes-cli, media-use."

npx skills add heygen-com/hyperframes
npx hyperframes skills check
npx hyperframes doctor

echo "Close and reopen Claude Code in the AI بالعربي repository."
echo "Then ask it to use /hyperframes to create a local draft."
