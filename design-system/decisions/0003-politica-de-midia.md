# ADR 0003 — Política de mídia

Data: 2026-12-13
Status: aceito

## Contexto

Na seção de tecnologia, quatro imagens convivem no mesmo componente `spotlights`:

| imagem | proporção | dominante |
|---|---|---|
| `duallink.jpg` | 1.85:1 | `#010210` |
| `compassuol.jpg` | 1.85:1 | `#ca9933` |
| `news-on-weather.png` | 2.10:1 | `#fafafb` |
| `wild-rydes.jpg` | 0.95:1 | `#f40a55` |

Nenhum ajuste de token resolve isso: o problema é que a imagem não tem contrato.

## Decisão

1. **Proporção fixa por slot.** `1.85:1` em `spotlights`, com `object-fit: cover`.
2. **Screenshot de UI clara exige moldura** (1px `color.border.subtle`) e fundo `bg.raised`.
   Sem moldura, não entra no slot.
3. **Imagem de marca saturada** entra como bloco de cor assumido, com areia na mesma seção como
   contraponto — ou recebe duotone navy/areia. Nunca solta sobre navy.
4. **Texto sobre imagem exige `color.overlay.scrim`** e contraste medido na pior região da imagem.
   O banner atual usa foto de fundo com texto branco e nenhum scrim.
5. **Pipeline:** webp (fallback jpg), largura máxima de 2× o slot (≈1200px), `alt` descritivo.

## Consequências

- `page-banner` passa a ser componente com `--banner-image` e scrim, não `style=` inline.
- `news-on-weather.png` precisa ser reprocessado antes de entrar em página nova.
- O `spotlights` deixa de aceitar qualquer imagem: aceita imagem na proporção do slot.

## Alternativas rejeitadas

- **Normalizar por CSS puro (`filter: saturate()`)** — disfarça a diferença sem resolver a
  proporção, e cria divergência entre fonte e render.
- **Aceitar qualquer imagem porque "é portfólio"** — o portfólio passa a parecer quatro sites
  diferentes colados.
