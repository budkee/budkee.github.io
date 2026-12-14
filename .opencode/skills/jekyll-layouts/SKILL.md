---
name: Jekyll Layouts
description: Cria e refatora layouts, includes e front matter no Jekyll deste repositório sem duplicar o esqueleto HTML. Use ao migrar página para layout, criar include ou corrigir estrutura de página.
---

# Layouts e composição (Jekyll)

Build em `./src`. Não existe `_layouts/default.html` hoje: as seis páginas repetem `<!DOCTYPE>`,
`<head>`, wrapper, header, footer e os mesmos `<script>`. Isso é a dívida A12.

## Alvo

```
src/_layouts/
  default.html   <- html, head, header-menu, footer, scripts
  page.html      <- default + main + banner opcional
  post.html      <- default + article + data
src/_includes/   <- trechos sem <html>/<body>
```

Front matter da página fica só com o que varia:

```yaml
---
layout: page
title: "tecnologia | kaeu"
header_class: "alt"
logo_text: "site"
logo_subtitle: "kaeu"
banner_image: images/luca-bravo-tech-unsplash.jpg
banner_title: Desenvolvedor Web
---
```

## Regras

1. Nenhuma página declara `<!DOCTYPE>`, `<html>`, `<head>` ou `<body>`.
2. Include não contém landmark duplicado nem `<html>`.
3. Conteúdo variável vai por front matter; não por include hardcoded.
4. Caminho de asset absoluto (`/assets/...`) para não quebrar em rota aninhada.
5. `_site/` não é fonte. Nunca editar, nunca commitar.
6. Uma página migrada por vez, comparando o HTML gerado antes/depois.

## Verificação

```sh
sass --no-source-map --quiet src/assets/sass/main.scss /tmp/out.css
grep -rn '<!DOCTYPE' src/*.html          # deve voltar vazio depois da migração
```

Sem Ruby instalado, valide pelo HTML renderizado no `_site` local do Docker (`compose.yml`,
porta 4000) ou compare a estrutura manualmente.

## Cuidado

`src/tech.html` tem alteração não commitada do usuário. Não sobrescreva sem ler.
