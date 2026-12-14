# Design system — budkee.github.io

Fonte de verdade de cor, tipografia, componentes e páginas do site. O SCSS do Jekyll consome
`src/assets/sass/_tokens.scss`; qualquer outro consumidor usa `src/assets/css/tokens.css`.

## Comandos

```sh
node design-system/scripts/build-tokens.mjs   # gera _tokens.scss, tokens.css e resolved.json
node design-system/scripts/validate-tokens.mjs # schema dos tokens
node design-system/scripts/contrast.mjs        # pares de tokens/contrast.json
node design-system/scripts/orphans.mjs         # primitivas órfãs + drift do mapa legado
node design-system/scripts/gate.mjs tokens     # gate bloqueante
```

Todos saem com código 1 em falha. O CI roda os quatro.

## Estrutura

```
tokens/      core (primitivas) -> semantic (papéis) -> themes
audit/       o que foi encontrado e o que se decidiu
components/  especificação de componente
pages/       especificação de página
decisions/   ADRs
requests/    inbox do builder
.state/      gate.json
scripts/     gerador e validadores, sem dependências
```

## Regras

1. Ninguém edita `_tokens.scss`, `tokens.css` ou `resolved.json`: são gerados.
2. Papel semântico é o que componente usa; primitiva é detalhe de `core.json`.
3. `style=` inline, hex literal e `px` mágico são proibidos em componente e página.
4. O builder lê `design-system/`, nunca escreve. Lacuna vai para `requests/`.
5. Nada avança com `blocker` ou `major` no gate.

## Estado atual

F1 (tokens) fechada tecnicamente: CSS compilado idêntico byte a byte ao anterior. Gate aberto
porque falta a revisão do `design-critic`. F2 (componentes) e F3 (páginas) pendentes.
