# Page banner

## Propósito
Abertura de página com imagem, título e ações. Substitui o banner atual, que depende de
`style="background-image: ...; height: 100vh"` inline (A09).

## Anatomia

```
<section class="page-banner" style="--banner-image: url('...')">
  <div class="inner">
    <header class="major">
      <p class="eyebrow">opcional</p>
      <h1>...</h1>
    </header>
    <div class="content">
      <p>...</p>
      <ul class="actions">...</ul>
    </div>
  </div>
</section>
```

## API

| atributo/classe | efeito |
|---|---|
| `--banner-image` | URL da imagem (único valor inline permitido) |
| `.major` | banner de página de entrada (mais alto) |
| `data-position="center 25%"` | posição focal da imagem (opcional) |

Sem `style1..6`. A cor do banner não varia por classe de accent.

## Tokens usados

| papel | uso |
|---|---|
| `color.bg.canvas` | fallback e base do scrim |
| `color.overlay.scrim` | camada sobre a imagem para garantir contraste do texto |
| `color.fg.default` | título e texto |
| `color.accent.interactive` | botões dentro do banner |
| `motion.duration.banner` | fade-in de entrada |
| `size.measure.inner` | largura do conteúdo |

## Contraste sobre imagem

É o risco principal deste componente. Texto branco sobre foto sem scrim falha em fotos claras.

Regra: o banner **sempre** renderiza `::before`/`::after` com `color.overlay.scrim` sobre a
imagem, antes do conteúdo. O texto não depende da foto ser escura "por sorte".
Contraste medido contra a pior região da imagem usada; se a imagem for muito clara, aumentar a
opacidade do scrim, não clarear o texto.

## Estados

| estado | visual | a11y |
|---|---|---|
| default | imagem + scrim + conteúdo | `h1` presente |
| preload (`body.is-preload`) | opacidade 0 / blur, depois revela | animação decorativa |
| sem imagem | fallback `bg.canvas` sólido | sem regressão |
| reduced-motion | revela sem blur/translate | `prefers-reduced-motion` |

## Responsivo

- Desktop: min-height 30em, max-height 50em.
- ≤736px: altura auto, padding reduzido, conteúdo empilha.
- `background-attachment: scroll` em ≤1280px (já existe; evita jank mobile).

## Acessibilidade

- `h1` único na página.
- Não usar `height: 100vh` fixo sem considerar conteúdo que transborda em zoom 200%.
- Imagem de banner é de fundo (decorativa no sentido de CSS background); o significado precisa
  estar no texto. Se a imagem for informativa, usar `<img>` com `alt`.

## Dívida

- A09: todas as páginas usam `style=` inline hoje.
- A03: viewport com `user-scalable=no` está no `<head>`, não no banner, mas afeta a página inteira.
- `banner.jpg` hardcoded no SCSS como fallback genérico — revisar.
