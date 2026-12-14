# Home

## Objetivo
- Primária: levar o visitante a escolher um caminho (Cultura, Tecnologia, Blog/Contato).
- Secundária: apresentar Kaê em uma frase e abrir contato.

## Público
Quem chega pelo link direto, bio de rede social ou busca por nome. Não sabe ainda qual faceta quer ver.

## Seções (na ordem)

| # | seção | função | conteúdo | componente |
|---|---|---|---|---|
| 1 | banner | identidade + convite + rotas | título "Ooie!", parágrafo, CTAs | `page-banner` (major) |
| 2 | portfolio | bifurcação por interesse | 6 tiles com imagem, título, frase | `tiles` |
| 3 | mini bio | contexto humano + credibilidade | parágrafo + link "Saiba mais" | seção texto + botão |
| 4 | contact | conversão | form + dados diretos | `form`, `contact-method` |
| 5 | footer | fechamento | redes + crédito | `footer` |

## Tiles (conteúdo atual)

1. Cultura — `cultura.html` — imagem marcha trans (crédito: Manu Komiyama / KPROD)
2. Tecnologia — `tech.html` — imagem unsplash
3. Blog — `blog.html` — imagem viagem Granada
4. Trans no Flow — `cultura.html#tnf` — homenagem Alanys
5. Transpor — `cultura.html#transpor` — cartaz Liniker
6. Mandacaru — `cultura.html#ballroom` — foto casa

## Componentes permitidos
`page-banner`, `tiles`, `button`, `form`, `contact-method`, `footer`, `header-menu`.

## Prioridade responsiva
- Banner: mantém headline e 2 CTAs; texto encurta, não some.
- Tiles: 40/60 → 50/50 → 100% (já no CSS).
- Bio: imagem não entra aqui hoje (só texto) — ok.
- Contato: form e dados empilham.

## Lacunas

| lacuna | impacto | responsável |
|---|---|---|
| A05: `alt=""` nos 6 tiles | acessibilidade | frontend |
| A09: banner com `style=` inline | token/consistência | frontend (F3 impl.) |
| A11: form `action="#"` | conversão quebrada | decisão de produto |
| Imagens de tile sem proporção/peso normalizado | composição (A06/A08) | frontend |
| Crédito da foto da marcha some fora do HTML visível | atribuição | conteúdo |

## Critérios de aceite
- Um único `h1` ("Ooie!" / identidade).
- Cada tile tem nome acessível e destino real.
- Os 2 CTAs do banner são distinguíveis (um navega para seção, outro para contato).
- Nenhum `style=` inline; nenhum hex literal fora de token.
- Form declara estado de erro ou é substituído por canal real.
