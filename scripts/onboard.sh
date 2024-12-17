#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
# This is the same entry point used in the README and the clean-directory timing run.
npm ci --no-fund
npm run typecheck
npm run docs:check
npm test
npm run test:security
npm run build
npm run seed
npm run smoke
