#!/usr/bin/env bash
set -euo pipefail

CHATGPT_REVIEWED_SKILLS=(
  omnidim-build-agent
  omnidim-build-workflow
  omnidim-audit-calls
  omnidim-connect
)

cd "$(dirname "$0")/.."
out="$(cd "$(dirname "${1:-omnidim-chatgpt.zip}")" && pwd)/$(basename "${1:-omnidim-chatgpt.zip}")"
rm -f "$out"
git ls-files plugin.json mcp.json assets "${CHATGPT_REVIEWED_SKILLS[@]/#/skills/}" | zip -q "$out" -@
unzip -l "$out" | tail -1
echo "$out"
