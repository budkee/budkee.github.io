# 0_budkee.github.io — Site Pessoal e Blog

> Site pessoal e blog de Kaê de Oliveira Budke em Jekyll, com deploy automático no GitHub Pages, ambiente local em Docker (Jekyll + nginx) e gates de qualidade de design tokens e imagens.

**Status:** `ativo` · **Domínio/cliente:** presença pessoal / portfólio (`https://budkee.github.io`) · **Herança:** mãe `Desenvolvimento` → `0_hub`

## O que é / Para que serve

Site estático construído com **Jekyll** (código em `src/`), servindo páginas institucionais pessoais (`index`, `sobre`, `tech`, `cultura`), blog (`blog` + `_posts`) e página `404`. Publicado automaticamente no GitHub Pages (`budkee/budkee.github.io`) a cada push na `main`.

Para manter identidade visual e acessibilidade, o repo carrega uma instância local do contrato de design system em `design-system/` (tokens DTCG em JSON, scripts de build/validação/contraste/órfãos/gate em Node) e verifica orçamento de otimização de imagens via script Python.

## Features e status

- [x] Site Jekyll com páginas `Home`, `Sobre`, `Tech`, `Cultura`, `Blog`, `404` e layouts/includes próprios (`src/`)
- [x] Blog com posts em Markdown (`src/_posts/`), feed (`jekyll-feed`), MathJax/Kramdown e destaque de sintaxe Rouge
- [x] Deploy automático no GitHub Pages via GitHub Actions (`.github/workflows/jekyll.yml`, build em `src/` com Ruby 3.1 e `github-pages ~> 231`)
- [x] Ambiente local em Docker Compose com `jekyll_server` (recarrega por `--force_polling`) + `nginx` como proxy reverso
- [x] Qualidade de design tokens em CI (`design-quality.yml`: build de tokens, schema, contraste, órfãos e gate bloqueante a partir de `design-system/scripts/`)
- [x] Otimização/verificação de orçamento de imagens (`scripts/optimize_images.py` e workflow `images-quality.yml`)
- [~] Remoção de estilos inline (`style="..."`) em páginas/layouts: hoje o workflow `design-quality.yml` emite **warning** (dívida A09, prevista para virar erro bloqueante no fim da fase F3)

## Stack

- **Site**: Ruby 3.x, Jekyll (`github-pages ~> 231`, `jekyll-feed`, `webrick`, Kramdown + MathJax, Rouge, Sass comprimido), HTML/SCSS/JS estático.
- **Containers locais**: Docker Compose, imagem própria `ruby:3.3-slim-bookworm` (`jekyll/Dockerfile` + `jekyll/docker-entrypoint.sh`) e `nginx:latest` (`nginx.conf`).
- **Qualidade/CI**: Node.js 24 (scripts `.mjs` de tokens em `design-system/scripts/`), Python 3.11 + Pillow (`scripts/optimize_images.py`), GitHub Actions.

## Como instalar e executar (Docker)

### Pré-requisitos e `.env`

O `compose.yml` declara `env_file: .env` para o `jekyll_server` — portanto **é necessário que exista um arquivo `.env` na raiz do repo** (ele está no `.gitignore` e não há `.env.example` versionado).

Variáveis presentes no ambiente local habitual:
- `COMPOSE_PROJECT_NAME` (ex.: `budkee_github_io`) — nome do projeto Compose.
- `PAGES_REPO_NWO` (ex.: `budkee/budkee.github.io`) — usado em contexto de build/pages.
- `JEKYLL_GITHUB_TOKEN` — token para consultas à API do GitHub, se aplicável (para apenas servir o site localmente, não é necessário um token válido, mas o arquivo `.env` precisa existir).

Crie o mínimo para subir localmente (sem segredos reais no Git):

```sh
printf 'COMPOSE_PROJECT_NAME=budkee_github_io\n' > .env
docker compose up -d --build
```

O primeiro start executa `bundle install` dentro do container (`jekyll/docker-entrypoint.sh`), o que pode levar alguns minutos. Acompanhe com `docker compose logs -f jekyll_server`.

| Serviço | Container | Build / Imagem | Porta no host | Acesso |
|---|---|---|---|---|
| `jekyll_server` | `jekyll_server` | `./jekyll` (`jekyll serve --force_polling -H 0.0.0.0 -P 4000`) | `4000` | http://localhost:4000 (acesso direto ao Jekyll) |
| `nginx` | `nginx` | `nginx:latest` (monta `nginx.conf`) | `80` | http://localhost (proxy para `jekyll_server:4000`) |

> **Porta 80 ocupada?** Se o Nginx Proxy Manager do `0_hub/hub.yml` (ou outro serviço) já estiver usando a porta `80`, o serviço `nginx` falha ao subir. Nesse caso acesse direto **http://localhost:4000** ou suba apenas `docker compose up -d jekyll_server`.

### Rodar scripts de qualidade (fora do Docker, opcional)

- **Tokens de design** (Node.js — CI usa Node 24):
  ```sh
  node design-system/scripts/build-tokens.mjs
  node design-system/scripts/validate-tokens.mjs
  node design-system/scripts/contrast.mjs
  node design-system/scripts/orphans.mjs
  ```
- **Checagem de imagens** (Python 3.11 + `pillow`):
  ```sh
  python3 -m pip install pillow
  python3 scripts/optimize_images.py --check   # use --write para otimizar os arquivos
  ```

### Parar e limpar

```sh
docker compose down          # para e remove containers/rede (preserva bundle cache se houver volume)
docker compose down --rmi local   # remove também a imagem local construída do jekyll
```

## Estrutura do repo

```text
0_budkee.github.io/
├── compose.yml               # jekyll_server (porta 4000) + nginx (porta 80), rede miscellium
├── nginx.conf                # proxy reverso nginx -> http://jekyll_server:4000
├── jekyll/                   # Dockerfile (ruby:3.3-slim) e docker-entrypoint.sh
├── src/                      # raiz do site Jekyll (montada em /site)
│   ├── _config.yml           # configurações do Jekyll (title, url, plugins, sass)
│   ├── Gemfile / Gemfile.lock
│   ├── index.html, sobre.html, tech.html, cultura.html, blog.html, 404.md
│   ├── _posts/               # posts do blog em Markdown
│   ├── _layouts/ _includes/ _drafts/
│   └── assets/ images/ _site/(_site gerado localmente)
├── design-system/            # contrato local de tokens (tokens/, scripts/, components/, audit/, CHANGELOG.md)
├── scripts/optimize_images.py# otimizador / verificador de orçamento de imagens
├── .github/workflows/        # jekyll.yml (Pages), design-quality.yml, images-quality.yml
└── README.md
```

## Publicação e edição de conteúdo

1. **Novo post**: crie `src/_posts/AAAA-MM-DD-titulo.md` (há exemplo/guia em `src/_posts/2026-08-16-como-criar-novos-posts.md`).
2. **Publicar**: push na branch `main` dispara `.github/workflows/jekyll.yml` → build em `./src` → deploy em `https://budkee.github.io`.
3. **Tokens**: após editar tokens em `design-system/tokens/`, rode `node design-system/scripts/build-tokens.mjs` e commite as saídas geradas (`src/assets/sass/_tokens.scss`, `src/assets/css/tokens.css` e `design-system/tokens/resolved.json`), pois a CI falha se elas estiverem desatualizadas.
