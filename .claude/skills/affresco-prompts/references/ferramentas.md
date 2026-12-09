# Ferramentas: como encaixar o prompt do Affresco em cada uma

Leia este arquivo sempre que souber em qual ferramenta a Bia vai gerar. O conteúdo do prompt (os campos 0–9, a assinatura e o negativo) é o mesmo em todas. **O que muda é a ordem, o tamanho, como chamar as referências e onde vai o negativo.** Nunca mude a assinatura nem o negativo para "agradar" uma ferramenta.

Fontes (dez/2026): limites e preços do catálogo do Boia (`list_models`); guia oficial do Google Cloud para o Nano Banana; guia de imagem da OpenAI e guias de terceiros para GPT Image 2, Seedream e Seedance (ByteDance não publicou guia oficial do Seedance 2.5). Itens marcados *(terceiros)* vieram de guias não oficiais: se a geração contrariar, vale o que a geração mostrar, e anote aqui.

## Regras que valem para todas

1. **Nenhuma destas quatro tem campo de negativo.** Feche o prompt com `Avoid: ` + o negativo fixo. Nano Banana e GPT Image respondem melhor a frases positivas, então o próprio prompt já descreve o que se quer ("matte chalky pigment", "lifted shadows"); o `Avoid:` é a rede de segurança.
2. **Linguagem natural, não lista de palavras.** "8k, masterpiece, trending" não ajudam e atrapalham. Frases completas.
3. **Dê uma função a cada referência anexada.** Nunca só "use as referências". Para o Affresco, a função das referências de estilo é sempre a mesma: `use the attached style references only for surface, color, brushwork and lighting, not for face or body shape`. Para o sketch: `following the shapes and proportions of the attached sketch`.
4. **Nunca cite filme, estúdio ou artista no prompt** (regra "Referência não é alvo" do SKILL.md).
5. **Teste no modelo barato, finalize no bom.** Mesmo prompt, mesmas referências: só troca o modelo.
6. **Edição de imagem:** diga só o que muda e feche com `Change nothing else.`

## Tabela rápida (Boia)

| Ferramenta | Tipo | Referências (máx.) | Formatos úteis | Resolução | Custo aprox. por geração | Teste barato |
|---|---|---|---|---|---|---|
| **Nano Banana Pro** | imagem | 14 imagens | 9:16, 4:5, 16:9, 2:3, 1:1 | até 4K | ~US$ 0,14 | Nano Banana 2 (~US$ 0,10) ou 2 Lite (~US$ 0,03, só 1K) |
| **GPT Image 2** | imagem | 16 imagens | 9:16, 16:9, 2:3, 1:1 (sem 4:5) | até 4K; qualidade low/medium/high | ~US$ 0,09 | mesma, em `low` |
| **Seedream 5.0 Pro** | imagem | 10 imagens | 9:16, 16:9, 2:3, 1:1 (sem 4:5) | até 2K | ~US$ 0,10 | Seedream 5.0 Flash (~US$ 0,02) |
| **Seedance 2.5** | vídeo | 30 imagens, 10 vídeos, 10 áudios | 9:16, 16:9, 1:1 | até 1080p; 4–30 s (padrão 5) | ~US$ 1,17 por 5 s | Seedance 2.5 Draft, 480p (~US$ 0,52) |

Os preços mudam: rode sempre `estimate` no Boia e mostre o valor à Bia antes de gerar.

---

## Nano Banana Pro (imagem)

**É a primeira escolha para as imagens-mestre e imagens-chave**: entende bem instruções longas, segura várias referências e vai até 4K.

- **Ordem** (guia oficial do Google): `[Sujeito] + [Ação] + [Lugar] + [Composição] + [Estilo]`. Para o Affresco: campos 0–7 nessa ordem, depois a assinatura, depois `Avoid:`.
- **Comece com um verbo forte** que diga a operação: "Create…", "Paint…", "Render…". Ex.: `Create a close-up portrait…`.
- **Tamanho:** os exemplos oficiais têm 2 a 4 frases para a cena. A assinatura é longa, e tudo bem: ela é a "folha de estilo".
- **Referências:** sem sintaxe de @; chame pela ordem e pela função, em linguagem natural: `Using image 1 as the structure and pose, and images 2 to 4 only for surface, color, brushwork and lighting…`. No Boia, os elementos `@Af…` são anexados como imagens; escreva a função logo depois de cada um.
- **Cuidado conhecido:** o modelo puxa para imagem limpa e perfeita "de estúdio". Por isso o campo Personagem já pede `slightly asymmetrical`, e a assinatura pede pincelada e grão. Se sair liso, reforce `visible pigment grain` no campo Luz, não mexa na assinatura.
- **Texto na imagem:** entre aspas, com a fonte descrita. (Nos filmes, não há texto: o negativo já tem `text, watermark, logo`.)
- **Edição:** uma mudança por vez, terminando com `Change nothing else.`

## GPT Image 2 (imagem)

**Boa para variações e para peças com texto** (capas, carrossel), porque escreve letras bem.

- **Ordem** (guias da OpenAI e de terceiros): `Cena/fundo → Sujeito → Detalhes importantes → Uso → Restrições`. Para o Affresco: Lugar e Luz primeiro, depois Personagem e Ação, depois Paleta, a assinatura e, por último, `Avoid:`.
- **Linguagem descritiva**, como se explicasse a um pintor. Nada de lista de palavras-chave.
- **Qualidade:** `low` para testar composição; `high` para a versão final. Mesmo prompt.
- **Referências:** até 16. A OpenAI diz que o GPT Image 2 sempre lê as imagens em alta fidelidade. Chame pela ordem: `image 1 is the character sketch; images 2–5 are style references only for surface, color, brushwork and lighting`.
- **Formato:** não tem 4:5. Para feed do Instagram em 4:5, gere em 2:3 ou 3:4 e recorte, ou use Nano Banana.
- **Edição:** separe o que muda do que fica travado: `Change only the headscarf color to faded terracotta. Keep the face, pose, light and brushwork exactly the same.`

## Seedream 5.0 Pro (imagem, ByteDance)

**Boa para testar muito e barato** (Flash) e para manter o mesmo personagem entre imagens, porque é da mesma família do Seedance.

- **Ordem** *(terceiros)*: `Sujeito + lugar + composição + luz + detalhe-chave`. O modelo dá mais peso ao que vem primeiro: **Emoção, Plano e Personagem no começo**, assinatura no fim.
- **Tamanho** *(terceiros)*: rende melhor com a cena em 30 a 100 palavras. Como a assinatura já tem ~90 palavras, **mantenha a parte da cena enxuta** (até ~60 palavras) e não repita na cena o que a assinatura já diz.
- **Sem campo de negativo** *(terceiros)*: `Avoid:` no fim.
- **Referências:** até 10 no Pro (14 no Lite). Chame por `image 1`, `image 2`, na ordem de anexo, com função.
- **Resolução:** o Pro vai só até 2K. Para imagem final grande, use Nano Banana Pro ou faça upscale depois.
- **Edição** *(terceiros)*: `alvo + mudança + o que proteger`.

## Seedance 2.5 (vídeo, ByteDance)

**É o vídeo principal do estúdio.** Gera por elementos, em blocos de 10–15 s escritos em lote (veja `pipeline.md`); planos-chave podem partir de uma imagem-chave aprovada.

- **Ordem** *(terceiros, e coincide com a doc ligada à ByteDance)*: `Sujeito → Ação → Referências → Linha do tempo → Câmera → Áudio`. Depois, a assinatura e `Avoid:`.
- **Referências com @ e com função** (sintaxe do Seedance): `@Image1 is the first frame`, `@Image2 is the character reference`, `@Video1 only for camera movement, do not copy its subject or place`. **Não descreva de novo** o que a referência já mostra: isso puxa o vídeo para longe dela. No Boia, os elementos `@Af…` entram como imagens; diga a função de cada um.
- **Um movimento de câmera e uma lente por plano.** Vocabulário que ele entende: `slow dolly in`, `dolly out`, `pan left/right`, `tilt up/down`, `tracking shot`, `crane up`, `orbit`, `static camera`. Some à lente: `50mm lens look`, `35mm look`.
- **Linha do tempo:** para planos de mais de 5 s, divida em trechos: `[0–2s] … [2–5s] …`. Um gesto claro por trecho. Os blocos do Affresco têm 10–15 s, com planos internos de 3–5 s; 30 s é o limite, não a meta.
- **Áudio:** o Seedance gera som. O Affresco é **sem fala**: escreva `No dialogue. Ambient sound only: <sons do lugar>.` e mantenha `no dialogue, no talking, mouth closed` no `Avoid:`. Se a música vai na edição, acrescente `no music`.
- **Personagens:** até ~8 por cena funcionam *(terceiros)*; para o Affresco, 1 a 3 é o ideal.
- **Custo:** teste no **Seedance 2.5 Draft** (480p, ~metade do preço). Aprovou o movimento? Gere em 1080p com o mesmo prompt.
- **Seedance 2.5 Edit:** para corrigir um vídeo já gerado (até 9 imagens, 4 vídeos de referência), sem regerar tudo.

### Modelo de prompt de vídeo (Seedance 2.5)

```
@Image1 is the first frame. <@Af… e função de cada referência>.
<Sujeito>: <texto fixo do personagem>.
[0–2s] <gesto 1>. [2–5s] <gesto 2>.
Camera: <um movimento>, <uma lente>.
No dialogue. Ambient sound only: <sons do lugar>.
<assinatura de afresco, trocando "horizontal 16:9" se a peça pedir outro formato>
Avoid: <negativo fixo>, no dialogue, no talking, mouth closed
```

## Custos: sempre em reais e créditos do Boia

A Bia prefere ver o custo **em reais e em créditos do Boia**, não em dólar. O `estimate` devolve `brl` e `credits`: mostre esses dois. Referência (09/12/2026, 16:9 2K, 2 variações): GPT Image 2 alta R$3,62 / 12,4 créditos; Nano Banana Pro R$1,66 / 5,7; Seedream 5.0 Pro R$1,16 / 3,9; Seedream 5.0 Flash, 4 variações, ≈ R$0,46. A estimativa do GPT Image 2 e do Seedream Pro é aproximada (`approx: true`) e já saiu até 20% abaixo do cobrado: avise a margem.

O Seedream recusa prompt acima de **3.000 caracteres** (sem cobrar). Mantenha o prompt fechado abaixo de ~2.200.

## Qual escolher

| Preciso de… | Use |
|---|---|
| Personagem, rosto, mãos, folha de personagem | **GPT Image 2 alta** (venceu o teste de 09/12: fiel ao sketch e pele de afresco) |
| Imagem-mestre de cenário ou objeto | Seedream 5.0 Flash para explorar; Nano Banana Pro se precisar de 4K |
| Muitas variações rápidas para escolher | Seedream 5.0 Flash (bom para cenário; fraco para personagem: generaliza o rosto) |
| Capa, carrossel ou peça com texto escrito | GPT Image 2 |
| Bloco de vídeo com os elementos | Seedance 2.5 (teste no Draft) |
| Explorar ideias de visual com prompt vago | Seedream 5.0 Flash |
| Corrigir um vídeo pronto | Seedance 2.5 Edit |
