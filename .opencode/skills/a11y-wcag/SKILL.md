---
name: A11y WCAG
description: Audita e especifica acessibilidade em nível WCAG 2.2 AA. Use ao revisar página, componente, contraste, foco, formulário ou qualquer alegação de acessibilidade.
---

# Acessibilidade — WCAG 2.2 AA

## O que verificar neste site

| Critério | Como verificar | Dívida conhecida |
|---|---|---|
| 1.4.3 contraste de texto | `node design-system/scripts/contrast.mjs` | `fg-light` em rodapé e placeholder: 1.85:1 (A02) |
| 1.4.4 redimensionar texto | `grep -rn 'user-scalable' src` deve voltar vazio | `user-scalable=no` (A03) |
| 1.4.11 contraste não-texto | borda de input, anel de foco, ícone funcional ≥ 3:1 | aberto |
| 1.1.1 conteúdo não-texto | todo `img` de conteúdo tem `alt` descritivo | `alt=""` nas imagens de projeto (A05) |
| 2.4.7 foco visível | navegar por Tab; foco não pode sumir | aberto |
| 2.4.11 foco não obscurecido | elemento focado não fica atrás de header fixo | aberto |
| 2.5.8 tamanho de alvo | ≥ 24×24px, com espaçamento aceitável | aberto |
| 1.3.1 estrutura | um `h1`, headings em ordem, landmarks | `#estudos` aninhado (A10) |
| 3.3.2 rótulos | `label` associado por `for`/`id` | ok no form atual |
| 3.3.1 erro identificado | mensagem de erro ligada ao campo | formulário não envia (A11) |

## Método

1. **Automático primeiro**: rode `contrast.mjs` e os greps acima. Barato e determinístico.
2. **Depois manual**: tabulação, zoom a 200%, leitor de tela no fluxo principal.
3. **Por último opinião**: se um item já falhou no automático, não discuta estética.

## Contraste sobre imagem

Texto sobre foto não tem contraste fixo. Regra: exija `color.overlay.scrim` e meça contra a
**pior** região da imagem, não a média. Se não dá para medir, não aprove.

## Como relatar

```
[critério] [severo: AA/AAA] [onde: arquivo:linha] — o que falha, qual o número medido, o que o
critério exige.
```

Sem número medido, não é achado; é suspeita. Suspeita não vira `blocker`.

## Não faça

- Não declare "acessível" sem ter rodado os greps e o contraste.
- Não troque `alt` descritivo por `aria-label` no `img`.
- Não resolva foco removendo outline; substitua por anel visível.
