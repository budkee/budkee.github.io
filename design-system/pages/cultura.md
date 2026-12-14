# Cultura

## Objetivo
- Primária: mostrar atuação cultural e coletiva (Transpor, TNF, Casa de Mandacaru) com credibilidade.
- Secundária: levar a contato/parceria e ao portfólio PDF.

## Público
Quem busca entender a atuação cultural, parceiros, editais, imprensa, comunidade.

## Seções (na ordem)

| # | seção | função | conteúdo | componente |
|---|---|---|---|---|
| 1 | banner | posicionamento | título + frase + foto marcha | `page-banner` (major) |
| 2 | producao-cultural | resumo + CTA | parágrafo + botão PDF portfólio | bloco texto + `button` |
| 3 | transpor | coletivo | mosaico de fotos + texto + lista | `spotlights` / galeria |
| 4 | tnf | coletivo | foto + texto + box de princípio | `spotlights` |
| 5 | ballroom / Mandacaru | casa | foto + texto + lista de capítulos | `spotlights` |
| 6 | contact | contato | form + dados | `form`, `contact-method` |
| 7 | footer | fechamento | redes | `footer` |

## Componentes permitidos
`page-banner`, `tiles` (não usado como nav aqui), `spotlights`, `box`, `button`, `form`, `contact-method`, `footer`, `header-menu`.

## Prioridade responsiva
- Banner: imagem forte (marcha) — precisa de scrim e posição focal.
- Mosaico Transpor: grid 12/12/3/3/3/3/6/6 colapsa para 1 coluna; definir ordem.
- Seções longas de texto: manter largura de leitura (`size.measure.inner`).

## Lacunas

| lacuna | impacto | responsável |
|---|---|---|
| A09: banner inline | sistema | frontend |
| A05: quase todas as imagens com `alt=""` | a11y (grave aqui, muitas imagens) | frontend/conteúdo |
| A11: form sem endpoint | conversão | produto |
| `id="ballroom"` duplicado (`section` + `section.spotlights`) | HTML inválido / âncora quebrada | frontend |
| Muitos `<span class="image fit">` sem `alt` e com nomes de arquivo longos/acento/maiúscula | acessibilidade/manutenção | frontend |
| Seção 2 usa classe `tiles` mas conteúdo é texto — semântica errada | estrutura | frontend |
| Texto da bio de Kaê repetido (home/sobre/cultura) | manutenção | conteúdo |
| Imagem `cartaz_liniker25-0.JPG` (maiúscula, 2592px wide no nome sugere peso) | performance | frontend |

## Critérios de aceite
- IDs únicos (`ballroom` não pode repetir).
- Cada foto de evento/coletivo tem `alt` descritivo (o que é, onde/quando se relevante).
- `producoes-culturais` não usa classe de componente de navegação para bloco de texto.
- CTA do PDF abre em nova aba com `rel="noopener"`.
- Sem `style=` inline.
