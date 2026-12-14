# Header e Menu

## Propósito
Navegação global. O header é fixo; o menu mobile é um overlay de tela inteira.

## Anatomia

### Header (`#header`)
- `.logo`: `strong` (marca) + `span` (subtítulo)
- `nav.desktop-navigation` (links inline)
- `nav.menu-toggle > a[href="#menu"]` (hambúrguer, abre o overlay)

### Menu (`#menu`)
- `.inner > ul.links` (Home, Blog, Sobre, Contato)
- `.inner > ul.actions.stacked` (reservado)
- `a.close` (fecha)

## Comportamento

- Header `alt` (home): transparente, posição absoluta, revela após o banner. Sem `alt`: fixo,
  fundo `bg.raised`.
- `.reveal`: animação de entrada ao rolar para cima.
- Menu abre com classe `is-menu-visible` no `body`; o wrapper recebe blur 0.5em.
- JS: `assets/js/main.js` (jQuery, `jquery.scrollex`).

## Tokens usados

| papel | uso |
|---|---|
| `color.bg.raised` | fundo do header fixo |
| `color.bg.canvas` a 90% | fundo do overlay menu |
| `color.fg.default` | links, ícone hamburguer |
| `color.accent.interactive` | hover do logo, hover do hamburguer, hover do close |
| `color.border.subtle` | separadores do menu |
| `motion.duration.menu` | abertura do menu (0.35s) |
| `motion.duration.fast` | hover |
| `font.weight.bold` + `font.tracking.wide` | labels |

## Estados

| estado | visual | a11y |
|---|---|---|
| link default | texto `fg.default` | `<a href>` |
| link hover | sem mudança de cor no desktop nav (herda); logo strong vira ciano | precisa de indicador visível |
| focus-visible | não especificado | **blocker** |
| menu aberto | overlay visível, foco preso no menu | `Esc` fecha (JS) — confirmar trap de foco |
| menu fechado | `visibility: hidden`, `opacity: 0` | links não devem ser tabuláveis quando fechado |
| current page | não existe | adicionar `aria-current="page"` |

## Acessibilidade

- `nav` com `aria-label` (já existe: "Navegação principal", "Abrir menu").
- O botão de menu deve ser `<button>`, não `<a href="#menu">`. Hoje é `<a>`.
- `#menu` precisa de `aria-hidden="true"` quando fechado e `aria-modal`/`role="dialog"` ou
  navegação landmark quando aberto.
- Foco deve ir para o primeiro link ao abrir e voltar ao botão ao fechar.
- `Esc` fecha (verificar no JS). Tab não pode escapar do overlay aberto.

## Conteúdo

Itens fixos: Home, Sobre, Blog, Contato. Não duplicar em dois lugares sem fonte única — hoje o
desktop nav e o menu mobile repetem os mesmos 4 links manualmente.

## Dívida

- Toggle é `<a>`, não `<button>`.
- Sem `aria-current`.
- Sem trap de foco no overlay.
- Duplicação desktop/mobile.
- Classes `style1..6` no header `alt` (A01) — nunca usadas.
