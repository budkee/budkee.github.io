---
name: SCSS Tokens
description: Consome tokens de design no SCSS do Jekyll sem quebrar a API _palette() legada. Use ao escrever ou revisar SCSS, ao substituir hex literal por token ou ao criar estilo de página.
---

# Consumo de token no SCSS

Gerado: `src/assets/sass/_tokens.scss` (mapa `$token` + função `t()`).
Importado por `libs/_vars.scss` via `@import '../tokens';`.

## Uso

```scss
.foo {
  color: t('color.fg.muted');
  background: t('color.bg.raised');
  border-radius: t('size.radius.md');
  transition: color t('motion.duration.fast') ease-in-out;
}
```

`t()` dá `@error` em token inexistente — erro de digitação não passa silencioso.

## API legada

`_palette()`, `_font()`, `_size()` e `_duration()` continuam válidos. Algumas chaves de
`$palette` já derivam de `t()`; as demais estão marcadas `// ! legado` e contadas por
`orphans.mjs`. **Não amplie o legado**: código novo usa `t()`.

## Proibido

- Hex literal, `rgba()` solto, `px` mágico em código novo.
- `style=` inline em página. Caso especial (imagem de banner) usa custom property:
  ```html
  <section class="page-banner" style="--banner-image: url(...)"></section>
  ```
  e o SCSS resolve `background-image: var(--banner-image)`.
- Editar `_tokens.scss` (é gerado) ou `assets/css/tokens.css` (idem).

## Quando o token não existe

Não invente valor. Abra `design-system/requests/NNNN-....md` e use, no máximo, o valor legado
mais próximo até a resposta.

## Verificação

```sh
sass --no-source-map --quiet src/assets/sass/main.scss /tmp/out.css && echo ok
node design-system/scripts/orphans.mjs
```

Depois de substituir um literal por token com **valor idêntico**, o CSS compilado deve permanecer
igual. Se mudou, você trocou valor, não só origem.
