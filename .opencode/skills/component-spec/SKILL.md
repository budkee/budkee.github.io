---
name: Component Spec
description: Escreve especificação executável de componente para web. Use ao criar componente, revisar spec existente ou quando o builder pediu algo que ainda não tem contrato.
---

# Especificação de componente

Arquivo: `design-system/components/<nome>.md`. Spec é contrato, não rascunho. Se o builder não
consegue implementar sem perguntar, a spec está incompleta.

## Estrutura obrigatória

```md
# <Nome>

## Propósito
Uma frase: o que resolve e quando NÃO usar.

## Anatomia
Partes nomeadas e hierarquia.

## API
| prop | tipo | padrão | descrição |

## Variantes
Só as que existem. Variante sem uso real não entra.

## Estados
Tabela abaixo.

## Responsivo
Comportamento por breakpoint.

## Contrato de acessibilidade
Elemento/role, nome acessível, teclado, foco, anúncio de mudança.

## Regras de conteúdo
Limite de texto, capitalização, tom.

## Tokens usados
Lista de papéis semânticos. Zero valor literal.

## Do / Don't
Um par de exemplos visuais ou descritivos.
```

## Matriz de estados

Todo componente interativo cobre a matriz inteira. Célula vazia é bug de spec.

| estado | visual | a11y |
|---|---|---|
| default | | |
| hover | | |
| focus-visible | anel visível, não só cor | obrigatório |
| active | | |
| disabled | não só opacidade | `aria-disabled` / `disabled` |
| loading | | anúncio de estado |
| error | | mensagem associada |
| selected/current | | `aria-current` quando aplicável |

## Regras

- Toda cor vem de papel semântico. Nenhum hex.
- Foco nunca depende só de mudança de cor.
- Tamanho de alvo ≥ 24×24px (WCAG 2.5.8).
- Se o componente precisa de valor que não existe em token, **isso vira pedido**, não uma exceção.
- Componente que só existe em uma página é seção de página, não componente.

## Critério de conclusão

Gate `components` aprovado pelo `design-critic`, sem `blocker` nem `major`.
