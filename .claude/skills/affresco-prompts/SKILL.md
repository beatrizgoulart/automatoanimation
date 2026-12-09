---
name: affresco-prompts
description: 'Escreve prompts fechados e consistentes de imagem e vídeo para o Affresco Studios, no estilo "3D em afresco" (animação 3D de longa com luz realista e superfície pintada como afresco recém-feito). Use sempre que a Bia pedir um prompt, uma cena, um quadro, uma imagem-chave, um plano de vídeo, uma ficha de personagem, uma ficha de direção de arte, uma imagem-mestre ou um teste de estilo para o Affresco, para os filmes do estúdio (ex. "Uma Só História"), para o canal infantil ou para qualquer geração no Boia, no Canva ou em ferramentas como Nano Banana, GPT Image, Midjourney, Seedance, Kling, Runway, Veo ou Higgsfield, mesmo que ela não diga "afresco" nem "Affresco". Use também para revisar ou aprovar um quadro gerado pelo checklist do estúdio, e para levar um filme pelo pipeline de produção: revisar o roteiro como diretor, decupar em blocos, listar os elementos (personagens, cenários, objetos) e escrever os prompts de vídeo em lote.'
---

# Affresco Studios: prompts fechados

O Affresco faz animação 3D de longa-metragem com luz realista de cinema e superfícies pintadas como um afresco recém-feito: pigmento fosco sobre reboco de cal, hachuras finas modelando a forma, nenhum contorno preto. **A paleta muda a cada filme. A pele de afresco nunca muda.**

Esta skill existe para uma coisa: **consistência**. A IA geradora não guarda o estilo sozinha, então todo prompt sai do mesmo molde, com blocos fixos copiados palavra por palavra e só alguns campos que variam. Um prompt "criativo" que reescreve a assinatura com outras palavras quebra a consistência entre os quadros; por isso a regra é preencher o molde, não reinventá-lo.

## Fonte da verdade

Esta skill resume dois guias do Notion da Bia:
- **Affresco Studios: guia de estética** (v6, 09/12/2026): https://app.notion.com/p/42cbd3ce956b8153999eca48d173ac97
- **Affresco Studios: guia de direção** (v1.1, 08/12/2026): https://app.notion.com/p/42dbd3ce956b81829027cdce05b3b3fb
- **Affresco Studios: pipeline de produção** (v1, 09/12/2026): https://app.notion.com/p/431bd3ce956b81798a67eb175c6e3bfb

- **Moodboard "Estética 3D em Afresco"** no Canva (8 páginas, com as imagens de referência na pasta "Affresco – referências"): https://canva.link/k8i61xigvqsu5fh. É a referência visual do acabamento; o resumo dele está em `references/checklist.md`.

Se o conector do Notion estiver disponível e o pedido for algo que vai virar geração de verdade, abra o guia de estética e confira a versão. Se for mais nova que a 6, siga o Notion e avise a Bia que a skill precisa ser atualizada. Quando os dois guias falarem da mesma coisa, o de estética manda na superfície (o afresco) e o de direção manda na luz, no mundo, na roupa e na história.

## Arquivos de referência (leia conforme a necessidade)

- `references/blocos-fixos.md`: a **assinatura de afresco** e o **negativo**, exatamente como devem ser colados. Leia sempre que for escrever um prompt.
- `references/paletas.md`: paleta-base terra, variações por hora do dia, regras de cor. Leia quando o filme ainda não tiver ficha de direção de arte com paleta.
- `references/direcao.md`: fotografia, lentes, direção de arte, figurino, roteiro e a estrutura de 1 minuto. Leia para cenas novas, roteiros e fichas.
- `references/fichas.md`: modelos da ficha de direção de arte e da ficha de personagem, e os prompts das 4 imagens-mestre.
- `references/pipeline.md`: as 8 etapas de um filme (roteiro de direção → blocos → elementos → personagens → cenários → vídeo em lote → pós), os nomes dos @, o prompt de vídeo em lote, o prompt de ajuste com etiquetas e a técnica da ponte. Leia sempre que a Bia trouxer um roteiro, pedir a lista de elementos ou os prompts de um filme inteiro.
- `references/referencias-visuais.md`: o que as referências de **luz de janela, pincelada, pele mista (afresco, guache e um toque de lápis) e personagem caricato** ensinam, a **linguagem de forma geométrica** (não arredondar o sketch, mão quadrada), o vocabulário em inglês para os campos Luz e Personagem, o bloco pronto de luz de janela e a regra de nunca anexar obra de outro artista nem citar artista vivo no prompt. Leia em toda cena de interior de dia, em todo close de rosto e ao revisar pele e luz.
- `references/checklist.md`: checklist de aprovação de quadro e o que evitar. Leia ao revisar uma imagem gerada.
- `references/ferramentas.md`: como encaixar o prompt em **Nano Banana Pro, GPT Image 2, Seedream 5.0 e Seedance 2.5** (ordem, tamanho, referências, onde vai o negativo, custo em reais e créditos do Boia, e modelo barato de teste). Leia sempre que souber em qual ferramenta a Bia vai gerar; se ela não disser, pergunte ou use a tabela "Qual escolher".

## Antes de escrever: o que falta saber

Um prompt fechado precisa de dados fechados. Antes de escrever, confira se você tem:

1. **O filme** e a sua **ficha de direção de arte** (sobretudo a paleta com hex). Sem ficha, proponha uma paleta a partir da hora do dia (`references/paletas.md`) e diga que é provisória.
2. **O personagem** e o **texto fixo da ficha dele**, em inglês. Se já existe, cole igual, sem mudar uma vírgula: é isso que mantém o rosto e a roupa iguais entre os quadros. Se não existe, escreva uma descrição nova e marque como "proposta de texto fixo, aprovar antes de usar".
3. **A emoção** da cena: o que a pessoa precisa sentir.
4. **O tipo de saída:** ficha de personagem, cenário ou objeto (elemento), imagem-chave, ou bloco de vídeo (com os elementos @ ou a imagem-chave aprovada).

Se faltar algo que muda o resultado (por exemplo, a cena não diz quem é o personagem), pergunte de forma curta. Se for detalhe, preencha com o padrão do estúdio (dia, luz quente e natural, cotidiano vivido) e diga o que você assumiu.

## O molde (sempre nesta ordem)

O prompt é escrito em **inglês**, em frases corridas, seguindo os campos abaixo. A explicação para a Bia é em português. **O que mais importa vem primeiro**: o modelo dá mais peso ao começo do prompt (regra do workshop, 09/12).

| # | Campo | Varia? | Como preencher |
|---|---|---|---|
| 0 | Emoção | (não entra no prompt) | Uma linha em português, acima do prompt: o que a pessoa precisa sentir |
| 1 | Personagem | **fixo por personagem** | Texto fixo da ficha (ou o @ do elemento), com o figurino daquela folha. A forma vem do sketch (ver "Forma livre, pele fixa"). Em plano sem personagem, comece pelo Lugar |
| 2 | Ação | varia | **Um** gesto pequeno e cotidiano, **um** movimento claro, legível em 2 segundos |
| 3 | Lugar | varia | Lugar real e vivido, com sinais de vida no fundo (objetos de uso, gente ao longe, um bicho) |
| 4 | Plano e lente | varia | Enquadramento, ângulo e lente: `35mm lens` nos abertos; `50mm lens, f/1.8` nos closes. Câmera na altura do personagem pequeno quando houver criança, bicho ou objeto |
| 5 | Luz | varia dentro da regra | Hora do dia, de onde vem a luz, temperatura, direção, atmosfera (névoa, poeira, vapor). Padrão: dia, luz quente e natural. Interior de dia: a luz desenha uma forma em cena, com sombra fria (bloco "luz de janela" em `references/referencias-visuais.md`) |
| 6 | Paleta | **fixa por filme** | `Palette:` + as cores da ficha do filme, com as sombras coloridas no fim |
| 7 | Emoção no prompt | varia | `Mood:` + duas ou três palavras em inglês |
| 8 | Câmera | só em vídeo | Um movimento simples e com propósito (slow push-in, gentle pan, static) |
| 9 | Assinatura de afresco | **fixa sempre** | Colar o bloco de `references/blocos-fixos.md` sem alterar |
| 10 | Avoid | **fixo sempre** | `Avoid:` + o negativo de `references/blocos-fixos.md`, sem alterar. Nenhuma ferramenta do Boia tem campo negativo. Filme sem fala: `No dialogue, no talking, mouth closed.` antes do `Avoid:` |

A assinatura termina com o formato `horizontal 16:9`, o padrão do estúdio desde 09/12 (filme deitado, como cinema). Só troque se a peça pedir outro (vertical 9:16 para uma peça só de Reels, 4:5 para o feed, 2:3 para capa), e diga que trocou.

## Formato da resposta

Responda sempre com esta estrutura, para a Bia copiar direto:

```
**Cena:** <nome curto> · <filme> · <imagem-chave | vídeo>
**Emoção:** <o que a pessoa precisa sentir>

**Prompt**
<campos 1 a 10 em inglês, num bloco de código só, terminando em Avoid:>

**Anexar:** sketch da Bia · @AfFolhaEstilo (ou as referências @Af disponíveis) · ficha ou @ do personagem · imagem-chave aprovada (se houver)
**O que assumi:** <só se assumiu algo>
```

Se a Bia pedir várias cenas, repita a estrutura por cena e mantenha idênticos, entre elas, o texto do personagem, a paleta, a assinatura e o `Avoid:`. Essa repetição é o objetivo, não um defeito.

## Regras que tornam o prompt "do Affresco"

- **Emoção antes de efeito.** Comece pensando no que a pessoa precisa sentir; a luz, o plano e o gesto servem a isso.
- **De dia, com luz que vem de algum lugar.** Janela, sol baixo, lamparina. Noite só quando a história pedir, e sempre com luz para ver rosto e cor. A Bia rejeita imagem escura, sombria, pesada, lavada ou com pouca cor.
- **Cor viva na medida certa.** Nem pálida, nem neon. Referência: Up, Robô Selvagem, La La Land. Sombras sempre coloridas.
- **Referência não é alvo.** O estilo "3D em afresco" ainda não existe pronto: o Affresco está criando. Robô Selvagem, INK, Project 2nd, Gato de Botas 2 e Arcane são o que chega mais perto, não o que copiar. Por isso, nunca escreva nome de filme, estúdio ou artista no prompt ("in the style of…"). Descreva as qualidades (pincelada, grão de cal, hachura, luz) e deixe as imagens de referência só como apoio de superfície, cor e luz. Se um quadro sair parecendo um frame de outro filme, está errado, mesmo que bonito: a meta é parecer afresco que refresca.
- **O mesmo acabamento em tudo.** Pele, roupa, cabelo, objetos e cenário recebem o mesmo 3D pintado à mão. A referência de finalização é o Robô Selvagem. O afresco não é um filtro só na pele: um tecido, uma parede ou uma árvore precisam mostrar a mesma pincelada.
- **Fosco com vida.** Superfície fosca e calcária, com brilhos pontuais quentes nos olhos, na água, no metal e na janela.
- **Recém-pintado, nunca ruína.** Nada de rachadura, descascado, sépia.
- **Forma livre, pele fixa.** Veja a seção abaixo. O que se repete em todo personagem é o tratamento da superfície, não o formato do rosto ou do corpo.
- **Personagem expressivo**, silhueta reconhecível, roupa do dia a dia com personalidade. Nunca rosto perfeito e simétrico de IA.
- **Cotidiano crível, limpo, não maximalista.** Riqueza de detalhe sim, excesso de estampa não.
- **Filhos da Bia nunca são retratados**: personagens podem ser inspirados neles, nunca retratos.
- **O limão escondido**: quando fizer sentido na cena, sugira (fora do prompt principal, como opção) onde a fatia de limão verde do logo pode aparecer escondida. Ela recebe a luz da cena, mas guarda o verde-limão.

## Forma livre, pele fixa

A Bia varia a forma dos personagens de propósito, e cada história pede uma linguagem de forma diferente. O estúdio **não** tem um tipo de rosto, nariz ou proporção padrão. O que é fixo é **como qualquer forma aparece na tela**: a cor de pigmento fosco, o grão de reboco, as hachuras que modelam o volume, as bordas sem contorno, as sombras coloridas, a luz realista e a nitidez.

Linguagem de forma, para escolher conforme o personagem:
- **Redondo:** fofo, acolhedor, inocente (bebês, bichos, avós, ajudantes).
- **Quadrado:** seguro, firme, confiável, teimoso (pais, protetores, o velho rabugento).
- **Triangular:** perigo, malícia, energia, ambição (vilões, travessos, heróis ágeis). Mesmo o vilão segue a regra do estúdio: pode ser ameaçador, mas nunca sombrio a ponto de escurecer a imagem.

Como isso entra no prompt:
1. **A forma vem do sketch da Bia.** Quando houver sketch anexado, escreva no campo Personagem: `following the shapes and proportions of the attached sketch`. Não descreva um formato de rosto que contradiga o sketch.
2. **Sem sketch**, descreva a forma em palavras de linguagem de forma (`round soft face and body`, `square sturdy jaw and shoulders`, `angular pointed features, triangular silhouette`).
3. **As referências @Af são de superfície, não de forma.** Ao anexá-las, diga na frase: `use the attached style references only for surface, color, brushwork and lighting, not for face or body shape`. Isso evita que a IA copie o rosto da imagem-mestre para todos os personagens.
4. Dentro de **um mesmo filme**, o personagem mantém a forma da ficha dele (consistência de personagem). Entre filmes, a forma é livre.

## Vídeo: por elementos, em blocos

O filme é gerado **por elementos**, não quadro a quadro: personagens, cenários e objetos aprovados viram @ no Boia, e o vídeo sai em blocos de 10–15 s no Seedance 2.5, escritos juntos (em lote) para manter a continuidade. Planos-chave que precisam de composição exata (capa, plano final) partem de uma imagem-chave aprovada. Vídeo nunca nasce só de texto. Detalhes e modelo em `references/pipeline.md`. Em todo bloco:
- mantenha personagem, lugar, luz, paleta, assinatura e `Avoid:` iguais aos dos elementos;
- um gesto claro por trecho da linha do tempo e **um** movimento de câmera por plano;
- quadro horizontal 16:9, com o rosto e a ação no terço central (centro protegido para o recorte 9:16 dos Reels);
- ritmo ágil: planos calmos, mas sempre com um gesto acontecendo.

Para escolher o movimento de câmera pela emoção da cena, use a skill `direcao-de-fotografia` (tabela emoção → câmera e biblioteca de movimentos em inglês). Para a música e o som do plano, use `trilha-sonora`.

## Geração no Boia: custo antes de tudo

Se a Bia pedir para gerar (não só escrever o prompt) pelo conector do Boia, siga a regra do estúdio: rode a estimativa primeiro, mostre o custo por imagem e o total, e **espere o "ok" dela** antes de gerar. Nada pago é gerado sem esse ok. Gere 4 variações por padrão nas imagens-mestre e nos testes, salvo pedido diferente.

## Revisar um quadro gerado

Quando a Bia mostrar uma imagem ou vídeo gerado, avalie pelo `references/checklist.md`: diga o que passa, o que não passa e **qual trecho do prompt mudar** para corrigir (sem mexer na assinatura nem no negativo, a não ser que o problema esteja neles, e aí sugira a mudança para o guia, não só para aquele prompt).

## Exemplo

Pedido: "Faz o prompt da Rute no campo, de Uma Só História."

**Cena:** Rute no campo · Uma Só História · imagem-chave
**Emoção:** esperança discreta, a sensação de ser cuidada sem saber por quem.

**Prompt**
```
Ruth, a young Moabite woman with warm olive skin, dark braided hair under a faded terracotta headscarf and a simple undyed linen dress, gathers barley stalks into the fold of her dress, pausing to wipe her forehead and smile when she finds a full bundle left on the ground. A barley field at early morning, reapers working in the background, a donkey nibbling the stalks, distant stone village. Medium wide shot, low angle, 35mm lens. Low warm sun from the left, long soft shadows, dust in the light. Palette: lime white, pale ochre, golden barley, sage, pale blue sky, blue shadows. Mood: quiet gratitude, a small surprise of kindness. stylized 3D animated feature film, sculpted forms following the character's own shape language, appealing expressive characters, physically realistic cinematic lighting with soft bounce light and atmospheric depth, every surface hand-painted like a freshly made buon fresco on lime plaster: matte chalky pigment soaked into fine plaster grain, fine directional hatching brushstrokes modeling skin and fabric, broad mottled wash strokes on walls and sky, soft broken edges, no outlines, lifted shadows never pure black, brightest highlights in warm lime white, freshly painted not aged, horizontal 16:9. No dialogue, no talking, mouth closed.
Avoid: glossy plastic, shiny skin, smooth CG render, neon colors, oversaturated, HDR, harsh contrast, dark, gloomy, washed out, pale colors, pure black shadows, black outlines, cracked or aged fresco, weathered, ruins, sepia, pixel art, voxel, low poly, photorealistic, generic AI look, perfect symmetrical face, heavy bokeh, lens flare, text, watermark, logo
```

**Anexar:** sketch da Bia da Rute · @AfFolhaEstilo · ficha da Rute
**O limão escondido (opcional):** uma fatia de limão verde na cesta de pão do almoço dos ceifeiros, ao fundo.
