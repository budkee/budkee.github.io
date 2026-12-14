# Tech

## Objetivo
- Primária: provar competência técnica (experiência + projeto) e abrir caminho para contato/orçamento.
- Secundária: oferecer CV.

## Público
Recrutador, potencial cliente, parceiro de projeto.

## Seções (na ordem)

| # | seção | função | conteúdo | componente |
|---|---|---|---|---|
| 1 | banner | posicionamento + CTAs | "Desenvolvedor Web" + CV/Projetos/Orçamento | `page-banner` (major) |
| 2 | resumo | contexto rápido | foto + `professional-tech-summary` | seção texto com imagem |
| 3 | experiencias | prova | CompassUOL, Dual Link (spotlights) | `spotlights` |
| 4 | estudos | formação contínua | **vazio hoje** | `spotlights` ou card — decidir |
| 5 | certificados | prova formal | badge Credly Gemini | embed externo |
| 6 | projetos | prova prática | News on Weather (+ wild-rydes órfão) | `spotlights` |
| 7 | contact | conversão | form + dados | `form`, `contact-method` |
| 8 | footer | fechamento | redes | `footer` |

## Componentes permitidos
`page-banner`, `spotlights`, `button`, `form`, `contact-method`, `footer`, `header-menu`.

## Prioridade responsiva
- Banner: 3 CTAs empilham em mobile; manter "Baixar CV" visível.
- Spotlights: imagem 1.85:1 acima do texto.
- Embed Credly: largura fixa 150px — ok, mas precisa de fallback textual.

## Lacunas

| lacuna | impacto | responsável |
|---|---|---|
| A10: `#estudos` aninhado em `#experiencias`, `<img src="">`, conteúdo vazio | markup quebrado / layout | frontend (remover ou preencher) |
| A09: banner inline | sistema | frontend |
| A05: imagens `alt=""` (compass, duallink, news) | a11y | frontend |
| A06: proporções diferentes no mesmo spotlight | composição | frontend |
| A08: `news-on-weather.png` 381K | performance | frontend |
| A11: form sem endpoint; "Fazer um orçamento" cai no form quebrado | conversão | produto |
| Credly embed sem `<noscript>`/fallback e sem `title` | a11y/perf | frontend |
| `wild-rydes.jpg` órfão no disco | ruído | frontend |
| `professional-tech-summary.html` inclui texto "Born in Brasília, living in Campo Grande" que conflita com local atual? | conteúdo | conteúdo |

## Critérios de aceite
- Nenhuma seção vazia publicada (estudos: preencher ou remover).
- Cada spotlight com imagem 1.85:1, alt descritivo, peso < 150K.
- CTA de orçamento aponta para canal que funciona.
- `id="projetos"` único e âncora funcional.
- Sem `style=` inline.
