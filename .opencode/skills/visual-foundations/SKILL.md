---
name: Visual Foundations
description: Define e revisa tipografia, espaçamento, elevação, movimento e tratamento de mídia. Use ao estabelecer escala, corrigir ritmo vertical, definir sombra, animação ou política de imagem.
---

# Fundamentos visuais

## Tipografia

- Escala em `rem`, razão 1.25. Base 17px → `1.0625rem`. Nada em `pt`.
- Família única: Source Sans Pro. Pesos 300 (corpo) e 600 (título). Sem terceiro peso.
- `line-height`: 1.65 no corpo, 1.1–1.2 em título grande.
- Medida de leitura: `size.measure.inner` (65em). Texto corrido não passa disso.
- Título curto pode usar `letter-spacing` 0.25em; corpo usa 0.025em.
- Zoom é requisito: `user-scalable=no` é proibido.

## Espaçamento

Escala 0.5 / 1 / 2 / 4em. Ritmo vertical entre seções vem de um degrau da escala, nunca de
valor arbitrário. Se falta um degrau, o problema é a escala, não o layout.

## Cor

Papéis em `principles.md`. Ao propor combinação nova, medir antes de escrever:

```sh
node design-system/scripts/contrast.mjs
```

## Movimento

- 0.2s para cor/borda/foco; 0.35s para painel. Easing padrão `ease-in-out`.
- `@media (prefers-reduced-motion: reduce)` zera transição. Sem exceção.
- Nada pisca. Nada anima em loop com mais de um elemento simultâneo.

## Mídia

Regra completa em `decisions/0003-politica-de-midia.md`. Resumo operacional:

| Situação | Tratamento |
|---|---|
| screenshot de UI clara sobre navy | moldura 1px `border.subtle` + fundo `bg.raised`; sem moldura, não entra |
| imagem de marca saturada | bloco de cor assumido, com areia como contraponto na seção, ou duotone navy/areia |
| texto sobre foto | `color.overlay.scrim` obrigatório; medir contraste na pior região |
| qualquer imagem de slot | proporção 1.85:1, `object-fit: cover` |

## Checklist

- [ ] Escala veio de token, não de olho
- [ ] Nenhum tamanho em `pt`
- [ ] Contraste medido para todo par novo
- [ ] `prefers-reduced-motion` coberto
- [ ] Imagem tem proporção de slot e tratamento definido
