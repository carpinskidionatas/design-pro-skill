# Checklist final (olhe os prints com esta lista)

## Primeira dobra
- [ ] Diz o que é vendido/oferecido, para quem, com um fato concreto.
- [ ] A ação principal está visível sem rolar, em todas as larguras.
- [ ] O hero ocupa a tela sozinho; nada da próxima seção "espiando".

## Identidade (não parece template)
- [ ] O tema do shadcn foi personalizado (cores, raio, fontes); não é o cinza padrão.
- [ ] Nenhum dos "padrões de IA" de `estetica.md` §3 aparece sem o briefing pedir.
- [ ] Existe UM elemento memorável; o resto é disciplinado.
- [ ] A tipografia tem escala clara e no máximo duas famílias.
- [ ] Sem roxo/violeta "de enfeite", sem gradiente decorativo sem motivo.

## Layout
- [ ] Margens esquerda/direita iguais; tudo no mesmo container.
- [ ] Cada seção tem 1–2 telas de altura, título no topo, sem áreas meio vazias.
- [ ] Sem rolagem horizontal em nenhuma largura (inclusive 320px).
- [ ] Em 390px: uma coluna, botões largos, menu em tela cheia/Sheet, nada sobreposto.
- [ ] Linhas de texto com menos de ~80 caracteres.

## Um sistema só
- [ ] Um botão primário e um secundário; um estilo de card; uma escala de raio; um estilo de link.
- [ ] Cores via tokens; nenhum hex solto em componentes.
- [ ] Um conjunto de ícones, tamanhos consistentes; nenhum emoji como ícone.

## Movimento
- [ ] Botões, links e cards clicáveis respondem ao hover/clique.
- [ ] No máximo um momento animado orquestrado; nada de fade em cada seção ao rolar.
- [ ] `prefers-reduced-motion` desliga animações sem esconder conteúdo.

## Acessibilidade
- [ ] Contraste AA (texto 4,5:1; texto grande/ícones 3:1), no claro e no escuro.
- [ ] Tab percorre tudo em ordem lógica, com anel de foco visível.
- [ ] Botões só de ícone têm `aria-label`; imagens têm `alt`; campos têm label visível.
- [ ] Títulos em ordem (h1 → h2 → h3), um único h1, `lang` correto no `<html>`.
- [ ] Alvos de toque ≥ 44px.

## Texto
- [ ] Sem lorem ipsum, placeholders, "[Nome]", números ou depoimentos inventados.
- [ ] Botões com verbo + objeto; erros dizem como resolver.
- [ ] Nenhuma palavra-curinga ou frase pronta da lista de `estetica.md` §5.

## Técnica
- [ ] Console sem erros; nenhuma imagem/fonte com 404.
- [ ] Imagens otimizadas (WebP/AVIF, `next/image` ou `loading="lazy"` abaixo da dobra).
- [ ] Sem layout shift visível ao carregar.
- [ ] `<title>`, meta description e favicon definidos.

## Por fim
- [ ] Ao lado de um site profissional do mesmo setor, o resultado parece de uma empresa de verdade.
- [ ] Um acessório foi tirado.
