# design-pro: skill de design de sites e sistemas para o Claude Code

Uma skill que junta, num fluxo só:

1. **Estética**: princípios da `frontend-design` (Anthropic) + regras anti-genérico da `taste-skill`.
2. **Banco de dados de design**: estilos, paletas, pares de fontes e regras de UX pesquisáveis
   (`ui-ux-pro-max`, roda offline com Python 3).
3. **shadcn/ui** como base de componentes, com o tema traduzido do plano de design.
4. **Verificação visual**: Playwright MCP ou Chrome DevTools MCP (ou o script incluso) para o
   Claude tirar prints, achar problemas e corrigir sozinho.

## Fluxo

Briefing → sistema de design (banco + plano revisado) → construir com shadcn/ui → prints em
4 larguras e correção (até 3 rodadas) → relatório.

## Instalação

### Opção 1: como plugin (recomendado)

Dentro do Claude Code:

```
/plugin marketplace add carpinskidionatas/design-pro-skill
```

```
/plugin install design-pro@design-pro
```

### Opção 2: script

```bash
git clone https://github.com/carpinskidionatas/design-pro-skill.git
```

```bash
cd design-pro-skill && ./install.sh --mcp
```

`--mcp` também adiciona o Playwright MCP e o Chrome DevTools MCP. Com `--project`, instala só no
projeto atual (`.claude/skills/design-pro`).

### Opção 3: dentro de um projeto (bom para Claude Code na nuvem)

Copie `skills/design-pro/` para `.claude/skills/design-pro/` no seu repositório e faça commit.
Toda sessão desse repositório carrega a skill.

### MCPs de navegador e do shadcn

```bash
claude mcp add --scope user playwright -- npx @playwright/mcp@latest
```

```bash
claude mcp add --scope user chrome-devtools -- npx chrome-devtools-mcp@latest
```

Dentro de cada projeto com shadcn:

```bash
npx shadcn@latest mcp init --client claude
```

### claude.ai / app do Claude

Compacte a pasta `skills/design-pro` em um .zip e envie em Configurações → Capacidades → Skills.
Lá não há MCP de navegador local, então a verificação visual funciona melhor no Claude Code.

## Requisitos

- Python 3 (banco de dados, sem dependências).
- Node 18+ (shadcn, MCPs e o script de prints).
- Só para o script de prints sem MCP: `npm i -D playwright && npx playwright install chromium`.

## Como usar

A skill é ativada sozinha quando você pede algo de interface. Também dá para chamar direto:

> Use a skill design-pro para criar a landing page de uma clínica odontológica em São Paulo.
> Ação principal: agendar avaliação. Público: adultos de 30 a 55 anos.

> Use a design-pro para redesenhar o dashboard em `app/dashboard`. Está com cara de template.

## Estrutura

```
design-pro-skill/
├── .claude-plugin/               # plugin.json + marketplace.json
├── skills/design-pro/
│   ├── SKILL.md                  # o fluxo (o Claude lê primeiro)
│   ├── references/               # estética, shadcn, verificação visual, checklist
│   ├── scripts/screenshot.mjs    # prints + checagens (fallback sem MCP)
│   └── ui-ux-pro-max/            # banco de dados + busca (MIT)
├── LICENSES/  NOTICE.md          # créditos e licenças
└── install.sh
```

Créditos completos em `NOTICE.md`.
