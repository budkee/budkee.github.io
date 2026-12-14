---
name: Brand Extraction
description: Extrai identidade visual de um site ou marca existente, ou deriva de princípios quando não há identidade. Use ao começar um projeto, ao formalizar um site legado ou ao decidir paleta e tipografia a partir de referência.
---

# Extração de marca

Dois modos. Declare qual está ativo antes de qualquer coisa.

## MODO EXTRAÇÃO

Existe site, marca ou Figma. O risco não é achar pouco: é **codificar acidente como intenção**.

### 1. Inventariar

- Ler os arquivos de variável do projeto (`*_vars.scss`, `:root`, tokens existentes).
- Compilar o CSS e contar frequência de cada cor literal.
- Listar cada fonte e peso realmente usados.
- Medir contraste de cada par texto/fundo que existe no produto.

### 2. Classificar, com evidência

Tabela em `audit/inventory.md`:

| decisão | evidência | classificação |
|---|---|---|
| sistema de 6 accents | nenhum `styleN` usado em template | descartar 5 |
| `fg-light` como texto | usado em rodapé e placeholder, 1.85:1 | normalizar |

Três rótulos, sem meio-termo:

- **manter** — é decisão, sustenta a identidade.
- **normalizar** — a intenção é boa, a execução é inconsistente.
- **descartar** — não é decisão; é resto de template ou tentativa abandonada.

### 3. Parar

Apresentar a tabela ao usuário e **esperar aprovação**. Não gere token antes disso.

### 4. Tokenizar

Só o que foi aprovado como `manter` ou `normalizar`. O resto vira registro em `audit/`.

## MODO ORIGEM

Não existe identidade. Derivar, não escolher por gosto:

1. `principles.md` primeiro: o que o produto é, para quem, com que temperatura.
2. 3–5 referências declaradas, dizendo **o que** se aproveita de cada uma.
3. Um primário explícito, com justificativa. Rampa derivada dele.
4. Contraste medido antes de fechar.

## Sinais de extração ruim

- Paleta com 40 cores "porque estava tudo lá".
- Token cujo nome descreve aparência (`gray40`) em vez de papel.
- Accent decorativo que nunca aparece em nenhum template.
- "Normalizar" virando redesign: a aparência muda sem ninguém aprovar.

## Critério de conclusão

`audit/inventory.md` aprovado + tokens gerados + validadores verdes + ADR de papéis de cor.
