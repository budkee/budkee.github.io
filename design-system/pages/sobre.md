# Sobre

## Objetivo
- Primária: dar contexto humano e trajetória (quem é Kaê).
- Secundária: levar a Cultura ou Tecnologia conforme interesse.

## Público
Quem clicou "Saiba mais" na home ou veio direto querer entender a pessoa.

## Seções (na ordem)

| # | seção | função | conteúdo | componente |
|---|---|---|---|---|
| 1 | banner | tom/identidade | frase autoral + foto | `page-banner` (major) |
| 2 | bio | trajetória | foto + texto (inclui `professional-cult-summary` e `professional-tech-summary`) | `spotlights` (1 bloco) |
| 3 | contact | contato | form + dados | `form`, `contact-method` |
| 4 | footer | fechamento | redes | `footer` |

## Componentes permitidos
`page-banner`, `spotlights`, `form`, `contact-method`, `footer`, `header-menu`.

## Prioridade responsiva
- Banner: frase longa precisa quebrar bem em 360px; evitar `100vh` rígido.
- Spotlight: imagem empilha acima do texto (já existe).
- Form empilha.

## Lacunas

| lacuna | impacto | responsável |
|---|---|---|
| A09: banner inline | sistema | frontend |
| A05: foto do spotlight `alt=""` | a11y | frontend |
| A11: form sem action; labels em inglês ("Name/Message") numa página PT | conversão + consistência | frontend/produto |
| Headline do banner é longa demais para `h1`/`h2` atual sem hierarquia clara | leitura | conteúdo/design |
| Página duplica a bio da home em outro tom | manutenção | conteúdo |

## Critérios de aceite
- Um `h1` por página (banner). Headline longa pode ser `p` de apoio, não `h2` sem `h1`.
- Idioma consistente nos labels.
- Imagem do spotlight com `alt` descritivo.
- Sem `style=` inline.
