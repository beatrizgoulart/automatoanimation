# Pipeline de produção (do roteiro à tela)

Fonte: "Affresco Studios: pipeline de produção" no Notion (v1, 09/12/2026), feito a partir do workshop "Animação com IA" e aprovado pela Bia. Página: https://app.notion.com/p/431bd3ce956b81798a67eb175c6e3bfb

**Princípio:** o amador deixa a IA decidir; o Affresco controla as variáveis. Roteiro → elementos → vídeo → pós, e cada etapa fortalece a próxima. Cada etapa só começa depois do ok da Bia. Toda geração paga começa com estimate e custo mostrado.

## As 8 etapas

| # | Etapa | O que você entrega | A Bia aprova |
|---|---|---|---|
| 1 | Roteiro de direção | Roteiro revisado com, por cena: emoção, luz, paleta, plano e lente, ação (um movimento), som. Mais a ficha de direção de arte (`fichas.md`) | roteiro |
| 2 | Decupagem em blocos | Tabela de blocos de 10–15 s com "começa em / termina em" | blocos |
| 3 | Lista de elementos | Personagens (um por figurino), cenários sem personagens (um por hora do dia), objetos-chave, cada um com o @ | lista |
| 4 | Exploração (opcional) | Prompts vagos para o Seedream 5.0 Flash, para a IA sugerir visuais | escolha |
| 5 | Personagens | Ficha v2 (folha 1) → folha de expressões (folha 2) → elemento no Boia (`fichas.md`) | ficha, pelo checklist |
| 6 | Cenários e objetos | Prompts de cenário vazio e de objeto → elementos no Boia | cada um |
| 7 | Vídeo em lote | Um prompt de Seedance 2.5 por bloco, todos de uma vez → Draft 480p → 1080p | bloco a bloco |
| 8 | Pós | Lista de pós: montagem, narração da Bia, trilha, textura de reboco, grão, LUT, legenda, vinheta, capa | filme |

Tudo é registrado na página "Produção: [filme]" do Notion (modelo dentro da página do pipeline): prompts, versões, custos.

## Etapa 1: revisar o roteiro como diretor

Para cada cena, pergunte e escreva a resposta no roteiro:
- **O que a pessoa precisa sentir?** (uma frase)
- **De onde vem a luz?** Hora, direção, temperatura, atmosfera. Padrão: dia, luz quente.
- **Plano e lente:** aberto 35 mm para lugar, close 50 mm f/1.8 para rosto, câmera na altura do personagem pequeno.
- **Qual é o único movimento claro?** Se houver dois, é outra cena.
- **Som:** ambiente e trilha. Sem falas geradas por IA quando houver risco no português.
- Confira com o checklist de direção (`direcao.md`): de dia, cotidiano crível, expressivo, ritmo ágil, virada emocional.

## Etapa 2: blocos

- 10–15 s por bloco (o Seedance 2.5 faz 4–30 s; blocos curtos dão mais controle). Um filme de 60 s com vinheta tem 4 ou 5 blocos.
- O último instante de um bloco é o primeiro do próximo: mesma luz, figurino e posição.
- Escreva os blocos juntos, em lote, para a continuidade.

## Etapa 3: nomes dos @

- Estilo: `@Af…` (só o projeto "Estilo Afresco").
- Filme: prefixo de 3 letras + nome, em CamelCase sem acento: Uma Só História = `Ush` → `@UshRute`, `@UshCampoCevada`, `@UshFio`.
- Figurino diferente = elemento diferente: `@UshMariaNazare`, `@UshMariaEstabulo`.
- Cenário por hora do dia quando a luz muda: `@UshCampoCevadaManha`.
- Só vira elemento o que a Bia aprovou.
- No Boia, um projeto por filme, com as pastas 01 Personagens · 02 Cenários · 03 Objetos · 04 Vídeos · 05 Testes.

## Etapa 6: cenário e objeto

Cenário (sem personagens, para virar elemento):

```
Empty <lugar>, no people, <época e objetos de uso, sinais de vida>. <plano: wide establishing shot, 35mm lens, eye level>. <luz: hora, direção, atmosfera>. Palette: <paleta do filme>. Mood: <duas ou três palavras>. <assinatura de afresco>
Avoid: <negativo>, people, characters
```

Objeto (fundo cinza liso, para virar elemento):

```
Single <objeto>, <material, cor, desgaste>, shown three-quarter view on a plain solid medium-grey background, soft even light from the front-left, soft contact shadow. <assinatura de afresco, com square 1:1>
Avoid: <negativo>, hands, people, text
```

## Etapa 7: vídeo em lote (Seedance 2.5)

Um prompt por bloco, todos entregues juntos. Ordem: sujeito com @ → ação → referências com função → linha do tempo → câmera → som → assinatura → `Avoid:`. Não descreva de novo o que o elemento já mostra.

```
Block <n> of <total> · <filme> · <tempo no filme>
@UshRute is the character reference. @UshCampoCevadaManha is the location reference. Use @AfFormaLuz and @AfPele only for surface, brushwork and lighting.
Continues from block <n-1>: <como termina o bloco anterior>.
[0–4s] <gesto 1, plano e lente>. [4–9s] <gesto 2>. [9–13s] <gesto 3, termina em: estado final>.
Camera: <um movimento por plano>.
No dialogue. Ambient sound only: <sons do lugar>. No music.
<assinatura de afresco>
Avoid: <negativo>, no dialogue, no talking, mouth closed
```

Antes de gerar: estimate do Draft 480p de todos os blocos, custo para a Bia, ok. Aprovou o movimento? Mesmo prompt em 1080p.

## Ajuste com etiquetas (corrigir sem refazer)

Para editar uma imagem ou vídeo já gerado (Nano Banana Pro, GPT Image 2, Seedance 2.5 Edit), use etiquetas, só as necessárias:

```
[Request] <a mudança principal>.
[Composition] <rule of thirds, onde fica o personagem, o que sai do quadro>.
[Lighting] <de onde vem a luz, temperatura, atmosfera>.
[Consistency] Keep the character, costume, face and palette exactly as they are; only change <x>.
[Surface] More visible fresco brushwork: finer hatching on skin and fabric, more lime-plaster grain, matte chalky pigment.
Change nothing else.
```

No Affresco, "mais realismo" nunca é poros, ferrugem ou foto: é **mais pincelada e mais grão de cal**, com luz mais crível.

## Técnicas

- **Exploração com prompt vago** (etapa 4): prompts curtos e abertos no Seedream 5.0 Flash (~US$ 0,02 por imagem) quando a Bia quiser ideias. O que ela escolher vira prompt fechado.
- **Técnica da ponte** (em teste, não é regra): quando o modelo insiste no 3D liso e brilhante, pinte a cena primeiro em 2D como afresco (mesmo prompt, trocando a assinatura por `flat fresco painting on lime plaster`) e depois peça o 3D a partir dela: `Turn image 1 into a stylized 3D animated feature film frame, keeping its painted fresco surface, hatching and colors.` Anote o resultado na página de produção.
- **Referências de plano:** sugira planos de filmes reais para cada cena (Shotdeck é opcional e pago); o moodboard do Canva é para textura e estilo.

## Custo de referência

Teaser do Advento (nov/2026): ~US$ 13,70 (16 imagens, US$ 0,56; 8 testes de vídeo em 480p, US$ 13,10). Nano Banana Pro ~US$ 0,14/imagem; Seedance 2.5 Draft ~US$ 0,52 e 1080p ~US$ 1,17 por geração. Sempre confirme com o estimate.
