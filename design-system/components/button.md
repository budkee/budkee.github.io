# Button

## Propósito
Ação clicável. Única forma de CTA no site. Não usar para navegação inline de texto (use link).

## Anatomia
- `<a>`, `<button>` ou `<input type="submit|reset|button">`
- Label em caixa alta (transformado por CSS)
- Opcional: ícone à esquerda (`.icon`)
- Opcional: seta à direita (`.next`)

## API

| classe | efeito |
|---|---|
| `.button` | base obrigatória em `<a>` |
| `.primary` | fundo cheio, ação principal |
| `.next` | seta à direita, navegação/seção |
| `.small` | 0.6em |
| `.large` | 1.25em |
| `.fit` | largura 100% |
| `.icon` | reserva espaço para ícone |
| `.disabled` / `disabled` | inativo |

Só uma `.primary` por grupo visual.

## Tokens usados

| papel | uso |
|---|---|
| `color.fg.default` | borda e texto (base) |
| `color.bg.canvas` | texto sobre primary |
| `color.accent.interactive` | hover/focus/active (borda e texto); fundo do primary hover |
| `color.accent.interactive` escurecido 15% + dessaturado 5% | active do primary |
| `font.weight.bold` + `font.tracking.wide` | label |
| `size.control.height` | altura (3.5em hoje; 2.75em é o token de campo) |
| `motion.duration.fast` | transição |

## Estados

| estado | visual | a11y |
|---|---|---|
| default | borda 2px `fg.default`, fundo transparente, texto `fg.default` | elemento nativo |
| hover | borda e texto `accent.interactive` | manter contraste |
| focus-visible | igual hover + anel de 2px `accent.interactive` visível sobre `bg.canvas` e sobre foto | obrigatório; não remover outline sem substituto |
| active | bg `accent.interactive` a 10%, borda e texto escurecidos | — |
| disabled | `opacity: 0.25`, `pointer-events: none`, cursor default | `disabled` ou `aria-disabled="true"` |
| loading | texto + indicador; mantém largura | `aria-busy="true"`, desabilita clique duplo |
| error | n/a (erro pertence ao formulário/ação, não ao botão) | mensagem via `role="alert"` no contexto |

## Responsivo
- `.fit` ocupa 100% do container.
- Em grupo (`.actions`), botões empilham no breakpoint `xsmall` (≤480px).

## Acessibilidade

- `<button>` para ação; `<a href>` para navegação. Nunca `<a>` sem `href`.
- Label sempre texto. Ícone sozinho exige `aria-label`.
- Foco precisa ser visível sobre `bg.canvas` e sobre foto (banner): hoje o CSS remove outline
  em inputs mas botão herda browser; **precisa de `:focus-visible` com box-shadow ciano**.
- Alvo atual ~49px de altura — acima do mínimo 24px.

## Do / Don't

- Do: `Portfólios` / `Contato` — curto, verbo ou substantivo concreto.
- Don't: "Clique aqui"; mais de uma primary por bloco; usar areia em botão.

## Dívida

- Foco visível não está especificado em CSS (`:hover, :active` só). Virar F2-correção.
- `desaturate(darken())` é função Sass sobre token — manter até migrar para token de estado.
