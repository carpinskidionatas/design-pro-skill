# shadcn/ui como base de componentes

shadcn/ui não é uma dependência: os componentes são copiados para o projeto (`components/ui/`)
e você pode editá-los. Base: Radix UI (acessibilidade) + Tailwind CSS + `lucide-react` (ícones).
Documentação: https://ui.shadcn.com/docs

## 1. Setup

Projeto novo (escolha um):

```bash
npx create-next-app@latest meu-site --typescript --tailwind --eslint --app
npm create vite@latest meu-site -- --template react-ts   # depois instale o Tailwind conforme a doc do shadcn para Vite
```

Depois, na raiz do projeto:

```bash
npx shadcn@latest init
```

Projeto que já tem `components.json`: **não rode init de novo**. Leia o arquivo para saber o
estilo, o alias (`@/components`), o caminho do CSS e se usa CSS variables.

Adicionar componentes (só os que vai usar):

```bash
npx shadcn@latest add button card input label textarea select dialog sheet dropdown-menu navigation-menu tabs table badge separator sonner form
```

Blocos prontos (dashboards, login, sidebar) existem em https://ui.shadcn.com/blocks e podem ser
adicionados pelo nome, ex.: `npx shadcn@latest add sidebar-07`. Use como esqueleto e
personalize; nunca entregue um bloco sem mudar tokens e conteúdo.

## 2. MCP do shadcn (opcional, recomendado)

Permite ao Claude navegar, buscar e instalar componentes e blocos dos registries:

```bash
npx shadcn@latest mcp init --client claude
```

Reinicie o Claude Code depois. Com ele ativo, peça os componentes pelo MCP em vez de adivinhar a
API.

## 3. Tema: onde a identidade nasce

O tema padrão (neutro/cinza) é o maior sinal de "projeto shadcn genérico". Sempre traduza o
plano de design da Fase 2 para as variáveis do CSS global (`app/globals.css` ou `src/index.css`).
Projetos atuais usam Tailwind v4 com `@theme inline` e cores em OKLCH; projetos antigos usam HSL
em `tailwind.config`. Siga o formato que o projeto já usa.

Mapeamento do plano para os tokens:

| Papel no plano | Variáveis shadcn |
|---|---|
| Fundo da página / texto principal | `--background` / `--foreground` |
| Superfície (cards, popovers) | `--card`, `--card-foreground`, `--popover`, `--popover-foreground` |
| Cor de ação / destaque principal | `--primary`, `--primary-foreground` |
| Ação secundária | `--secondary`, `--secondary-foreground` |
| Áreas apagadas / texto secundário | `--muted`, `--muted-foreground` |
| Hover de itens, realce leve | `--accent`, `--accent-foreground` |
| Erro | `--destructive` |
| Bordas, campos, anel de foco | `--border`, `--input`, `--ring` |
| Gráficos | `--chart-1` … `--chart-5` |
| Sidebar (dashboards) | `--sidebar`, `--sidebar-primary`, … |
| Raio base | `--radius` |

Exemplo (Tailwind v4):

```css
:root {
  --radius: 0.375rem;
  --background: oklch(0.985 0.004 95);
  --foreground: oklch(0.22 0.02 250);
  --primary: oklch(0.52 0.14 160);
  --primary-foreground: oklch(0.99 0 0);
  --muted: oklch(0.95 0.01 95);
  --muted-foreground: oklch(0.48 0.02 250);
  --border: oklch(0.9 0.01 95);
  --ring: oklch(0.52 0.14 160);
  /* ...demais tokens... */
}
.dark { /* versão escura, revisada para contraste */ }
```

Para obter os valores prontos do banco de dados:

```bash
python3 <skill>/ui-ux-pro-max/scripts/search.py "<consulta>" --design-system --tokens css
```

Converta os hex para o formato do projeto e confira o contraste (texto ≥ 4,5:1; texto grande e
ícones ≥ 3:1) em claro **e** escuro.

## 4. Fontes

Next.js: `next/font/google` (ou `next/font/local`), expondo como variável CSS e ligando no
`@theme` (`--font-sans`, `--font-heading`). Vite/HTML: `<link>` do Google Fonts com
`display=swap` ou `@fontsource/<fonte>`. Carregue só os pesos usados.

## 5. Boas práticas

- Classes semânticas sempre: `bg-primary`, `text-muted-foreground`, `border-border`. Nunca hex
  dentro dos componentes.
- Variações por `variant`/`size` (cva) no próprio componente em vez de classes repetidas.
- Use `cn()` para mesclar classes.
- Formulários: `Form` + `react-hook-form` + `zod`, com `FormLabel` visível e `FormMessage` sob o
  campo.
- Avisos: `sonner` (toast) com o mesmo verbo do botão ("Salvo").
- Ícones: `lucide-react`, tamanho consistente (16/20/24) e `aria-hidden` quando decorativos;
  botão só com ícone precisa de `aria-label`.
- Mobile: `Sheet` para o menu; alvos ≥ 44px.
- Dark mode: `next-themes` (Next) ou classe `.dark` no `<html>`.
- Não empilhe `Card` idênticos com a mesma sombra para tudo: varie a composição conforme a
  hierarquia do conteúdo.

Guia específico de shadcn do banco de dados:

```bash
python3 <skill>/ui-ux-pro-max/scripts/search.py "<tema>" --stack shadcn
```
