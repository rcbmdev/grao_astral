# site/ — site da Grão Austral

Site de apresentação da Grão Austral Cafés Especiais: Vite + React + TypeScript, Tailwind CSS 4,
React Three Fiber + drei (3D) e GSAP (animação).

## Fonte do conteúdo: `../brief.md`

Leia [`../brief.md`](../brief.md) antes de escrever qualquer texto. Ele é a única fonte de fatos,
números, planos, preços, tom de voz (§7), identidade visual (§8) e restrições (§9):

- **Não invente dados.** Todo número externo precisa de fonte; sem fonte, use `[DADO A PESQUISAR]`.
  O que a empresa ainda precisa definir vira `[A CONFIRMAR COM A EMPRESA]`.
- **Não use nomes ou marcas de concorrentes reais.**
- **Tudo precisa funcionar bem no celular.**
- Tom: caloroso, direto, frases curtas, sem jargão de barista, números concretos em vez de adjetivos.
- Empresa e números são fictícios: o rodapé diz isso.
- Receita, ticket médio e churn são números internos (servem ao pitch para investidores), não vão para o site.

O texto da página fica em `src/content.ts`, com a seção do brief de onde veio cada trecho.

## Aqui há build e ES modules

Diferente do deck (`../index.html` e `../deck/`), que roda sem build, por `file://`, com scripts clássicos,
**sem** `import`/`export` e sem pacotes npm no navegador, o site:

- usa **build** (Vite): `npm run dev`, `npm run build`, `npm run preview`;
- usa **ES modules** e TypeScript: `import`/`export`, pacotes npm (`three`, `@react-three/fiber`,
  `@react-three/drei`, `gsap`) importados normalmente, nada de `<script>` global nem `window.gsap`;
- não importa nada do deck além de `../deck/css/tokens.css`, e o deck não importa nada daqui.
  Não leve `import`, `fetch` de módulos ou dependências npm para dentro de `../deck/`: quebraria o `file://`.

## Cores e fontes: só tokens

- `src/main.tsx` importa `../deck/css/tokens.css` **direto do deck, sem cópia**: o site e o deck têm a mesma identidade.
- `src/index.css` liga os tokens ao tema do Tailwind (`@theme inline reference`) e apaga a paleta e as
  fontes padrão (`--color-*: initial`, `--font-*: initial`). Classes disponíveis:
  - cores: `bg`, `bg-2`, `surface`, `surface-2`, `line`, `fg`, `fg-muted`, `fg-dim`, `accent`, `accent-fill`,
    `accent-2`, `accent-glow`, `ok`, `warn`, `err` (ex.: `bg-surface`, `text-fg-muted`, `border-line`);
  - fontes: `font-display` (Fraunces), `font-sans` (Inter), `font-label`, `font-mono`;
  - sombra: `shadow-card`.
- **Nenhuma cor ou fonte fora dos tokens**: nada de `#hex`, `rgb()`, `bg-[...]`, `font-[...]` ou
  `style={{ color }}`. Precisa de uma cor nova? Crie o token em `../deck/css/tokens.css` e ligue em `src/index.css`.
- `--accent` é a terracota para **texto** (5.06:1 sobre o creme). `--accent-fill` (a terracota do brief) só em
  grafismos e fundos de botão grandes, nunca em texto pequeno.
- `npm run check:tokens` reprova cor ou fonte fora dos tokens (no código e no CSS final). `npm run check` faz build + checagem.

## Estado atual

- 7 seções em `src/sections/`, com o texto final do brief e 5 perguntas de FAQ.
- **3D no hero:** `src/three/CenaPacote.tsx`, carregado sob demanda (`lazy`). Tudo feito com primitivas e cores
  dos tokens lidas em tempo de execução (`tokens.ts`); sem HDR e sem modelo externo.
  - Pacote (`forma.ts`): corpo deformado, topo dobrado e válvula. Papel kraft gerado no código com relevo (`kraft.ts`).
  - Estampa (`estampa.ts`): `public/logo.svg` em creme como decal, com verniz localizado na silhueta do logo
    (o reflexo vem de um ambiente montado com `Lightformer`, nas cores dos tokens).
  - Grãos (`Graos.tsx`, `formaGrao.ts`): um `InstancedMesh` em órbita em volta do pacote, 64 no desktop e 32 no celular;
    fogem do ponteiro.
  - Interação: arrastar gira com inércia; inclina na direção do mouse (desktop) ou do aparelho (giroscópio; no iPhone
    a permissão é pedida no primeiro toque). Estado em `controle.ts`.
  - Para quando sai da tela. Com `prefers-reduced-motion` nada se move sozinho; só gira enquanto é arrastado.
  - Em `npm run dev`: `?vista=frente|lado|cima` fixa a câmera; `window.__cena` mostra o estado da interação.
- `public/logo.svg` é um **rascunho** feito a partir da descrição do brief §8; troque pelo logo oficial.
- **Hero em 4 atos** (`src/sections/Inicio.tsx`, roteiro em `roteiro_scroll.md`): o texto dos 4 atos está no JSX;
  a animação só revela. Três modos:
  - desktop com movimento: `ScrollTrigger` com `pin` e `scrub` passa pelos atos e comanda a cena 3D pelo objeto
    `Roteiro` (`src/three/roteiro.ts`: câmera, giro, calor da luz, queda dos grãos, pilha);
  - desktop com `prefers-reduced-motion`: sem pin e sem 3D, cada ato com a imagem do seu estado final;
  - abaixo de 768 px: sem 3D, com a imagem do ato 3; os atos aparecem ao rolar.
  As imagens (`public/hero/ato-1..4.webp`) saem de `npm run imagens:atos`: **gere de novo sempre que mudar a cena 3D**.
- **Receitas** em `src/anim/receitas.ts`: `reveal` e `countUp`, portadas do deck (mesmas opções). `src/anim/useEntrada.ts`
  monta a entrada de uma seção ao rolar (planos e números) só sem movimento reduzido e restaura os contadores ao desmontar.
  Registre plugins do GSAP só em `src/anim/gsap.ts`.

## Animação (GSAP) e 3D: regras herdadas da skill animated-scenes

Transcritas de `../.claude/skills/animated-scenes/SKILL.md` (regras 6 a 9 e 12). Lá elas falam do deck;
a nota em itálico diz como valem aqui.

> 6. **Anime só `transform` e `opacity`** (`x`, `y`, `scale`, `rotate`, `autoAlpha`). Evite animar `width/height/top/left`, `filter: blur` grande e `box-shadow` em muitos elementos: travam no notebook do evento.

*No site: vale igual, pensando no celular de entrada. No 3D, anime posição, rotação e escala dos objetos; não recrie geometria nem material a cada frame.*

> 7. **Use `autoAlpha`**, não `opacity`, para esconder (também tira o elemento da leitura e do clique).

*No site: vale igual.*

> 8. **Ritmo de palco:** entradas de 0.4–0.8 s, `stagger` 0.08–0.15, pelo menos 1.5 s de `hold` antes de qualquer saída, loop inteiro ≤ 12 s. Ninguém lê texto que entra e sai rápido.

*No site: as mesmas durações e o mesmo `stagger` para entradas ao rolar a página; texto que já apareceu não sai de novo.*

> 9. **Easing:** `power3.out` para entradas, `power2.inOut` para deslocamentos, `none` para digitação e marquee, `back.out(1.6)` com moderação (no máximo um elemento "elástico" por slide).

*No site: no máximo um elemento "elástico" por seção.*

> 12. Respeite `api.reduced`: o motor já pula para `final`. Não force animação nesse caso.

*No site não existe `api.reduced`: use `prefers-reduced-motion` (`gsap.matchMedia()` ou `useReducedMotion`). Com ele ligado, o conteúdo aparece já no estado final e a cena 3D fica parada.*

Além disso, como no deck: **o HTML escrito é o estado final**. A animação só esconde e revela; o texto
está no JSX desde o início e a página fica completa sem JavaScript de animação.
Em React, crie as animações dentro de `gsap.context()` com limpeza no `useEffect` (ou de `useGSAP()`,
do pacote `@gsap/react`, que ainda não está instalado), para nada vazar entre renderizações.

## Comandos

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # tsc + vite build → dist/
npm run check          # build + check:tokens
npm run imagens:atos   # fotografa os 4 atos do hero → public/hero/*.webp (usa o Playwright da raiz)
```
