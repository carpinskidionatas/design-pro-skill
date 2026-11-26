# Direção estética

Adaptado e traduzido da skill `frontend-design` (anthropics/skills, Apache 2.0) e das regras
anti-genérico da `taste-skill` (Leonxlnx, MIT). Veja `LICENSES/` e `NOTICE.md`.

## 1. O assunto define o visual

As escolhas visuais saem do mundo do cliente: o setor, os materiais, o vocabulário, o público.
Um brinquedo para meninas de 8 a 11 anos e um painel para analistas financeiros não podem ter a
mesma cara. Use o conteúdo real do briefing em toda a página.

| Tipo de projeto | O que lidera a página |
|---|---|
| Software, SaaS, IA, dev-tool | A interface real do produto (em HTML vivo, numa moldura), mostrando o que ela faz de verdade. Nunca um "dashboard genérico". |
| Produto físico | Fotos grandes do produto, uma vista diferente por seção. |
| Serviço (clínica, escritório, agência) | Pessoas, espaço, trabalho feito. |
| Lugar (café, loja, hotel, academia) | Fotografias (muitas), endereço/horário na segunda dobra, sem efeitos tecnológicos. |
| Dashboard / sistema interno | Densidade, hierarquia e legibilidade dos dados. Pouca decoração. |

Efeitos de shader, fundos "tech" e cenas animadas só fazem sentido em páginas de tecnologia,
jogos ou fintech. Nunca num café, padaria ou pousada.

## 2. Princípios

**A primeira dobra (hero).** Abra com o que é mais característico do mundo do cliente, na forma
que melhor serve: título, imagem, animação, demo ao vivo, momento interativo. "Número grande +
rótulo pequeno + stats + acento em gradiente" é o padrão; use só se for mesmo a melhor opção.
O hero diz o que é vendido, para quem, com um fato concreto, e tem a ação principal visível.

**Tipografia carrega a personalidade.** Uma ou duas famílias; se forem duas, bem diferentes.
Escolha fontes de propósito, não as que você usaria em qualquer projeto. Defina uma escala clara
com pesos, larguras e espaçamentos intencionais. Em títulos, use o tratamento tipográfico como
parte ativa do design. Linhas com menos de 80 caracteres; serifas aceitam linhas um pouco maiores
e pedem entrelinha um pouco maior.

Evite estes tratamentos, os sinais mais comuns de página gerada:
- Destacar uma única palavra do título em itálico, negrito ou outra cor.
- Rótulos em CAIXA ALTA espaçada acima de cada título ("eyebrow").
- Rótulos tipográficos desnecessários acima do conteúdo.

**Estrutura visual é informação.** Bordas, numeração, divisores e rótulos devem codificar algo do
conteúdo, não decorar. Marcadores 01 / 02 / 03 só quando o conteúdo é realmente uma sequência.

**Movimento com parcimônia.** Um único momento orquestrado (uma entrada do hero ou uma revelação)
vale mais que efeitos espalhados. Fade-and-slide em cada seção e hover em cada card é o padrão
genérico. Movimento que responde a uma ação da pessoa (abrir, expandir, confirmar) é bem-vindo.
Micro-interações discretas são ótimas: botão que reage ao hover e "afunda" no clique; card com
link sobe ~2px; foto dá zoom de 1.02–1.03 dentro da moldura; sublinhado que se desenha. Nada de
tilt 3D, carrossel automático ou abas que trocam sozinhas.

**Uma seção por tela.** Cada seção ocupa uma ou duas telas (1440×900), com o título no topo. Sem
seções meio vazias e sem o título da próxima seção "espiando" no fim da tela.

**Bordas iguais.** Todo conteúdo alinhado às mesmas margens esquerda e direita (um container
único). Nada sobrando para um lado; nunca rolagem horizontal.

**Um sistema só.** Um estilo de botão primário e um secundário, uma família de card, uma escala
de raio, um estilo de link, no máximo duas caixas aninhadas.

**Imagens sem legenda explicativa.** Créditos de fotos numa única linha no rodapé.

**Ícones reais.** Use os ícones verdadeiros das ferramentas/marcas citadas; nunca desenhe um
logo parecido. Para ícones de interface use um único conjunto (lucide-react).

## 3. Padrões de IA (calibração)

O design gerado por IA hoje se agrupa em alguns looks. Todos são legítimos para algum briefing,
mas são **padrões, não escolhas**, e aparecem seja qual for o assunto:

1. Fundo creme quente (~#F4F1EA) com serifa de alto contraste e acento terracota (~#D97757).
2. Fundo quase preto com um único acento verde-ácido ou vermelhão.
3. Layout de jornal: filetes finos, raio zero, colunas densas.
4. O kit SaaS: tudo em cards arredondados idênticos, um raio só para tudo, a mesma sombra cinza
   suave (rgba(0,0,0,.1)) e gradientes como decoração.
5. Acessórios de template: eyebrow em CAIXA ALTA acima de cada título; metadados com ponto médio
   ("A · B · C"); "PALAVRA — fragmento" com travessão; preto tingido (#0B0B0B, #111) no lugar do
   preto; monoespaçada para rótulos pequenos; "→" no fim de cada link e botão.
6. Roxo/violeta/lavanda como cor da marca, em gradientes ou brilhos.
7. Faixa de 3–4 números grandes com rótulos de uma palavra embaixo do hero.

Onde o briefing define a direção visual, siga exatamente (mesmo que peça um desses looks). Onde
ele deixa livre, não gaste essa liberdade com um padrão.

## 4. Contenção e autocrítica

Gaste a ousadia num lugar só. Um elemento é o memorável; o resto fica quieto e disciplinado.
Corte toda decoração que não serve ao briefing. Critique enquanto constrói, com prints. Antes de
entregar, tire um acessório.

No CSS, cuidado com especificidade: é fácil criar classes que se anulam (ex.: `.section` e `.cta`
brigando por padding entre seções). Com Tailwind, prefira utilitários e evite CSS global solto.

## 5. Escrita

Palavras existem no design para facilitar entender e usar. São conteúdo, não decoração.

- Escreva do ponto de vista do usuário, em linguagem simples. A pessoa "gerencia notificações",
  não "configura webhooks".
- Voz ativa. O botão diz exatamente o que acontece: "Salvar alterações", não "Enviar". A ação
  mantém o nome no fluxo inteiro: o botão "Publicar" gera o aviso "Publicado".
- Erros explicam o que aconteceu e como resolver, sem pedir desculpas e sem ser vagos. Tela vazia
  é convite para agir.
- Tom conversacional, verbos simples, sem enrolação. Maiúscula só no início da frase.
- Títulos nomeiam algo concreto (tem um substantivo). Botões: verbo + objeto. No máximo duas
  ações no hero.

**Sinais de texto feito por IA (evite):**
- Palavras-curinga que substituem um fato: revolucionário, inovador, poderoso, robusto,
  perfeito, sem complicação, de ponta, transformador, potencialize, eleve, desbloqueie, jornada,
  ecossistema, "no coração de", "onde X encontra Y", "solução completa".
- Frases prontas: "No mundo acelerado de hoje", "Diga adeus a", "Imagine um mundo onde",
  "Pronto para transformar seu X?", "Junte-se a milhares", "Não é só um X, é um Y".
- Títulos em dois fragmentos ("Doze quartos. Três jeitos de ficar.") repetidos; pares de números
  ("Quatro projetos, quatro problemas"); excesso de "não é X, é Y"; listas de negações
  ("Sem formulários, sem burocracia").
- Palavras de virtude sobre si mesmo: honesto, genuíno, cuidadoso, de verdade, simplesmente.
- Detalhes inventados para parecer específico ("Lote nº 047", "38% menos retrabalho") sem estar no
  briefing.
- Travessões em toda frase, exclamações no corpo do texto, emoji como marcador.
- Resíduos: "Claro!", "[Nome da Empresa]", lorem ipsum, `{{variáveis}}`, asteriscos de markdown.

Sem o fato no briefing, escreva uma frase mais simples em vez de inventar.
