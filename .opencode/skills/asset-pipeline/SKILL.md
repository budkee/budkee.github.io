---
name: Asset Pipeline
description: Normaliza imagens de conteúdo do portfólio (formato, tamanho, proporção e alt). Use ao adicionar, substituir ou reprocessar imagem de projeto, banner ou seção.
---

# Pipeline de imagem

Política completa em `design-system/decisions/0003-politica-de-midia.md`.

## Alvo por slot

| Slot | Proporção | Largura gerada | Formato |
|---|---|---|---|
| `spotlights` (imagem de projeto) | 1.85:1 | 1200px | webp, fallback jpg |
| banner | livre (foto), com scrim | 2000px | webp, fallback jpg |
| tile / capa | 4:3 | 1200px | webp, fallback jpg |

Regra: nunca mais que 2× a largura de render.

## Processar no macOS

```sh
# recorte para a proporção do slot
sips -c 648 1200 imagem.jpg --out tmp.jpg
# largura final
sips -Z 1200 tmp.jpg --out imagem-1200.jpg
# webp (sips não gera webp; use cwebp se disponível)
cwebp -q 82 imagem-1200.jpg -o imagem-1200.webp
```

Sem `cwebp`, entregue jpg otimizado e registre a pendência. Não invente pipeline que o CI não
rode.

## `alt`

- Imagem de projeto: descreve o que a imagem **é** ("Tela do News on Weather com previsão e
  lista de notícias").
- Imagem puramente decorativa e redundante ao texto adjacente: `alt=""` + `aria-hidden` se necessário.
- Nunca `alt` igual ao título da seção.

## Casos deste repositório

| arquivo | pendência |
|---|---|
| `images/projetos/news-on-weather.png` | 1918×913, 381K → webp 1200px, 1.85:1 |
| `images/tech/compassuol.jpg` | âmbar saturado → avaliar tratamento antes de reusar |
| `images/projetos/wild-rydes.jpg` | órfão: usar com alt ou remover |
| `images/tech/duallink.jpg` | ok em proporção; falta alt |

## Verificação

`grep -rn '<img' src/*.html` — nenhum `src=""` e nenhum `alt` ausente em imagem de conteúdo.
`ls -lh` — nenhuma imagem de slot acima de ~150K.
