# Blog

## Objetivo
- Primária: listar escritos e levar à leitura.
- Secundária: contato.

## Público
Quem quer ler textos pessoais/estudos/devaneios.

## Seções (na ordem)

| # | seção | função | conteúdo | componente |
|---|---|---|---|---|
| 1 | banner | enquadramento | título, descrição, CTA para lista | `page-banner` (major) |
| 2 | lista de posts | navegação por conteúdo | tiles gerados por `site.posts` | `tiles` (data-driven) |
| 3 | contact | contato | form + dados | `form`, `contact-method` |
| 4 | footer | fechamento | redes | `footer` |

## Componentes permitidos
`page-banner`, `tiles`, `form`, `contact-method`, `footer`, `header-menu`.

## Conteúdo dinâmico

```liquid
{% for post in blog_posts limit: 12 %}
  title: post.title
  image: post.image | default 'images/pic01.jpg'
  url: post.url
  excerpt: post.excerpt | strip_html | truncate: 120
{% endfor %}
```

Estado vazio já existe ("Nenhum post publicado ainda") — manter.

## Prioridade responsiva
- Tiles seguem o comportamento padrão.
- Banner com texto mais longo: não cortar em 360px.

## Lacunas

| lacuna | impacto | responsável |
|---|---|---|
| A09: banner inline | sistema | frontend |
| A11: form sem endpoint | conversão | produto |
| Fallback de imagem `images/pic01.jpg` — verificar se existe | quebra visual | frontend |
| `post.image` sem `alt` vindo do front matter do post | a11y | conteúdo/template |
| Título da página "escritos" mas nav diz "Blog" | consistência | conteúdo |

## Critérios de aceite
- Lista renderiza sem post (estado vazio) e com post.
- Cada tile aponta para `post.url`.
- Imagem do post usa `alt` do título (mínimo) ou campo `alt` próprio.
- Sem `style=` inline.
