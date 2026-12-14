# Changelog — design system

## 2026-12-13 — F0 auditoria / F1 tokens

### Adicionado
- `design-system/` como fonte de verdade (principles, tokens DTCG, audits, ADRs, scripts).
- Primitivas: `color.navy.900`, `color.navy.850`, `color.white`, `color.cyan.400`, `color.sand.400`.
- Papéis: `bg.canvas`, `bg.raised`, `fg.default`, `fg.muted`, `border.subtle`, `accent.interactive`,
  `accent.cultural`, `overlay.scrim`.
- `src/assets/sass/_tokens.scss` (gerado) e `src/assets/css/tokens.css` (gerado).
- Validadores: `validate-tokens.mjs`, `contrast.mjs`, `orphans.mjs`, `gate.mjs`.
- CI: `.github/workflows/design-quality.yml`.

### Mudado
- `src/assets/sass/libs/_vars.scss` passa a consumir tokens via `t()` para `bg`, `bg-alt`, `fg`,
  `highlight`, `accent4`. CSS compilado **idêntico byte a byte** (66.232 bytes).

### Descartado (do sistema; valores legados ainda marcados em `_vars.scss`)
- `accent1 #6fc3df`, `accent2 #8d82c4`, `accent3 #ec8d81`, `accent5 #8ea9e8`, `accent6 #87c5a4`.
- `fg-light` como papel de texto (1.85:1) — substituto: `color.fg.muted` (7.76:1).

### Removido
- `api/` (mini-app Bootstrap/Flask, fora do deploy, 17 arquivos versionados).
- `src/_site/` e `src/.jekyll-metadata` do versionamento.

## 2026-12-14 — F2 componentes / F3 páginas / F4 setup

### Adicionado
- Specs de componente: `button`, `tiles`, `header-menu`, `form`, `contact-method`, `footer`, `page-banner`.
- Specs de página: `home`, `sobre`, `tech`, `cultura`, `blog`, `post`, `404`.
- Gates por artefato (`gate.*.json`); `gate.mjs` aceita `pages/<nome>`.
- `scripts/shots.mjs` (baseline/comparação visual, depende de Playwright).
- Skill `design-qa`.

### Pendente
- Revisão do `design-critic` para abrir gates.
- Implementação das correções (A03, A05, A09–A12, foco visível, form).
