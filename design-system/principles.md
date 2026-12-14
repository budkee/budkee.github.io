# Princípios

O site é um portfólio pessoal. A interface tem uma função: fazer o trabalho (cultura, tecnologia,
escrita) aparecer sem competir com ele. O sistema serve a isso.

## Cor

Três cores, três papéis. Papel não é preferência; é regra de uso.

| Papel | Token | Uso | Proibido |
|---|---|---|---|
| Superfície | `color.bg.canvas`, `color.bg.raised` | fundo de página e de seção alternada | nunca como cor de texto sobre accent |
| Interação | `color.accent.interactive` (ciano) | link, foco, botão, hover, borda ativa | nunca como decoração ou ênfase editorial |
| Identidade | `color.accent.cultural` (areia) | ênfase editorial, marcador de seção cultural | nunca em elemento clicável |

Se um elemento é clicável, ele é ciano. Se ele representa a voz do site, é areia. Se não é nenhum
dos dois, é superfície ou texto.

`color.fg.muted` é o único texto secundário. Ele existe porque o token anterior (`fg-light`) tinha
1.85:1 de contraste.

## Tipografia

- Uma família: Source Sans Pro 300/600. Mono (Courier New) só para código.
- Escala expressa em `rem`. O CSS legado ainda usa `pt`; toda página nova usa `rem`.
- Títulos usam peso 600; corpo, 300. Não há terceiro peso.
- Letter-spacing base 0.025em; 0.25em só em rótulo curto em caixa alta.

## Espaçamento e forma

- Escala de espaço: 0.5 / 1 / 2 / 4em (`size.space.xs…lg`). Sem valor fora da escala.
- Raio: 4px (`size.radius.md`). Um raio só.
- Medida de leitura: `size.measure.inner` (65em). Conteúdo não passa disso.

## Movimento

- `motion.duration.fast` (0.2s) para cor, borda e foco.
- `motion.duration.menu` (0.35s) para painel de navegação.
- Sempre respeitar `prefers-reduced-motion: reduce`: transições viram 0.01ms.
- Nada anima por mais de 2.5s, exceto o ken burns do banner.

## Mídia

Imagem não é decoração neutra: ela define a temperatura da página.

- Screenshot de UI clara não entra solta sobre navy. Precisa de moldura e/ou scrim.
- Imagem de marca saturada (âmbar, rosa, verde) entra como bloco de cor assumido, com areia como
  contraponto — ou recebe duotone.
- Proporção fixa por slot (`1.85:1` em `spotlights`). Nunca quatro proporções no mesmo componente.
- `alt` descreve o que a imagem mostra. `alt=""` só quando a imagem é redundante ao texto ao lado.

## Regras invioláveis

1. Componente e página consomem token. Hex literal, `px` mágico e `style=` inline são proibidos.
2. Componente novo só existe depois de spec em `components/`.
3. Builder não edita `design-system/`. Lacuna vira arquivo em `requests/`.
4. Nenhum artefato passa o gate com `blocker` ou `major` aberto.
