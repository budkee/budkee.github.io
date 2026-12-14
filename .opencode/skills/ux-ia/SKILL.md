---
name: UX IA
description: Define arquitetura de informação, hierarquia e especificação de página. Use ao criar ou revisar página, decidir ordem de seções, priorizar conteúdo ou mapear o que o visitante deve fazer.
---

# Arquitetura de informação e spec de página

Arquivo: `design-system/pages/<nome>.md`.

## Antes de escrever

1. Qual é a **única** ação que o visitante deve tomar nesta página?
2. Qual é a segunda, se a primeira não acontecer?
3. O conteúdo existe, ou está sendo inventado? Lacuna se declara, não se preenche com texto genérico.

## Estrutura da spec

```md
# <Página>

## Objetivo
Ação primária e ação secundária.

## Público
Quem chega aqui e por qual caminho.

## Seções (na ordem)
| # | seção | função | conteúdo necessário | componente |

## Componentes permitidos
Lista fechada. O que não está aqui não entra nesta página.

## Prioridade responsiva
O que some, o que reordena, o que encolhe. O que nunca some.

## Lacunas
Conteúdo que falta, com responsável e impacto.

## Critérios de aceite
Verificáveis, não adjetivos.
```

## Regras

- Seção sem função é decoração: corta.
- Seção que repete outra página vira include, não cópia.
- CTA declara destino real. `action="#"` não é destino.
- Imagem de seção segue a política de mídia (`decisions/0003`).
- No máximo um `h1` por página; hierarquia de heading sem pular nível.
- Conteúdo vindo de coleção Jekyll (`_posts`, `_drafts`) é declarado como slot, não copiado.

## Contexto deste site

Páginas: `home`, `sobre`, `tech`, `cultura`, `blog`, `post`, `404`.
`tech` e `cultura` compartilham o padrão `spotlights` (imagem + conteúdo alternados).

## Lacunas já conhecidas

- Formulário de contato sem endpoint (A11).
- `#estudos` vazio em `tech.html` (A10).
- CTA "Fazer um orçamento" aponta para o formulário que não envia.

## Critério de conclusão

Gate `pages/<nome>` aprovado, com lacunas declaradas e nenhuma seção sem função.
