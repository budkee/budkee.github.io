# Inventário de auditoria

Extração feita em 13/12/2026 sobre `budkee.github.io` (Jekyll + SCSS).
Classificação: `manter` / `normalizar` / `descartar`.

| ID | Achado | Evidência | Classificação | Status |
|---|---|---|---|---|
| A01 | `accent1..6` definidos; `style1..6` nunca usados em template | `src/assets/sass/libs/_vars.scss`; grep vazio em `src/**/*.html` | descartar 5, promover areia | parcial |
| A02 | `fg-light` (`rgba(244,244,255,.2)`) usado como cor de texto | `layout/_footer.scss:17`, `components/_form.scss:217-232` | normalizar → `color.fg.muted` | parcial |
| A03 | `user-scalable=no` no viewport | head de `index.html`, `tech.html`, etc. | normalizar | aberto |
| A04 | Tamanho de fonte em `pt` (17/14/12/11pt) | `base/_typography.scss` | normalizar → `rem` | aberto |
| A05 | `alt=""` em imagem de conteúdo | `tech.html:73,88,142`; `index.html` | normalizar | aberto |
| A06 | Quatro proporções de imagem no mesmo `spotlights` | `images/tech`, `images/projetos` | normalizar | aberto |
| A07 | `wild-rydes.jpg` órfão (1400×1472, 340K) | não referenciado | descartar | aberto |
| A08 | `news-on-weather.png` 1918×913, 381K (PNG de screenshot) | `images/projetos/` | normalizar → webp | aberto |
| A09 | Banner com `style=` inline (`height:100vh`, `background-image`) | `index.html`, `tech.html` | normalizar → `page-banner` | aberto |
| A10 | `#estudos` aninhado em `#experiencias`, com `img src=""` | `tech.html:101-117` | normalizar | aberto |
| A11 | Form com `action="#"`; CTA "orçamento" não envia | `tech.html:162` | normalizar | aberto |
| A12 | Esqueleto HTML duplicado em 6 páginas | `src/_layouts/` só tem `post.html` | normalizar | aberto |
| A13 | `src/_site` e `.jekyll-metadata` versionados | `git ls-files src/_site` | descartar | feito |
| A14 | `api/frontend` (Bootstrap) fora do deploy, sem referências | 17 arquivos versionados | remover | feito |

## O que foi feito

- **A14** — `git rm -r api` + remoção do disco (117 MB). Nada referenciava; não é publicado.
- **A13** — `src/_site` e `src/.jekyll-metadata` destrackeados; `.gitignore` corrigido.
- **A01 parcial** — `color.sand.400` promovida a `color.accent.cultural`. `accent1/2/3/5/6`
  fora de `core.json`. Os literais continuam em `_vars.scss` como legado marcado, porque removê-los
  agora quebraria `_palette()`; saem na F3.
- **A02 parcial** — `color.fg.muted` criado (7.76:1 sobre canvas). As 6 ocorrências de `fg-light`
  seguem ativas e serão trocadas na F2.

## Comprovação da F1

O CSS compilado de `assets/sass/main.scss` é idêntico byte a byte antes e depois da troca para
tokens (66.232 bytes, `diff` limpo). Extração não muda aparência.
