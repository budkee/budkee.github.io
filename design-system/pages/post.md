# Post

## Objetivo
- Primária: leitura confortável.
- Secundária: voltar ao blog / conhecer mais.

## Público
Quem chegou por link direto ou pela lista do blog.

## Seções (na ordem)

| # | seção | função | conteúdo | componente |
|---|---|---|---|---|
| 1 | header do post | contexto | `h1` título, data, tags | `header.major` |
| 2 | imagem principal | enquadramento (opcional) | `page.image` | `image.main` |
| 3 | conteúdo | leitura | `{{ content }}` markdown | tipografia base |
| 4 | footer | fechamento | redes | `footer` |

## Componentes permitidos
`header-menu`, tipografia (`h1-h6`, `p`, `ul`, `ol`, `blockquote`, `pre`, `code`, `table`, `img`),
`image.main`, `footer`.

## Layout

Usa `_layouts/post.html` (o único layout real hoje). Herda header/footer por include, mas ainda
repete `<!DOCTYPE>/<head>` — entra na migração A12.

## Prioridade responsiva
- Medida de leitura limitada (`inner` 65em).
- Imagens do conteúdo não podem vazar (`max-width: 100%`).
- Blocos de código com scroll horizontal.

## Lacunas

| lacuna | impacto | responsável |
|---|---|---|
| A12: layout repete esqueleto HTML | manutenção | frontend |
| Sem navegação "voltar ao blog" / próximo-anterior | orientação | frontend |
| `page.image` usa `alt="{{ page.title }}"` — aceitável, mas melhor `page.image_alt` | a11y | template |
| Sem data de atualização / tempo de leitura (opcional) | contexto | conteúdo |
| 404 usa layout post mas conteúdo é mínimo | ok por enquanto | — |

## Critérios de aceite
- `h1` = título do post (único).
- Data visível quando existir.
- Imagem principal tem alt.
- Conteúdo markdown renderiza com estilos do sistema (sem CSS novo por post).
- Sem `style=` inline.
