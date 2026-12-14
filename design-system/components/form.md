# Form

## Propósito
Entrada de dados. Hoje: formulário de contato (nome, email, mensagem).

## Anatomia

- `form > .fields > .field[.half] > label[for] + input|textarea|select`
- `.actions` com `input[type=submit].primary` e `input[type=reset]`

## Tokens usados

| papel | uso |
|---|---|
| `color.bg.raised` / `border-bg` legado | fundo do campo |
| `color.fg.default` | texto digitado |
| `color.fg.muted` | placeholder (hoje `fg-light` 1.85:1 — **A02**) |
| `color.accent.interactive` | foco: borda + box-shadow 2px |
| `color.fg.default` (bold) | label |
| `size.control.height` | altura de input/select (2.75em) |
| `motion.duration.fast` | transição |

## Estados

| estado | visual | a11y |
|---|---|---|
| default | fundo `border-bg`, sem borda, texto herdado | label associado por `for` |
| focus | box-shadow 2px `accent.interactive` | visível |
| filled | igual default | — |
| invalid | `:invalid` remove box-shadow do browser; **não há estilo de erro próprio** | `aria-invalid`, `aria-describedby` apontando para mensagem |
| disabled | não estilizado | `disabled` |
| error message | não existe | `<p role="alert">` ligado ao campo |

## Acessibilidade

- `label for`/`id` já correto.
- Placeholder não substitui label.
- Erro precisa de texto, não só cor/borda. O campo inválido precisa de `aria-invalid="true"` e
  mensagem com `id` referenciado por `aria-describedby`.
- Contraste do placeholder: trocar `fg-light` por `fg.muted` resolve A02.
- Campo de email deve ser `type="email"` (hoje é `type="text"` no index/tech).

## Conteúdo e comportamento

- **A11**: `action="#"` não envia. Antes de publicar como canal de contato, definir endpoint
  (Formspree, Netlify Forms, worker) ou substituir por `mailto:`/link direto.
- Botão "Limpar" (`reset`) tem pouco valor e risco de perda acidental; considerar remover.

## Dívida

- A02: placeholder.
- A11: sem endpoint.
- Sem estado de erro/sucesso.
- `type="text"` para email.
- Sem honeypot/spam protection se virar endpoint real.
