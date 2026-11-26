# Verificação visual: o Claude vê e corrige

"Uma imagem vale mil tokens." Nunca entregue uma interface sem ver a página renderizada.

## 1. Instalar um MCP de navegador (uma vez)

Escolha um ou os dois. Rode no terminal (fora do Claude Code) e reinicie o Claude Code:

```bash
claude mcp add playwright -- npx @playwright/mcp@latest
```

```bash
claude mcp add chrome-devtools -- npx chrome-devtools-mcp@latest
```

Para valer em todos os projetos, acrescente `--scope user` depois de `add`. Confira com
`claude mcp list` ou `/mcp` dentro do Claude Code.

- **Playwright MCP** (Microsoft): navegar, clicar, preencher, redimensionar e tirar prints. Bom
  para testar fluxos e responsividade.
- **Chrome DevTools MCP** (Google): além disso, console, rede e traces de performance (LCP, CLS).
  Bom para depurar e medir velocidade.

Sem nenhum MCP, use o script incluso `scripts/screenshot.mjs` (precisa de Node 18+ e do pacote
`playwright`: `npm i -D playwright && npx playwright install chromium`).

## 2. O loop

1. **Suba a página:** `npm run dev` (anote a URL, ex.: http://localhost:3000). Para HTML puro:
   `npx serve .` ou `python3 -m http.server 8000`. Rode o servidor em segundo plano.
2. **Prints em 4 larguras:** 1440×900, 1024×768, 768×1024, 390×844.
   - Playwright MCP: `browser_navigate` → `browser_resize` → `browser_take_screenshot`
     (`fullPage: true` para a página inteira) → `browser_console_messages`.
   - Chrome DevTools MCP: `navigate_page` → `resize_page` → `take_screenshot` →
     `list_console_messages`; `performance_start_trace` para medir LCP/CLS.
   - Script: `node <skill>/scripts/screenshot.mjs <url> --out .design-pro/shots`.
3. **Olhe cada print** com a `checklist.md` ao lado. Anote os problemas concretos ("na largura de
   390px o título quebra em 5 linhas e empurra o botão para fora da dobra").
4. **Teste o que se move:** passe o mouse em botões e cards (`browser_hover`), abra menu mobile,
   dialogs e dropdowns, envie o formulário vazio para ver os erros, navegue com Tab
   (`browser_press_key` Tab) e confira se o anel de foco aparece.
5. **Modo escuro**, se existir: alterne e tire prints de novo.
6. **Corrija e repita.** No máximo 3 rodadas. Depois disso, relate o que ficou em aberto em vez
   de continuar mexendo.

## 3. O que procurar no console e na rede

- Erros de hidratação (Next.js), 404 de fontes/imagens, avisos de `key` em listas, avisos de
  acessibilidade do Radix (ex.: `DialogContent` sem `DialogTitle`).
- Imagens pesadas (> 300 KB acima da dobra), fontes demais, layout shift ao carregar fontes.

## 4. Boas práticas

- Salve os prints em `.design-pro/shots/` (e coloque essa pasta no `.gitignore`).
- Feche o navegador/servidor ao terminar se tiver aberto processos.
- Não confie só no código: um `grid-cols-3` pode estar perfeito no código e quebrado em 768px.
