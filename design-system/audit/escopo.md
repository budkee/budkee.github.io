# Escopo

## Dentro

- O site `budkee.github.io`: Jekyll + Liquid + SCSS, build em `./src`, deploy em `./src/_site`.
- Tokens, componentes, especificações de página, acessibilidade e política de mídia.

## Fora, e por quê

### `api/` — removido

Era um mini-app separado: `api/frontend` (webpack + Bootstrap 5, `styles.css` de 11.915 linhas e
184 cores) e `api/backend` (Flask stub com 2 rotas devolvendo JSON).

Motivo da remoção:

- O workflow roda `jekyll build` em `./src` e publica `./src/_site`. `api/` **nunca é publicado**.
- Nenhuma referência no repo (yml, conf, md, html, json).
- `compose.yml` sobe só `jekyll_server` + `nginx`.
- `_variaveis.scss` era o default do Bootstrap mais um roxo `#6f42c1` — nenhuma decisão de marca.

Recuperável em `git log -- api` se algum dia for necessário.

### Conteúdo editorial

Texto, imagens e curadoria continuam sendo decisão sua. O sistema define forma, não voz.

### Reescrita de stack

Jekyll fica. O sistema nasce sobre o que existe.

## Dívida aceita

- `fg-light`, `border`, `border-bg` e `accent1/2/3/5/6` continuam literais em `_vars.scss`
  até a F3. Estão marcados com `// ! legado` e são listados por `orphans.mjs`.
- O tema claro não existe. `themes/dark.json` existe só para provar o mecanismo.
