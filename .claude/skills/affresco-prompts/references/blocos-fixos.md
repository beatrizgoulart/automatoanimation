# Blocos fixos (copiar sem alterar)

Fonte: guia de estética v5.2, seção 6. Estes dois blocos são a parte do prompt que **nunca muda**, em nenhum filme. Copie exatamente como está, sem traduzir, resumir ou reordenar.

## Assinatura de afresco (vai no fim de todo prompt)

```
stylized 3D animated feature film, sculpted forms following the character's own shape language, appealing expressive characters, physically realistic cinematic lighting with soft bounce light and atmospheric depth, every surface hand-painted like a freshly made buon fresco on lime plaster: matte chalky pigment soaked into fine plaster grain, fine directional hatching brushstrokes modeling skin and fabric, broad mottled wash strokes on walls and sky, soft broken edges, no outlines, lifted shadows never pure black, brightest highlights in warm lime white, freshly painted not aged, vertical 9:16
```

## Negativo (campo negativo, ou no fim com "Avoid:" se a ferramenta não tiver campo negativo)

```
glossy plastic, shiny skin, smooth CG render, neon colors, oversaturated, HDR, harsh contrast, dark, gloomy, washed out, pale colors, pure black shadows, black outlines, cracked or aged fresco, weathered, ruins, sepia, pixel art, voxel, low poly, photorealistic, generic AI look, perfect symmetrical face, heavy bokeh, lens flare, text, watermark, logo
```

Filme sem falas, somar ao negativo:

```
no dialogue, no talking, mouth closed
```

## Ferramentas sem campo negativo

Nano Banana, GPT Image e a maioria dos modelos de vídeo não têm campo negativo. Nesses casos, acrescente ao fim do prompt: `Avoid: ` seguido do negativo. Diga à Bia qual forma você usou.

## A única troca permitida

O formato `vertical 9:16` no fim da assinatura pode virar outro (`horizontal 16:9`, `square 1:1`, `poster 2:3`) quando a peça pedir, como capas e thumbnails. Qualquer outra mudança nestes blocos é mudança no guia do estúdio: proponha à Bia em vez de aplicar num prompt solto.

## Referências @ no Boia (projeto "Estilo Afresco")

Sempre começam com `@Af`:
- Em teste: `@AfSuperficie`, `@AfTextura`, `@AfFormaLuz`, `@AfPele`, `@AfManha`, `@AfPersonagem`
- `@AfFormaLuz` é feita **só com imagens do Robô Selvagem**: é o acabamento que a Bia mais quer (pele, roupa e cenário pintados). Arcane fica numa pasta de apoio, fora do elemento, e só entra quando a cena pedir.
- Depois de aprovadas: `@AfRosto`, `@AfMaos`, `@AfParede`, `@AfLimao` e `@AfFolhaEstilo` (as quatro juntas)

Anexe sempre: o sketch da Bia (para personagens), a folha de estilo Affresco e a ficha do personagem.
