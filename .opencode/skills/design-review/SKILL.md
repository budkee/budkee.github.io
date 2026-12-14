---
name: Design Review
description: Rubrica de crítica de artefato de design, com severidade e formato de relatório. Use para revisar tokens, spec de componente, spec de página ou implementação antes de aprovar o gate.
---

# Revisão de design

Criticar é comparar com critério declarado, não expressar preferência. Todo achado aponta
**onde**, **o que** e **qual regra**.

## Rubrica

### 1. Integridade do sistema

- Cor usada pelo papel certo (interação × identidade × superfície)?
- Algum valor literal onde existia token?
- Alguma variante criada sem ADR?
- O artefato contradiz `principles.md` em algum ponto?

### 2. Execução

- Toda a matriz de estados está coberta?
- O comportamento responsivo está definido, ou "se vira"?
- Cabeçalho, corpo, ação e erro têm hierarquia clara?
- O componente funciona com texto 2× maior?

### 3. Acessibilidade

- Contraste medido, incluindo texto sobre imagem?
- Foco visível e não obscurecido?
- Alvo ≥ 24px? Nome acessível presente? Estrutura de heading correta?

### 4. Consistência

- Parece o mesmo produto que as outras páginas?
- Repete padrão que já existe em vez de inventar paralelo?
- Imagem segue a política de mídia?

### 5. Executabilidade

- O builder consegue implementar sem perguntar?
- Cada valor citado existe em token?
- O critério de aceite é verificável?

## Severidade

`blocker` — quebra a11y, cor sem papel, token inventado, artefato inexequível.
`major` — estado faltando, inconsistência que contamina outras páginas, lacuna não declarada.
`minor` — clareza, redundância, ordem.
`note` — observação.

Teste prático: **isso vai fazer o builder inventar?** Sim → `major` ou `blocker`.

## Formato

```md
## Achados

| severidade | onde | regra | problema |
|---|---|---|---|
| major | components/button.md | matriz de estados | falta `loading` |

## Veredito
blocker 0 · major 1 · minor 3 → reprovado
```

## Limites

- Não reescreva o artefato; aponte o critério.
- Não invente regra que não está em `principles.md` ou nas skills. Se a regra falta, isso é um achado.
- Um artefato sem `blocker`/`major` passa, mesmo que você não goste dele. Gosto não é severidade.
