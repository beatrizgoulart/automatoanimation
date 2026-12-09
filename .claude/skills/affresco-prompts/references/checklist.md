# Checklist de aprovação de quadro

Fonte: guia de estética v6 (seção 8) + guia de direção v1.1 (seção 6). Ao revisar, responda item por item com ✅ / ⚠️ / ❌ e, para cada ⚠️ ou ❌, diga qual trecho do prompt mudar.

## Superfície (estética)

- [ ] Dá para reconhecer o afresco: pigmento fosco, grão de reboco, hachuras na pele?
- [ ] Sem contorno preto, sem plástico, sem ar de envelhecido?
- [ ] A luz é crível, vem de algum lugar e cria atmosfera?
- [ ] As cores estão na paleta do filme e as sombras têm cor?
- [ ] O figurino e a ambientação contam quem é o personagem?
- [ ] O personagem bate com a ficha dele?
- [ ] Dá para entender em 2 segundos, sem som?
- [ ] Funciona parado, como uma pintura?
- [ ] Tem leveza, graça ou ternura?
- [ ] Em interior de dia, a luz desenha uma forma em cena (mancha de sol no chão ou na parede) e o personagem está nela ou perto dela?
- [ ] Luz quente e sombra fria: as sombras do tecido e da parede puxam para o azul e o lilás, sem escurecer?
- [ ] A pele é de afresco (pincelada visível, toques de guache na luz), sem degradê liso e sem cara de desenho de lápis?
- [ ] O personagem manteve a forma do sketch (retas contra curvas, queixo, sobrancelha, sorriso), sem ser arredondado nem virar "rosto genérico de IA"?
- [ ] Mãos com linguagem quadrada e planos simples, não anatomia realista?

## Direção

- [ ] É de dia, ou tem luz suficiente para ver rosto e cor?
- [ ] A luz é quente, natural e vem de algum lugar?
- [ ] A cor está viva, sem ficar pálida nem estourada?
- [ ] Tem brilho e contraste na medida, sem ficar chapada nem escura?
- [ ] O cenário parece um lugar real e vivido?
- [ ] O personagem é expressivo e se reconhece pela silhueta?
- [ ] Nada está sombrio, pesado ou confuso?

(Para roteiro: tem ideia inusitada que fala de algo real? Família, amizade ou criança no centro? Ritmo ágil com virada emocional? Dá risada ou aperta o coração, sem grito e sem sermão?)

## O que evitar

- Look genérico de IA: pele lisa e brilhante, rosto perfeito e simétrico, olhos de vidro.
- 3D liso de plástico, neon, HDR, preto puro, contorno preto.
- Imagem escura, sombria ou lavada, com pouca cor.
- Afresco envelhecido: rachadura, descascado, sépia.
- Pixel art, voxel, low poly, fotorrealismo.
- Humor de grito ou careta; drama de choro exagerado.
- Filhos da Bia retratados (só inspiração, nunca retrato).

## Correções comuns (sintoma → onde mexer)

| Sintoma | Mexer em |
|---|---|
| Pele de plástico / CG liso | Reforçar anexos @AfPele/@AfRosto; gerar no GPT Image 2; conferir se a assinatura foi colada inteira |
| Imagem escura ou sem vida | Campo Luz: dar fonte e direção claras, de dia; tirar "moody", "dramatic" |
| Cor pálida | Campo Paleta: nomear o acento forte; conferir negativo com "washed out, pale colors" |
| Rosto genérico de IA | Campo Personagem: traço caricato e assimetria; anexar sketch da Bia |
| Luz chapada, sem forma | Campo Luz: usar o bloco "luz de janela" de `referencias-visuais.md`; anexar @AfLuzJanela |
| Pele lisa demais, sem traço | Campo Personagem: somar a linha da pele mista de `referencias-visuais.md`; anexar @AfRosto; gerar no GPT Image 2 |
| Personagem arredondado, sem personalidade | Nomear cada traço do sketch; "do not round or average them"; negativo "generic AI animation face, round chin"; GPT Image 2 |
| Luz quente ou fria demais | Campo Luz: "balanced color: gently warm in the light, cool pale blue-grey in the shadows, neither yellow nor grey overall" |
| Cena confusa | Campo Ação: um gesto só; tirar ações extras do fundo |
| Personagem diferente entre quadros | Texto fixo da ficha mudou: voltar ao texto aprovado palavra por palavra |

## O acabamento, pelo moodboard do Canva

O que olhar em cada quadro, página por página do moodboard "Estética 3D em Afresco":
1. **Superfície (Giotto, Fra Angelico, Piero):** cor que parece absorvida pela cal, pigmento mate e calcário, sem contorno preto, sombras claras.
2. **Textura de cal e pincelada:** o grão do intonaco, hachuras finas na pele e no tecido, recém-pintado e nunca envelhecido.
3. **Forma e luz (Robô Selvagem em primeiro lugar; logo depois INK "Croissant Heist" e Project 2nd; Gato de Botas 2 e Arcane só de apoio):** pinceladas que substituem o detalhe fotográfico, luz cinematográfica realista, modelagem 3D esculpida.
4. **Pele e rosto:** pinceladas visíveis que constroem volume, olhos que carregam expressão, transições suaves, nada de plástico.
5. **Paleta e luz da manhã:** luz dourada que revela a textura, sombras quentes e leves.
6. **Luz de janela, pincelada, lápis e personagem caricato (referências de 09/12, no lugar de O Quadro):** o sol desenhando formas no chão e na parede, luz quente com sombra fria, pincelada curta de guache, grão de lápis de cor na pele, olhar que atua. Detalhes em `referencias-visuais.md`.
7. **O que evitar:** contraste duro, afresco rachado, CG brilhante sem textura, neon.

A frase-chave do acabamento: **pinceladas que substituem o detalhe fotográfico.** Se um quadro tem poros, fios de cabelo ou fibras de tecido desenhados um a um, ele está fotográfico demais; o detalhe deve vir da pincelada.
