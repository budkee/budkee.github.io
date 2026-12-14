# Tiles

## Propósito
Grade de navegação por imagem. Cada tile é um destino editorial (página ou âncora).
Usado na home (`#portfolio`) e em `cultura.html` (`#producao-cultural`).

## Anatomia

```
article.tile
  span.image > img          (fonte da imagem; escondido, usado pelo JS)
  header.major
    h3 > a.link             (título + destino)
    p                       (linha de contexto)
  a.link.primary            (overlay de clique, opcional)
```

## Layout

- Grid flex, wrap. Largura alternada 40% / 60% (par 4n-1/4n-2).
- Altura: 40vh, min 23em, max 40em.
- ≤1280px: 50/50, altura 16em max. ≤980px: 100%, altura 16em. ≤480px: 20em fixo.

## Cor e imagem

Hoje o overlay usa `accent1..6` por posição (`nth-child`) com `opacity: 0.85`, que some no hover.
Isso é a causa raiz de A01: 6 cores para 6 posições, sem papel.

**Decisão da spec (requer implementação na F3, não agora):**

| posição/uso | papel |
|---|---|
| tile de cultura / produção / movimento | `color.accent.cultural` (areia) |
| tile de tecnologia / blog / navegação geral | `color.accent.interactive` (ciano) |

Alternância por papel, não por arco-íris. A alternância fica: `odd = ciano`, `even = areia`
— OU por classe explícita `.tile--cultural` / `.tile--interactive`. Preferir classe explícita;
`nth-child` é frágil quando a ordem muda.

Enquanto a F3 não migrar, o SCSS legado de `accent1..6` continua (marcado como legado).

## Tokens usados

| papel | uso |
|---|---|
| `color.accent.interactive` | overlay de tile de navegação |
| `color.accent.cultural` | overlay de tile cultural |
| `color.bg.canvas` a 75% | véu base (`:after`) |
| `color.fg.default` | título e texto |
| `motion.duration.fast` / 0.25s | transform/opacity do tile |
| 0.5s | fade do overlay no hover |

## Estados

| estado | visual | a11y |
|---|---|---|
| default | overlay colorido 85% sobre a imagem | — |
| hover | overlay some (`opacity: 0`), imagem aparece | alvo é o card inteiro via `a.link.primary` |
| focus-visible | anel 2px `accent.interactive` no contorno do tile; overlay permanece visível | obrigatório; foco não pode depender só do link de texto |
| active/is-transitioning | scale 0.95 + blur 0.5em + opacity 0 | classe JS, decorativo |
| disabled | tile sem `href` não deve parecer clicável; sem overlay de hover | remover `<a>` |

## Acessibilidade

- `h3 > a` é o nome acessível do destino. O overlay `a.link.primary` duplica o destino — manter
  um único link ou garantir que o overlay não crie tab stop duplicado.
- Imagem é decorativa quando o título já descreve o destino (`alt=""`). Se a imagem carrega
  sentido (foto de evento), `alt` descreve o evento.
- Foco visível precisa aparecer no card, não só no texto do link.
- Toda a área do tile deve ser clicável (já é).

## Conteúdo

- Título: 1–3 palavras. Subtítulo: uma frase curta, sem ponto final obrigatório.
- Imagem: ratio ~1.85:1, largura 1200px, webp. Ver `decisions/0003`.

## Dívida

- A01: remover `accent1..6` quando a classe explícita entrar.
- A05: `alt=""` em todas as imagens de tile hoje.
- Foco visível inexistente.
- `wild-rydes.jpg` órfão (A07) não é tile, mas está no mesmo diretório de mídia.
