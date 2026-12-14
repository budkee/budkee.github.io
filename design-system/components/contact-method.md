# Contact method

## Propósito
Bloco de dado de contato (ícone + rótulo + valor). Usado na coluna lateral da seção de contato.

## Anatomia

```
section
  div.contact-method
    span.icon.solid.alt.fa-*   (decorativo)
    h3                         (rótulo: Email, Telefone, Atualmente em)
    a | span                   (valor)
```

## Tokens usados

| papel | uso |
|---|---|
| `color.fg.default` | ícone e texto |
| `color.border.subtle` | borda entre métodos (herdada do layout de split) |
| `font.weight.bold` | h3 |

## Estados

| estado | visual | a11y |
|---|---|---|
| default | ícone absoluto à esquerda, conteúdo indentado 3.25em | — |
| hover (link) | herdado do link global | sublinhado/indicador |
| focus-visible | herdado | precisa ser visível |

## Acessibilidade

- Ícone é decorativo: o `h3` já nomeia o tipo. O `<span class="icon">` deve ter
  `aria-hidden="true"`; o `<span class="label">` interno é redundante se escondido.
- Link de email/telefone precisa de `href` real (`mailto:`, `tel:`) — já está correto.
- "Atualmente em" usa `<span>` para endereço — ok, não é link.

## Conteúdo

Valor vem de `_config.yml` (`site.email`, `site.phone`, etc.). O include é a fonte única — bom.

## Dívida

- Ícone sem `aria-hidden="true"`.
- `<span class="label">` dentro do ícone é ruído para leitor de tela (verificar CSS).
