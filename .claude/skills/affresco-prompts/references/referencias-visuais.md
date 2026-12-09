# Referências de luz, pincelada, pele e personagem

Fonte: 10 imagens escolhidas pela Bia em 09/12/2026. Ficam no Boia, projeto "Estilo Afresco", em `02 Referências de estilo`, nas pastas **Luz de janela (só consulta)**, **Pincelada e lápis de cor (só consulta)** e **Personagem caricato (só consulta)**. A seção do guia de estética no Notion tem o mesmo nome.

## Regra de uso (importante)

- Estas imagens são **de outros artistas**. Elas **ensinam**, mas **nunca entram como anexo** numa geração do Affresco, porque a IA tende a copiar o quadro, e isso é risco de direito autoral em filme de cliente.
- Delas saem dois produtos nossos: (1) o **vocabulário em inglês** abaixo, usado nos campos Luz, Lugar e Personagem do molde; (2) **elementos próprios**, gerados no estilo afresco e aprovados pela Bia: `@AfLuzJanela`, `@AfRosto` e `@AfMaos` (o `@AfLapis` foi cancelado). Esses, sim, são anexados.
- **Nunca escreva o nome de um artista vivo no prompt.** Descreva o efeito. Os nomes ficam no Notion, para estudo.

## 1. Luz de janela (o sol desenha uma forma)

O que as imagens ensinam:
- O sol entra pela janela e **desenha uma forma** no chão ou na parede: um retângulo quente, recortado pela sombra da cadeira, da esquadria ou das folhas. A forma de luz é parte da composição, não um detalhe.
- O personagem (às vezes pequeno, como o gato) **entra na mancha de luz**: é para lá que o olho vai.
- **Luz quente, sombra fria:** amarelo e dourado na luz; azul acinzentado e lilás nas sombras do tecido branco e da parede. É a sombra colorida do guia, levada ao máximo.
- **Sombra de folhas** recortada na parede (planta perto da janela).
- **Contraluz com brilho:** a janela estoura suave, com halo, e a borda dos objetos brilha.
- **Moldura dentro da moldura:** um quarto iluminado visto por uma porta aberta; o primeiro plano fica em meia-luz, o fundo brilha.

No prompt (campo Luz, e Lugar quando couber):
- `warm late-morning sunlight streaming through the window, casting a bright warm rectangle of light across the wooden floor, long soft shadow of the chair inside the light patch`
- `the character sits inside the pool of sunlight, the rest of the room in soft warm half-light`
- `warm golden light on the wall, cool blue-violet shadows in the white linen` (luz quente, sombra fria)
- `dappled leaf shadows from a potted plant on the sunlit wall`
- `soft backlight from the window with a gentle glow, rim light on edges`
- `seen through an open doorway, the far room glowing with sunlight, foreground in soft half-light`
- `light filtering through window blinds, striped light pattern across the bedsheets`

Pode virar um bloco pronto de Luz. Use-o quando a cena for interior de dia:

```
Warm sunlight streams through the window and paints a bright warm shape on the floor and wall, crossed by the soft shadows of the window frame and furniture; the character is lit inside the light patch; shadows stay cool blue-violet and luminous, never dark.
```

## 2. Pincelada (guache e óleo)

O que as imagens ensinam:
- **Pinceladas curtas e visíveis** que constroem a forma: a luz sobre o lençol é feita de toques de tinta, não de degradê.
- Guache **cheio e fosco**: casa com o pigmento fosco do afresco.
- **Complementar laranja e azul:** madeira e pele quentes contra tecido e sombra azuis.
- **Detalhe pela pincelada, não pela foto:** nenhum fio, poro ou fibra desenhado um a um.

No prompt: `light built from short visible opaque gouache dabs`, `matte gouache brushwork`, `warm orange wood against cool blue fabric and shadow`.

Cuidado: o empaste grosso de óleo (tinta em relevo) **não** é afresco. Pegue a luz, não o relevo.

## 3. Pele mista: afresco, guache e um toque de lápis

O acabamento final é **afresco**, nunca desenho de lápis de cor. Das referências de lápis fica só um detalhe, dentro de uma pele em três camadas (decisão da Bia, 09/12/2026):
1. **Base de afresco:** pigmento fosco absorvido pela cal, pincelada direcional visível.
2. **Guache na luz:** toques pequenos e opacos de guache constroem a luz.
3. **Grão de lápis só na transição** de luz para sombra (bochecha, nariz, pescoço) e no corado das bochechas, feito de hachura.

No prompt (campo Personagem): `skin painted like a fresh fresco: matte pigment in lime plaster, visible directional brush hatching across the cheeks and forehead, light built with small opaque gouache dabs, a soft colored-pencil grain only where light turns to shadow, hatched rosy blush`.

No negativo, quando o modelo puxar para desenho: `colored-pencil drawing look, sketch lines, flat 2D illustration`.

Essa linha **completa** a assinatura, não a substitui. A assinatura continua inteira no fim.

## 4. Personagem caricato e expressivo

O que as imagens ensinam:
- **Caricatura com afeto:** proporções exageradas (olho grande, pescoço fino, nariz redondo, rosto largo), mas sempre simpáticas.
- **O olhar atua:** a direção do olhar e a sobrancelha contam o que o personagem sente.
- **Nariz e bochechas corados**, pele quente.
- **Formas simples**, poucos detalhes, silhueta legível em 2 segundos.
- Um acento de cor marca o personagem (os óculos azuis, o cabelo ruivo).

No prompt: `appealing caricatured proportions`, `expressive eyes that carry the emotion, eyebrows acting`, `rosy nose and cheeks`, `simple readable shapes`, `one signature color accent`.

Isso conversa com a regra "Forma livre, pele fixa": a **forma** vem do sketch da Bia; estas referências mostram o **acabamento** do rosto.

### Linguagem de forma: geométrica, sem arredondar (09/12/2026)

O primeiro teste mostrou o maior risco: a IA **arredonda tudo e faz a média do rosto**, e o personagem vira "animação automática de IA", sem personalidade. A regra:
- **Retas contra curvas.** Formas geométricas claras: mandíbula em linhas retas, queixo marcado (pontudo em V, se o sketch tiver), topo da cabeça levemente achatado, mechas de cabelo grossas com ponta reta. Algumas partes bem redondas (olho, orelha) para contrastar.
- **Mãos quadradas:** palma em bloco, dedos retos e grossos, nós angulosos, planos simplificados. Mão feminina com dedos mais afinados, puxando para o triangular. Quanto suavizar depende do filme e do personagem.
- **Nomeie no prompt cada traço do sketch** (queixo, sobrancelha, sorriso torto, nariz), um por um, e escreva `keep its proportions and its personality, do not round or average them`.
- No negativo: `generic AI animation face, rounded soft generic features, round chin, symmetrical face`.
- Para mãos: `squarish blocky palms, thick straight fingers with squared tips, clear angular knuckles, simplified planes rather than realistic anatomy`; negativo `realistic rounded hands, veins, long thin fingers`.

## Elementos que nascem daqui

| Elemento | De onde vem | Para que serve |
|---|---|---|
| `@AfLuzJanela` | grupo 1 | Interior de dia com mancha de sol, luz quente e sombra fria |
| `@AfRosto` | grupos 2, 3 e 4 | Rosto caricato e geométrico, com a pele mista, no lugar do `@AfPersonagem` |
| `@AfMaos` | grupos 2 e 4 | Mão quadrada com textura pintada |

Todos aprovados e criados no Boia em 09/12/2026. O `@AfLapis` foi cancelado (ver grupo 3). Os prompts usados estão em `fichas.md`, seção "Elementos de estilo novos".
