# Fichas e imagens-mestre

Fonte: guia de estética v5.1, seções 4 e 5.

## Ficha de direção de arte (uma por filme, antes de gerar qualquer imagem)

1. **Emoção:** o que a pessoa precisa sentir ao terminar?
2. **Hora do dia e luz:** de onde vem a luz, temperatura, direção, atmosfera (névoa, poeira, vapor, chuva).
3. **Paleta do filme:** 5 a 7 cores com hex, mais o acento. Escreva também a versão em inglês que vai no campo `Palette:`.
4. **Ambientação:** lugar, época, objetos de uso real, sinais de vida no fundo.
5. **Figurino de cada personagem:** peças, tecidos, cores dentro da paleta, desgaste, o que o figurino conta.
6. **Referências:** filmes, pinturas e fotos para luz e figurino.
7. **O limão escondido:** onde ele aparece.

Quando montar uma ficha nova, entregue também a **linha `Palette:` pronta**, para ser colada igual em todos os prompts do filme.

## Ficha de personagem (character sheet)

- Parte do **sketch da Bia** → a IA gera a versão 3D em afresco. O sketch é a base de todo personagem e define a forma (redonda, quadrada, triangular ou mistura). A forma é livre entre filmes; a pele de afresco é sempre a mesma.
- Giro: frente, 3/4, perfil e costas, numa mesma folha.
- 6 expressões: neutro, alegria, tristeza, surpresa, cansaço, ternura.
- Uma folha por figurino.
- **Texto fixo de descrição em inglês**, sempre o mesmo, colado em todo prompt.

Modelo do texto fixo (1 a 2 frases, nesta ordem): nome, idade/tipo, linguagem de forma do corpo e do rosto (redonda, quadrada, angular), pele, cabelo, figurino com tecido e cor da paleta.

> Ruth, a young Moabite woman with warm olive skin, dark braided hair under a faded terracotta headscarf and a simple undyed linen dress

Prompt de folha de personagem (preencher e somar assinatura + negativo, trocando o formato para `horizontal 16:9`):

```
Character turnaround sheet on a plain lime-white plaster background: <texto fixo do personagem>, shown front, three-quarter, profile and back views in a row, full body, same scale, neutral standing pose, plus a row of six head close-ups with expressions: neutral, joy, sadness, surprise, tiredness, tenderness. Even soft morning light from the left. Palette: <linha da paleta do filme>.
```

## Imagens-mestre (folha de estilo Affresco)

Quatro imagens em paleta neutra (manhã), aprovadas uma vez e anexadas em toda geração. Sem sketch, só prompt e moodboard (exceto o rosto, que usa sketch da Bia). Gerar 4 variações de cada e aprovar pelo checklist. Somar a cada uma a assinatura e o negativo.

**1. Rosto em close** (com sketch da Bia; anexar rostos de Arcane e um Giotto)
```
Close-up portrait, eye level. A woman in her thirties with warm olive skin, a few freckles, dark hair loosely tied back, a simple undyed linen collar, looking slightly off camera with a quiet, gentle half-smile, as if listening to someone she loves. Face natural and slightly asymmetrical. Plain lime-white plaster wall behind her, softly out of focus. Soft morning window light from the left, gentle warm bounce light on the shadow side, a few dust motes in the air. Palette: lime white, pale ochre, warm sienna skin tones, sage, pale blue-grey shadows. Fine parallel hatching clearly visible on cheek, nose and neck where light turns to shadow.
```

**2. Mãos segurando um tecido** (anexar o manto e o detalhe da Lamentação)
```
Close-up of two adult hands, gently gathering a fold of heavy undyed linen cloth draped over one forearm, fingers pressing softly into the fabric, deep soft folds falling below. The edge of a wooden table and a lime-white wall behind. Soft morning light from the upper left, warm bounce light from the table. Palette: lime white, cream stone, pale ochre, warm sienna skin, a faded terracotta stripe along the cloth edge, blue-grey shadows inside the folds. Fine directional hatching following the curve of every fold and knuckle, like the draped mantles in Giotto's frescoes.
```

**3. Parede e céu** (anexar o reboco e um Piero della Francesca)
```
Wide shot, no people. The sunlit corner of a lime-washed wall with a small arched window and an old wooden shutter painted faded sage green, a terracotta roof edge and a few olive leaves entering the frame. Above, a wide early morning sky, pale lapis blue fading to warm cream at the horizon, with soft broad clouds. Low morning sun from the right raking across the wall, revealing the fine plaster grain, a long soft shadow from the roof edge, light haze in the air. Palette: lime white, cream stone, pale ochre, terracotta, sage, pale lapis blue, blue-violet shadows. Broad mottled wash strokes in the sky and on the wall.
```

**4. Limão sobre a mesa** (anexar uma cena do Robô Selvagem e o intonaco)
```
Still life, three-quarter view from slightly above. A single green Brazilian lime with one leaf on its short stem resting on an old wooden kitchen table, beside a round slice of lime showing its juicy pale-green segments like a wheel, and a simple glazed ceramic plate. Lime-white wall behind. Soft morning sunlight from a window on the left, a gentle green bounce of light from the lime onto the wood, long soft shadows. Palette: lime white, cream stone, fresh lime green as the only strong accent, warm sienna wood, sage leaves, blue-grey shadows. Fine hatching modeling the round peel, visible pigment grain on every surface.
```

## Pós-produção (igual em todo filme)

- A mesma camada fina de textura de reboco por cima de todo vídeo.
- Grão leve de filme.
- Uma LUT por filme, feita a partir da paleta dele.
