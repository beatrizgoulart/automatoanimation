# Fichas e imagens-mestre

Fonte: guia de estética v6, seções 4 e 5.

## Ficha de direção de arte (uma por filme, antes de gerar qualquer imagem)

1. **Emoção:** o que a pessoa precisa sentir ao terminar?
2. **Hora do dia e luz:** de onde vem a luz, temperatura, direção, atmosfera (névoa, poeira, vapor, chuva).
3. **Paleta do filme:** 5 a 7 cores com hex, mais o acento. Escreva também a versão em inglês que vai no campo `Palette:`.
4. **Ambientação:** lugar, época, objetos de uso real, sinais de vida no fundo.
5. **Figurino de cada personagem:** peças, tecidos, cores dentro da paleta, desgaste, o que o figurino conta.
6. **Referências:** filmes, pinturas e fotos para luz e figurino.
7. **O limão escondido:** onde ele aparece.

Quando montar uma ficha nova, entregue também a **linha `Palette:` pronta**, para ser colada igual em todos os prompts do filme.

## Ficha de personagem v2 (character sheet, 09/12)

- Parte do **sketch da Bia** → a IA gera a versão 3D em afresco. O sketch é a base de todo personagem e define a forma (redonda, quadrada, triangular ou mistura). A forma é livre entre filmes; a pele de afresco é sempre a mesma.
- **Folha 1, corpo e rosto (5 vistas):** corpo de frente **sem cabeça** (cortado no pescoço, para a IA não inventar um segundo rosto) · corpo de costas · corpo de perfil · close da cabeça de frente · close da cabeça de perfil. É a estrutura que funcionou no teaser do Advento, mais o close de perfil.
- **Folha 2, 6 expressões:** neutro, alegria, tristeza, surpresa, cansaço, ternura, a partir do close aprovado.
- **Fundo cinza liso**, não reboco: a textura do fundo não pode grudar no personagem.
- Uma folha por figurino (figurino novo = elemento novo).
- **Texto fixo de descrição em inglês**, sempre o mesmo, colado em todo prompt.
- **Anexos:** sketch da Bia como `image 1`; @AfPele e @AfFormaLuz só para superfície e luz. Modelo: Nano Banana Pro, 16:9.

Modelo do texto fixo (1 a 2 frases, nesta ordem): nome, idade/tipo, linguagem de forma do corpo e do rosto (redonda, quadrada, angular), pele, cabelo, figurino com tecido e cor da paleta.

> Ruth, a young Moabite woman with warm olive skin, dark braided hair under a faded terracotta headscarf and a simple undyed linen dress

**Folha 1** (preencher; a assinatura vai com `horizontal 16:9`):

```
Character reference sheet, five views of the same character side by side on one wide canvas, plain solid medium-grey studio background, soft even light from the front-left, a soft contact shadow under the feet, no scenery, no text, no labels.
From left to right:
1) Full body, front view, cropped at the neck so the head is out of frame, standing straight, arms relaxed at the sides, feet visible, showing the whole costume.
2) Full body, back view, same pose.
3) Full body, exact side profile facing left, same pose.
4) Head-and-shoulders close-up, front view, neutral relaxed expression, eyes to camera.
5) Head-and-shoulders close-up, exact side profile facing left, same expression.
The character: <texto fixo do personagem>, following the shapes and proportions of image 1. Use the other attached images only for surface, color, brushwork and lighting, not for face or body shape.
Same character, same proportions, same costume and colors in every view; all full-body views share the same scale.
Palette: <linha da paleta do filme>.
<assinatura de afresco, com horizontal 16:9>
Avoid: <negativo>, extra characters, different outfits between views, cropped feet, text, labels.
```

**Folha 2, expressões** (anexar o close aprovado como `image 1`):

```
Expression sheet of the same character as image 1, six head-and-shoulders close-ups in a 3 by 2 grid, all front view at the same size, plain solid medium-grey background, soft even light from the front-left, no text, no labels. Top row: neutral, joy, sadness. Bottom row: surprise, tiredness, tenderness. Acting through the eyes, brows and mouth, never exaggerated grimaces; same face, hair and costume in every panel.
The character: <texto fixo do personagem>.
Palette: <linha da paleta do filme>.
<assinatura de afresco, com horizontal 16:9>
Avoid: <negativo>, different faces between panels, text, labels.
```

## Imagens-mestre (folha de estilo Affresco)

Quatro imagens em paleta neutra (manhã), aprovadas uma vez e anexadas em toda geração. Sem sketch, só prompt e moodboard (exceto o rosto, que usa sketch da Bia). Gerar 4 variações de cada e aprovar pelo checklist. Somar a cada uma a assinatura e, no fim, `Avoid:` com o negativo.

**1. Rosto em close** (com sketch da Bia; anexar @AfPele e @AfSuperficie)
```
Close-up portrait, eye level. A woman in her thirties with warm olive skin, a few freckles, dark hair loosely tied back, a simple undyed linen collar, looking slightly off camera with a quiet, gentle half-smile, as if listening to someone she loves. Face natural and slightly asymmetrical. Plain lime-white plaster wall behind her, softly out of focus. Soft morning window light from the left, gentle warm bounce light on the shadow side, a few dust motes in the air. Palette: lime white, pale ochre, warm sienna skin tones, sage, pale blue-grey shadows. Fine parallel hatching clearly visible on cheek, nose and neck where light turns to shadow.
```

**2. Mãos segurando um tecido** (anexar o manto e o detalhe da Lamentação)
```
Close-up of two adult hands, gently gathering a fold of heavy undyed linen cloth draped over one forearm, fingers pressing softly into the fabric, deep soft folds falling below. The edge of a wooden table and a lime-white wall behind. Soft morning light from the upper left, warm bounce light from the table. Palette: lime white, cream stone, pale ochre, warm sienna skin, a faded terracotta stripe along the cloth edge, blue-grey shadows inside the folds. Fine directional hatching following the curve of every fold and knuckle, like softly painted fresco drapery.
```

**3. Parede e céu** (anexar o reboco e um Piero della Francesca)
```
Wide shot, no people. The sunlit corner of a lime-washed wall with a small arched window and an old wooden shutter painted faded sage green, a terracotta roof edge and a few olive leaves entering the frame. Above, a wide early morning sky, pale lapis blue fading to warm cream at the horizon, with soft broad clouds. Low morning sun from the right raking across the wall, revealing the fine plaster grain, a long soft shadow from the roof edge, light haze in the air. Palette: lime white, cream stone, pale ochre, terracotta, sage, pale lapis blue, blue-violet shadows. Broad mottled wash strokes in the sky and on the wall.
```

**4. Limão sobre a mesa** (anexar uma cena do Robô Selvagem e o intonaco)
```
Still life, three-quarter view from slightly above. A single green Brazilian lime with one leaf on its short stem resting on an old wooden kitchen table, beside a round slice of lime showing its juicy pale-green segments like a wheel, and a simple glazed ceramic plate. Lime-white wall behind. Soft morning sunlight from a window on the left, a gentle green bounce of light from the lime onto the wood, long soft shadows. Palette: lime white, cream stone, fresh lime green as the only strong accent, warm sienna wood, sage leaves, blue-grey shadows. Fine hatching modeling the round peel, visible pigment grain on every surface.
```

## Elementos de estilo novos (09/12/2026)

Nascem das referências de luz, pincelada, lápis e personagem (`referencias-visuais.md`). As imagens dos outros artistas **não** são anexadas: anexe só os @Af já aprovados. Gerar no Nano Banana Pro, 16:9, 2K, 4 variações; aprovar pelo checklist; a escolhida vira o elemento. Somar a assinatura e, no fim, `Avoid:` com o negativo. **Só gerar depois da estimativa e do ok da Bia.**

**@AfLuzJanela** (anexar @AfSuperficie e @AfManha)
```
Wide shot, 35mm lens look, no people. A simple lived-in bedroom in late morning: a wooden desk and a chair with a woven straw seat beside a tall window, a bed with a white linen cover, a few books on a shelf, a potted plant near the glass, and a small wooden toy boat on the floor. Warm sunlight streams through the window and paints a bright warm rectangle across the wooden floorboards and up the lime-washed wall, crossed by the long soft shadows of the window frame, the chair legs and the plant leaves; the toy boat sits inside the patch of light; the rest of the room rests in soft warm half-light, with light dust floating in the sunbeam. Warm golden light, cool blue-violet luminous shadows in the white linen, never dark. Palette: lime white, cream stone, warm honey wood, pale ochre, sage leaves, one fresh lime-green accent on the toy boat's sail, blue-violet shadows. Mood: quiet, warm, a little magical.
```

**@AfLapis** (anexar @AfPele e @AfTextura)
```
Close-up portrait, eye level, 50mm lens look at f/1.8. A man in his fifties with a round face, a big soft nose, bushy eyebrows and a short curly grey beard, wearing a faded blue work shirt, looking slightly up and to the side with a curious, kind expression. Appealing caricatured proportions, simple readable shapes. Plain warm cream plaster background. Soft morning window light from the left, warm bounce light on the shadow side. Skin and hair rendered with soft colored-pencil grain and loose directional hatching that follows the form, visible paper and plaster tooth, rosy nose and cheeks built from textured strokes, beard and hair made of strokes that follow each curl. Palette: lime white, warm sienna skin, rosy terracotta, a faded cobalt-blue shirt as the one accent, pale blue-grey shadows. Mood: curious, warm, gentle.
```

**@AfRosto** = a imagem-mestre 1 (rosto em close), agora com o acabamento dessas referências. Use o prompt da imagem-mestre 1 com o sketch do rosto da Bia e acrescente, antes da paleta:
```
Appealing caricatured proportions taken from the sketch: large expressive eyes that carry the emotion, eyebrows acting, a small rounded nose, rosy nose and cheeks built from soft textured colored-pencil strokes, hair drawn with strokes that follow its direction.
```
O `@AfRosto` ocupa o lugar do `@AfPersonagem` que saiu: é a referência de como um rosto do Affresco atua e de que é feito.

## Pós-produção (igual em todo filme)

- A mesma camada fina de textura de reboco por cima de todo vídeo.
- Grão leve de filme.
- Uma LUT por filme, feita a partir da paleta dele.
