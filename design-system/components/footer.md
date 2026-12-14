# Footer

## Propósito
Fechamento da página: links sociais e crédito de template.

## Anatomia

```
footer#footer > .inner
  ul.icons > li > a.icon.brands[aria-label] > span.label
  ul.copyright > li
```

## Tokens usados

| papel | uso |
|---|---|
| `color.fg.muted` | texto de copyright (hoje `fg-light` 1.85:1 — **A02**) |
| `color.border.subtle` | separador entre itens |
| `color.fg.default` | ícones (herdado) |
| `color.accent.interactive` | hover de link |

## Estados

| estado | visual | a11y |
|---|---|---|
| link default | ícone em círculo (`.icon.alt`) | `aria-label` no `<a>`, `span.label` escondido visualmente |
| hover | inversão do ícone alt | ok |
| focus-visible | herdado; precisa ser visível | **verificar** |

## Acessibilidade

- Links sociais já têm `aria-label` e `rel="noopener noreferrer"` — bom.
- Texto do copyright com `fg.muted` (7.76:1) em vez de `fg-light` (1.85:1) resolve A02.
- "Design by HTML5 UP" é atribuição de licença (CCA 3.0) — manter.

## Dívida

- A02: trocar `fg-light` por `fg.muted`.
- Considerar `<small>` para copyright (semântica menor, sem efeito visual obrigatório).
