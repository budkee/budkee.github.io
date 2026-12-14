# requests

Inbox do builder para o designer.

Quando o `frontend` precisa de algo que o sistema não tem — um token ausente, um estado de
componente não especificado, uma proporção de imagem diferente — ele **não improvisa**. Ele
escreve um arquivo aqui.

## Formato

`NNNN-titulo-curto.md`:

```md
# Pedido: <título>

- Autor: frontend
- Data: AAAA-MM-DD
- Página/componente: pages/tech.md
- Bloqueia: sim / não

## Contexto

O que está sendo construído e por que o sistema atual não resolve.

## O que falta

Descrição objetiva: token, variante, estado ou componente.

## Alternativa usada até a resposta

O que foi feito enquanto o pedido não é atendido (ou "nada; bloqueado").
```

O designer responde no mesmo arquivo, abaixo de `## Resposta`, e ajusta o sistema. O pedido só é
fechado quando o artefato do sistema existe e o gate correspondente passa.
