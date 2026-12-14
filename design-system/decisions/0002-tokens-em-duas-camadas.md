# ADR 0002 — Tokens em duas camadas, consumidos pelo SCSS existente

Data: 2026-12-13
Status: aceito

## Contexto

O site compila SCSS via `assets/sass/main.scss` e usa `_palette()`, `_font()`, `_size()` e
`_duration()` em todas as partials. Um design system que exigisse reescrever essas chamadas
quebraria 20 arquivos de uma vez, sem forma barata de provar que nada mudou visualmente.

Ao mesmo tempo, um sistema que só gerasse CSS custom properties ficaria decorativo: o SCSS
continuaria lendo literais.

## Decisão

Duas camadas em JSON (DTCG simplificado):

- `tokens/core.json` — primitivas
- `tokens/semantic.json` — papéis, com alias `{color.cyan.400}`
- `tokens/themes/dark.json` — sobrescreve papéis, nunca primitivas

Um gerador sem dependências (`scripts/build-tokens.mjs`) produz:

- `src/assets/sass/_tokens.scss` — mapa `$token` achatado + função `t()`
- `src/assets/css/tokens.css` — custom properties
- `tokens/resolved.json` — visão achatada para scripts e revisão

O mapa legado `$palette` passa a derivar de `t()` nas chaves que têm equivalente idêntico
(`bg`, `bg-alt`, `fg`, `highlight`, `accent4`). As demais continuam literais, marcadas
`// ! legado`, e são listadas por `scripts/orphans.mjs`.

Local: `assets/sass/_tokens.scss`, não `_sass/`, porque é onde o import relativo de
`libs/_vars.scss` resolve e é a convenção que o repo já usa.

## Consequências

- **Diff visual zero comprovado**: o CSS compilado é idêntico byte a byte (66.232 bytes).
- `t()` falha com `@error` em token inexistente — erro de digitação não passa silencioso.
- A dívida fica visível e contada, em vez de escondida atrás de "depois a gente migra".
- `tokens.css` serve consumidores que não passam pelo SCSS.

## Alternativas rejeitadas

- **Migrar todas as 12 chaves de uma vez.** Mudaria aparência (fg-light, accents) e misturaria
  extração com redesign.
- **Manter `_vars.scss` intocado e só gerar arquivos paralelos.** Nada consumiria os tokens; o
  sistema viraria arquivo morto no primeiro mês.
