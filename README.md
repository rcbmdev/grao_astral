# Grão Austral · decks de apresentação

Apresentações em HTML da **Grão Austral Cafés Especiais**, uma torrefação de Florianópolis que vende café
de pequenos produtores por assinatura e está abrindo a frente B2B.

> **Empresa e números fictícios**, criados para fins didáticos (veja [`brief.md`](brief.md)).
> Onde faltava fonte, os slides mostram marcadores como `[DADO A PESQUISAR]` e `[A CONFIRMAR COM A EMPRESA]`
> em vez de inventar dados.

## Os decks

| Deck | Para quem | Slides | Tempo | Abrir | Baixar |
|---|---|---|---|---|---|
| **Pitch** · [`index.html`](index.html) | investidores-anjo, reunião presencial | 9 | 12:00 | [online](https://rcbmdev.github.io/grao_astral/) | [PDF](dist/deck.pdf) · [PPTX](dist/deck.pptx) |
| **Proposta comercial** · [`deck/proposta-cafeterias.html`](deck/proposta-cafeterias.html) | rede de cafeterias, com base no plano Escritório | 6 | 8:30 | [online](https://rcbmdev.github.io/grao_astral/deck/proposta-cafeterias.html) | [PDF](dist/proposta-cafeterias/deck.pdf) · [PPTX](dist/proposta-cafeterias/deck.pptx) |

Os links "online" funcionam depois que o GitHub Pages estiver ativo (veja [Publicar](#publicar-no-github-pages)).
Os roteiros, com a ideia de cada slide, as fontes e as notas do palestrante, estão em
[`deck/ROTEIRO.md`](deck/ROTEIRO.md) e [`deck/ROTEIRO-proposta-cafeterias.md`](deck/ROTEIRO-proposta-cafeterias.md).

**Mensagem central do pitch:** café especial rastreável, torrado na semana, chegando aos escritórios.
A rodada é de R$ 1,5 milhão para abrir a operação B2B, com a meta de 300 empresas em 18 meses.

## Como apresentar

Abra o `index.html` com duplo clique: funciona offline (`file://`), sem servidor e sem internet.

| Tecla | Ação |
|---|---|
| `→` `←` `Espaço` `PageUp` `PageDown` | avançar e voltar |
| `Home` `End` | primeiro e último slide |
| `O` | índice dos slides |
| `F` | tela cheia |
| `R` | recomeçar a animação do slide |
| `M` | pausar ou retomar as animações |
| `T` | cronômetro |
| `B` | tela preta |
| `?` | opções e downloads |

No celular ou com a tela em pé, os slides viram uma página que se rola. Links diretos: `#4` ou `#tracao`.
As notas do palestrante vão no PPTX (painel de notas) e em `<aside class="notes">` no HTML.

## Estrutura

```
index.html                     pitch (deck principal, na raiz para o GitHub Pages)
deck/
  proposta-cafeterias.html     proposta comercial (usa os mesmos CSS e JS)
  ROTEIRO*.md                  roteiros, notas e pendências de cada deck
  css/tokens.css               identidade visual: cores, fontes e escala (único lugar com cores)
  css/scenes.css               estilo de cada slide e da versão para celular
  css/deck.css                 motor: palco 16:9, navegação, modo celular, impressão
  css/print-fonts.css          fontes do PDF (gerado, não editar)
  js/deck.js · js/recipes.js   motor de slides e receitas de animação (GSAP)
  js/scenes/<id>.js            animação de cada slide
  vendor/                      GSAP e fontes, copiados do npm para rodar offline
dist/                          PDF e PPTX exportados de cada deck
scripts/                       QA, export, fontes do PDF e cópia do vendor
brief.md                       briefing da empresa (a fonte de todos os números)
.claude/skills/                skills do Claude Code usadas para construir os decks
```

## Desenvolvimento

Requer Node.js 18 ou mais recente.

```bash
npm run setup        # instala dependências, o Chromium do Playwright e copia GSAP e fontes para deck/vendor
npm run dev          # servidor local em http://localhost:5173 (opcional: o deck também abre direto)
```

### QA

Percorre todos os slides em 8 tamanhos de tela (Full HD, notebook, projetor, ultrawide, tablet, celular...),
tira screenshots e reprova texto pequeno, elementos fora do palco, rolagem horizontal e erros de console.

```bash
npm run qa:all                                   # pitch → qa/<viewport>/NN.png
npm run qa:all -- --deck=proposta-cafeterias     # proposta → qa/proposta-cafeterias/
npm run qa -- --slide=4                          # só um slide, em 3 tamanhos
```

A folha de contato com todos os screenshots fica em `qa/index.html`. A pasta `qa/` não vai para o git.

### Exportar PDF e PPTX

```bash
npm run export                                   # pitch → dist/deck.pdf, dist/deck.pptx
npm run export -- --deck=proposta-cafeterias     # proposta → dist/proposta-cafeterias/
```

- **PDF:** uma página por slide, no estado final de cada animação, com **texto pesquisável**.
- **PPTX:** uma imagem por slide, com as notas do palestrante. O texto dos slides não é editável no PowerPoint;
  para editar, mude o HTML e exporte de novo.

O Chromium grava fonte variável no PDF de um jeito que quebra o texto (a busca não encontra as palavras).
Por isso o export cria versões fixas das fontes, no mesmo peso e tamanho de cada texto na tela
(`scripts/print-fonts.mjs`). Isso só roda quando aparece uma combinação nova de fonte e tamanho e precisa de
Python com `fonttools` e `brotli`; com o [uv](https://docs.astral.sh/uv/) instalado, ele resolve sozinho.

Depois de exportar, faça commit da pasta `dist/` para atualizar os downloads do site.

## Publicar no GitHub Pages

1. No GitHub, abra **Settings → Pages**.
2. Em **Build and deployment**, escolha **Deploy from a branch**, branch **`main`**, pasta **`/ (root)`**.
3. Em um ou dois minutos o pitch fica em https://rcbmdev.github.io/grao_astral/ e a proposta em
   https://rcbmdev.github.io/grao_astral/deck/proposta-cafeterias.html.

O arquivo `.nojekyll` na raiz faz o GitHub Pages servir os arquivos como estão, sem processá-los.

## Pendências antes de apresentar

- **Pitch:** números de mercado (`[DADO A PESQUISAR]`), nomes do time, participação e valuation, contato e QR.
- **Proposta:** nome da rede, número de lojas e consumo por loja, preço e mínimo por loja, condições do
  primeiro pedido, contato.
- **Logo:** o brief descreve um grão de café em linha única, mas ainda não há arquivo.

A lista completa, slide a slide, está no fim de cada roteiro.

## Créditos

- Fontes [Fraunces](https://github.com/undercasetype/Fraunces), [Inter](https://github.com/rsms/inter) e
  [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), sob a SIL Open Font License 1.1, via Fontsource.
- Animações com [GSAP](https://gsap.com), sob a [licença padrão gratuita](https://gsap.com/standard-license).
