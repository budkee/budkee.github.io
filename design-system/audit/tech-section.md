# Auditoria: seção de tecnologia

Fonte: `src/tech.html` e as imagens que ele referencia.
Método: dimensões e peso por `sips`; paleta dominante por quantização em buckets de 32 níveis
(80px de largura, 5 cores mais frequentes).

## Inventário de mídia

| Arquivo | Dimensões | Proporção | Peso | Dominante | Leitura |
|---|---|---|---|---|---|
| `images/tech/duallink.jpg` | 1192×644 | 1.85:1 | 95K | `#010210` 54%, `#09132c` 19% | escuro/azulado; não briga com navy |
| `images/tech/compassuol.jpg` | 1192×646 | 1.85:1 | 73K | `#ca9933` 52% | âmbar saturado; briga com a paleta |
| `images/projetos/news-on-weather.png` | 1918×913 | 2.10:1 | 381K | `#fafafb` 63% | branco; estoura sobre navy |
| `images/projetos/wild-rydes.jpg` | 1400×1472 | 0.95:1 | 340K | `#f40a55` 32% | rosa neon; **não referenciado** |

## Achados

1. **Quatro proporções no mesmo componente.** `spotlights` assume uma proporção consistente por
   linha. Hoje varia de 0.95:1 a 2.10:1 — o grid não tem como alinhar. É defeito de composição.
2. **Quatro temperaturas.** Quase-preto, âmbar, branco e rosa na mesma coluna. O `duallink` só
   funciona por ser escuro o bastante para não competir; não é aderência ao sistema.
3. **Screenshot clara sem tratamento.** `news-on-weather.png` é 63% branco — vira retângulo
   luminoso no meio do navy.
4. **Peso.** 381K em PNG de screenshot de UI é o pior caso de compressão. `wild-rydes.jpg` é órfão.
5. **`alt=""` nas quatro**, inclusive nas que são conteúdo de projeto.

## Política de mídia (proposta para `components/spotlights.md`)

- Proporção do slot: **1.85:1**, recorte por `object-fit: cover`.
- Largura máxima gerada: 2× a largura do slot (≈1200px), formato webp com fallback jpg.
- Screenshot de UI clara: moldura de 1px `color.border.subtle` + fundo `bg.raised`.
  Sem moldura, não entra.
- Imagem de marca saturada: aceitar como bloco de cor, com areia como contraponto na mesma seção —
  ou aplicar duotone navy/areia.
- `alt` obrigatório e descritivo para imagem de projeto. `alt=""` só quando a imagem repete o texto.

## Pendências

- A07: remover `wild-rydes.jpg` ou usá-lo com alt.
- A08: reprocessar `news-on-weather.png` para webp ~1200px.
- A06: recortar as quatro para 1.85:1.
- A05: escrever alt das quatro.
