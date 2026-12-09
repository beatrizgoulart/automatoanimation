# Blocos fixos (copiar sem alterar)

Fonte: guia de estética v6, seção 6. Estes dois blocos são a parte do prompt que **nunca muda**, em nenhum filme. Copie exatamente como está, sem traduzir, resumir ou reordenar.

## Assinatura de afresco (vai no fim de todo prompt)

```
stylized 3D animated feature film, sculpted forms following the character's own shape language, appealing expressive characters, physically realistic cinematic lighting with soft bounce light and atmospheric depth, every surface hand-painted like a freshly made buon fresco on lime plaster: matte chalky pigment soaked into fine plaster grain, fine directional hatching brushstrokes modeling skin and fabric, broad mottled wash strokes on walls and sky, soft broken edges, no outlines, lifted shadows never pure black, brightest highlights in warm lime white, freshly painted not aged, horizontal 16:9
```

## Negativo (no fim do prompt, depois de "Avoid:")

```
glossy plastic, shiny skin, smooth CG render, neon colors, oversaturated, HDR, harsh contrast, dark, gloomy, washed out, pale colors, pure black shadows, black outlines, cracked or aged fresco, weathered, ruins, sepia, pixel art, voxel, low poly, photorealistic, generic AI look, perfect symmetrical face, heavy bokeh, lens flare, text, watermark, logo
```

Filme sem falas, somar ao negativo:

```
no dialogue, no talking, mouth closed
```

## Onde vai o negativo

Nenhuma ferramenta do Boia (Nano Banana, GPT Image, Seedream, Seedance) tem campo negativo. O negativo vai sempre no fim do prompt, depois de `Avoid: `. A linha "sem falas" vai antes do `Avoid:`, como frase (`No dialogue, no talking, mouth closed.`), e em vídeo também entra no `Avoid:`.

## A única troca permitida

O formato `horizontal 16:9` no fim da assinatura é o padrão do estúdio (decisão da Bia, 09/12/2026: os filmes do Affresco são deitados, como cinema). Ele pode virar outro (`vertical 9:16` para uma peça só de Reels, `portrait 4:5` para o feed, `square 1:1`, `poster 2:3` para capa) quando a peça pedir. Qualquer outra mudança nestes blocos é mudança no guia do estúdio: proponha à Bia em vez de aplicar num prompt solto.

## Referências @ no Boia (projeto "Estilo Afresco")

Sempre começam com `@Af`:
- Em teste: `@AfSuperficie`, `@AfTextura`, `@AfFormaLuz`, `@AfPele`, `@AfManha` (o `@AfPersonagem` saiu em 09/12: dependia de O Quadro, que a Bia rejeitou na enquete)
- **Ordem de peso do acabamento** (referências de proximidade, não modelos a copiar; o estilo do Affresco está sendo criado): (1) Robô Selvagem; (2) logo em seguida INK "Croissant Heist" e Project 2nd ("StashHat", "golden hour"); (3) apoio: Gato de Botas 2 e Arcane; (4) superfície: afrescos. A Project 2nd é 2D: vale para luz, cor, pincelada e pele, não para o volume.
- `@AfFormaLuz` = 3 imagens do Robô Selvagem + 1 do Croissant Heist + 1 da Project 2nd. `@AfPele` inclui 1 rosto da Project 2nd (sardas, bochechas vivas). Arcane fica numa pasta de apoio, fora dos elementos, e só entra quando a cena pedir.
- Elementos de cada filme: prefixo curto do filme (`@UshRute`, `@UshFio` em Uma Só História). Veja `pipeline.md`.
- **Aprovados em 09/12/2026** (escolhidos pelos favoritos da Bia no Boia):
  - `@AfRosto` (personagem, GPT Image 2): rosto caricato e geométrico tirado do sketch da Bia, com a pele mista de afresco. Referência de **linguagem de forma e de pele**, não de identidade.
  - `@AfMaos` (personagem, GPT Image 2): mão quadrada, palma em bloco, dedos retos, textura pintada. Mão feminina pede dedos mais afinados, puxando para o triangular.
  - `@AfParede` (local): parede de cal e céu pincelado, luz quente e sombra fria.
  - `@AfLimao` (adereço): limão verde em madeira pintada, luz de janela.
  - `@AfLuzJanela` (local): retângulos de sol na parede e no chão. Escolhidas só imagens **sem reflexo de prisma**.
- O `@AfLapis` **saiu** (09/12): o acabamento final é afresco, não lápis de cor. O grão de lápis virou só um detalhe dentro da pele mista (ver `referencias-visuais.md`).
- As imagens de outros artistas que inspiraram esses elementos ficam em pastas "só consulta" e nunca são anexadas.
- `@AfFolhaEstilo` (09/12/2026): os elementos aprovados numa folha só, 16:9, montada a partir das imagens aprovadas (sem gerar). Pasta `01 Folha de estilo`. Anexe em toda geração como referência de acabamento, pele, luz e paleta.

Anexe sempre: o sketch da Bia (para personagens), a folha de estilo Affresco e a ficha do personagem.
