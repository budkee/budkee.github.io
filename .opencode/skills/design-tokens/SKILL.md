---
name: Design Tokens
description: Cria, altera e valida tokens DTCG em duas camadas (primitiva e semântica) e regenera as saídas Sass e CSS do design system. Use ao mexer em cor, tipografia, espaçamento, raio, movimento ou tema.
---

# Design tokens

Fonte: `design-system/tokens/*.json`. Gerado: `src/assets/sass/_tokens.scss`,
`src/assets/css/tokens.css`, `design-system/tokens/resolved.json`. Nunca edite os gerados.

## Duas camadas

- `core.json` — primitivas (`color.navy.900`, `font.weight.bold`). Só descrevem.
- `semantic.json` — papéis (`color.bg.canvas`, `color.accent.interactive`). É o que componente usa.
- `themes/*.json` — sobrescrevem **papéis**, nunca primitivas.

Alias: `{ "color.bg.canvas": { "$type": "color", "$value": "{color.navy.900}" } }`.
Alias só aponta para cima: semântico → primitiva. Nunca o contrário, nunca circular.

## Nomenclatura

```
color.<papel>.<variante>      color.accent.interactive
font.family.<nome>            font.family.sans
size.space.<degrau>           size.space.md
motion.duration.<contexto>    motion.duration.fast
```

Papel descreve função, não aparência. `fg.muted` é papel; `gray40` é aparência.

## Workflow

1. Editar o JSON certo. Cor nova exige justificar um papel em `decisions/`.
2. `$type` e `$value` em toda folha. Cor tem `$description`.
3. Se a cor pode aparecer sobre outra, adicionar o par em `tokens/contrast.json`.
4. `node design-system/scripts/build-tokens.mjs`
5. `node design-system/scripts/validate-tokens.mjs`
6. `node design-system/scripts/contrast.mjs`
7. `node design-system/scripts/orphans.mjs`
8. Chamar `design-critic` para reabrir o gate.

## Regras

- Primitiva nova sem papel semântico é erro (`orphans.mjs` reprova).
- Token para uso único é sinal de que o componente precisa de spec, não de token.
- Alterar valor de token existente é mudança de aparência: exige aprovação explícita e PR próprio.
- O hash muda a cada edição e invalida o gate automaticamente. Isso é intencional.

## Proibido

- Hex literal em spec de componente ou de página.
- Editar `_tokens.scss` ou `tokens.css` na mão.
- Criar `accent1..6` de novo. Papel nomeado ou nada.
