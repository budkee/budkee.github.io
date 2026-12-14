# ADR 0001 — Papéis de cor

Data: 2026-12-13
Status: aceito

## Contexto

`_vars.scss` tinha 12 entradas de cor, incluindo 6 `accent` genéricos. Nenhum dos `style1..6` era
usado em template: a paleta descrevia possibilidades, não decisões. A identidade real do site é
navy + branco + ciano, com areia presente mas sem uso.

## Decisão

Três papéis, não uma paleta de opções:

- **superfície** — navy 900 (canvas) e navy 850 (raised)
- **interação** — ciano 400: link, foco, botão, hover, borda ativa
- **identidade** — areia 400: ênfase editorial e marcador cultural; nunca clicável

`accent1/2/3/5/6` foram descartados. `accent4` (areia) promovido a papel.

## Consequências

- Um elemento clicável não pode ser areia. Isso é verificável em revisão, não depende de gosto.
- A paleta deixa de ser um cardápio; um novo matiz exige justificar um papel novo.
- `color.fg.muted` existe como quarto papel de texto e substitui `fg-light`.

## Alternativas rejeitadas

- **Manter 6 accents para variar seções.** Produz inconsistência sem ganho: nenhum template usava.
- **Só ciano como accent.** Perde o registro cultural, que é o que diferencia o site de um portfólio
  genérico de tecnologia.
