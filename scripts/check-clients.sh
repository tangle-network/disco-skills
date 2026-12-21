#!/bin/sh
# Run against the clean commit you plan to share. Install only in throwaway client homes.
set -eu
cd "$(dirname "$0")/.."
node scripts/check.mjs
if [ -n "$(git status --porcelain)" ]; then
  echo 'Run from a clean checkout so the install matches the chosen commit.' >&2
  exit 1
fi
command -v codex >/dev/null
command -v claude >/dev/null
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
unset ANTHROPIC_API_KEY CLAUDE_CODE_OAUTH_TOKEN OPENAI_API_KEY GITHUB_TOKEN GH_TOKEN ANTHROPIC_AUTH_TOKEN
export HOME="$tmp/home" CODEX_HOME="$tmp/codex" CLAUDE_CONFIG_DIR="$tmp/claude"
export XDG_CONFIG_HOME="$HOME/.config" XDG_DATA_HOME="$HOME/.local/share"
export DISABLE_AUTOUPDATER=1 CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1
mkdir -p "$HOME" "$CODEX_HOME" "$CLAUDE_CONFIG_DIR" "$tmp/checkout"
git archive --format=tar HEAD > "$tmp/plugin.tar"
tar -xf "$tmp/plugin.tar" -C "$tmp/checkout"
cd "$tmp/checkout"
claude plugin validate --strict .claude-plugin/plugin.json
claude plugin validate --strict .claude-plugin/marketplace.json
claude plugin marketplace add "$PWD"
claude plugin install disco@disco-plugins
codex plugin marketplace add "$PWD" --json >"$tmp/marketplace.json"
codex plugin add disco@disco-plugins --json >"$tmp/added.json"
for client in "$CODEX_HOME" "$CLAUDE_CONFIG_DIR"; do
  # Locate the actual installed reader instead of assuming a particular client's path layout.
  installed=$(find "$client/plugins/cache" -path '*/skills/find-prior-work/scripts/research.mjs' -type f)
  test -f "$installed"
  diff -r skills "$(dirname "$installed")/../.."
  node "$installed" --help
done
echo 'Both installations contain every reviewed skill and supporting file.'
