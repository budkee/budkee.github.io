---
name: Design System Docs
description: Documenta o design system, mantém changelog e define o processo de contribuição. Use ao publicar o sistema, registrar mudança de token ou decidir como outro time contribui.
---

# Documentação do design system

Documentação existe para o sistema sobreviver a você. Três artefatos bastam.

## 1. README operacional

`design-system/README.md`: comandos, estrutura, regras, estado atual. Quem chega precisa rodar
os scripts em menos de dois minutos.

## 2. ADR por decisão que fecha alternativa

`design-system/decisions/NNNN-titulo.md`:

```md
# ADR NNNN — título
Data · Status: proposto | aceito | substituído por NNNN
## Contexto    (o que forçou a decisão)
## Decisão     (o que foi decidido, em uma frase)
## Consequências (o que fica mais fácil, o que fica mais difícil)
## Alternativas rejeitadas (e por quê)
```

ADR é para decisão difícil de reverter. Cor de botão não precisa de ADR; papel de cor precisa.

## 3. Changelog de token

`design-system/CHANGELOG.md`, agrupado por impacto:

```md
## 2026-12-13 — F1 extração
### Adicionado
- color.accent.cultural (areia promovida a papel)
- color.fg.muted (7.76:1)
### Descartado
- accent1, accent2, accent3, accent5, accent6
### Migração
- fg-light → fg.muted (F2)
```

Mudança de **valor** de token é breaking change: exige aprovação e PR próprio.
Mudança de **nome** exige mapa de migração.

## Contribuição

1. Abrir pedido em `requests/` ou descrever a necessidade.
2. Designer responde: token/componente novo, ou recusa com justificativa.
3. Artefato + gate.
4. Builder implementa.
5. Changelog atualizado.

## O que não documentar

- Não copie o valor do token na doc; ele fica velho. Aponte o caminho.
- Não mantenha página de "boas práticas" genérica. Regra sem verificação é ruído.
