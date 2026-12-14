---
name: Design QA
description: Captura screenshots do site por viewport e compara com baseline para detectar regressão visual. Use após mudança de token, layout ou componente, e antes de aprovar gate de página.
---

# Design QA

Objetivo: provar que uma mudança não alterou o que não deveria (F1) e que a implementação
corresponde à spec (F2+).

## Pré-requisito

Servidor local do site rodando:

```sh
cd ~/Desenvolvimento/projects/web/0_budkee.github.io
docker compose up        # http://localhost:4000
```

Playwright (não instalado por padrão):

```sh
npx playwright install chromium
```

## Comandos

```sh
node design-system/scripts/shots.mjs baseline   # captura referência
node design-system/scripts/shots.mjs current    # captura estado atual
node design-system/scripts/shots.mjs compare    # compara baseline x current
```

## Viewports

360×800, 768×1024, 1280×800, 1680×900 (conforme plano F1).

## Páginas

`/index.html`, `/sobre.html`, `/tech.html`, `/cultura.html`, `/blog.html` e um post de exemplo.

## Critério

- F1 (extração de token): diff visual **zero**.
- F2+ (implementação): diferença só onde a spec pediu; qualquer outra diferença é regressão.

## Limites

- Screenshot não prova acessibilidade; `contrast.mjs` e `a11y-wcag` provam.
- Animação/banner pode gerar falso positivo: aguardar estado estável antes de capturar.
- Baselines ficam em `design-system/.state/baseline/` (gitignored).
