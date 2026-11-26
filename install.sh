#!/usr/bin/env bash
# Instala a skill design-pro no Claude Code.
#   ./install.sh            -> para todos os projetos (~/.claude/skills/design-pro)
#   ./install.sh --project  -> só no projeto atual (./.claude/skills/design-pro)
#   ./install.sh --mcp      -> também instala Playwright MCP, Chrome DevTools MCP e o MCP do shadcn
set -euo pipefail
SRC="$(cd "$(dirname "$0")" && pwd)"
DEST="$HOME/.claude/skills/design-pro"
for a in "$@"; do [ "$a" = "--project" ] && DEST="$PWD/.claude/skills/design-pro"; done

mkdir -p "$(dirname "$DEST")"
if [ -d "$DEST" ]; then echo "Atualizando $DEST"; rm -rf "$DEST"; fi
mkdir -p "$DEST"
cp -r "$SRC"/skills/design-pro/. "$DEST"/ && cp -r "$SRC"/LICENSES "$SRC"/NOTICE.md "$DEST"/
echo "Skill instalada em $DEST"

if printf '%s\n' "$@" | grep -qx -- "--mcp"; then
  if command -v claude >/dev/null; then
    claude mcp add --scope user playwright -- npx @playwright/mcp@latest || true
    claude mcp add --scope user chrome-devtools -- npx chrome-devtools-mcp@latest || true
    echo "MCPs de navegador adicionados. Para o MCP do shadcn, rode dentro do projeto: npx shadcn@latest mcp init --client claude"
  else
    echo "Comando 'claude' não encontrado; instale os MCPs manualmente (veja README.md)."
  fi
fi
command -v python3 >/dev/null || echo "Aviso: python3 não encontrado. O banco de dados ui-ux-pro-max precisa de Python 3."
echo "Reinicie o Claude Code e peça, por exemplo: 'Crie uma landing page para minha clínica usando a skill design-pro'."
