# Aceternity — componentes com dependência pesada + blocos

Continuação de `../aceternity/PLAN.md` (batches 01–09, cobertura de primitivos fechada). Aqui: os 4 componentes que dependem de libs que o projeto ainda não tem, e a situação dos blocos/seções.

## Recon (2026-09-09)

| Slug                   | Registry | Deps declaradas                                                               | Tamanho fonte               |
| ---------------------- | -------- | ----------------------------------------------------------------------------- | --------------------------- |
| `world-map`            | **200**  | `dotted-map`, `motion`                                                        | 5,2 KB                      |
| `sparkles`             | **200**  | `@tsparticles/react` + `@tsparticles/engine` + `@tsparticles/slim` + `motion` | 11,5 KB                     |
| `canvas-reveal-effect` | **200**  | `three` + `@react-three/fiber`                                                | 8,3 KB (shader GLSL inline) |
| `3d-globe`             | **200**  | `three` + `@react-three/fiber` + `@react-three/drei`                          | 16,4 KB (maior)             |

`github-globe` era o 5º candidato: **401 (Pro), sem fonte acessível — DESCARTADO** (2026-09-10, decisão do usuário). Fora do escopo, não volta.

### Blocos / seções — TODOS 401 (Pro)

Testados e todos retornam 401: `hero-section-1`, `hero-sections`, `hero-sections-free`, `feature-sections`, `feature-sections-free`, `cards-free`, `bento-grid-1`, `signup-form-1`, `sidebar-1`, `footer-1`, `pricing-section-1`, `cta-1`.

**Não há fonte acessível pra nenhum bloco da Aceternity.** Não dá pra "importar" o que não dá pra ler, e reconstruir layout pago a partir de screenshot/memória = reproduzir material com direitos. **Blocos saem do escopo deste import.** Se o time quiser seções de página (hero/footer/pricing/faq/cta), é trabalho de design **original** do Kikito CN — outra frente, não um port.

---

## Estratégia de dependência

- Gerenciador: **pnpm**. `next-themes ^0.3.0` já existe (não precisa adicionar — `world-map` da origem usa `next-themes` pra detectar tema; adaptamos pro `ThemeProvider`/`useTheme` do próprio projeto).
- Libs a adicionar como `dependencies` (runtime, componentes usam):
  - `dotted-map` (leve, ~30 KB)
  - `@tsparticles/react` `@tsparticles/engine` `@tsparticles/slim`
  - `three` `@react-three/fiber` `@react-three/drei` (pesado — `three` ~600 KB min)
- **SSR:** `<Canvas>` do R3F e o motor do tsparticles são client-only. Cada componente:
  - `"use client"` no topo (já padrão),
  - o corpo 3D/canvas isolado num subcomponente carregado via `next/dynamic(() => import(...), { ssr: false })` OU guardado por `useState(mounted)` — o que a origem já fizer, mantém; se não fizer, adiciona (mesmo cuidado de `WavyBackground`/`Vortex`).
- **Registry:** cada componente declara as libs em `dependencies` no `cn-registry.tsx` (o build detecta e escreve no `registry/r/*.json`). `npx kikitocn add 3d-globe` avisa o consumidor a instalar `three` etc. — não empacotamos as libs.
- **Bundle:** `canvas-reveal-effect` e `3d-globe` incham qualquer página que os use. Aceitável pra showcase (rota isolada). Documentar no docstring que são "opt-in pesado".

---

## Batches

Ordem por risco crescente. Mesmo fluxo dos batches 01–09: extrair → Decisão 0 → adaptar tokens/motion (motion via `@/lib/motion`, cor via `--ks-*`, canvas/GLSL = exceção documentada) → `pnpm add` → wire (cn-registry + registry-meta + \_showcase + e2e) → verificar (tsc, eslint, playwright chromium 1-worker servidor limpo :3000) → changelog (**1 entrada POR COMPONENTE**, `id` = slug, `href` = `/pt/cn/<group>/<slug>` — nunca agrupar; ver CLAUDE.md) → commit → push.

### Batch 10 — `world-map` (grupo `backgrounds` ou `display`)

- **Dep:** `pnpm add dotted-map`.
- **O que é:** mapa-múndi pontilhado (SVG gerado pelo `dotted-map`) com arcos animados entre pontos (lat/long) + ponto pulsante. `props`: `dots: {start:{lat,lng,label?}, end:{...}}[]`, `lineColor?`.
- **Decisão 0:** novo — nada em `cn/` desenha mapa. Não colide com `globe`/`3d-globe`.
- **Adaptações:** `next-themes` `useTheme()` → hook de tema do projeto (ver `ThemeProvider`); cor do mapa `#00000040`/`#FFFFFF40` (dark) → `var(--ks-rule)` ou `text-faint`; `lineColor` default `#0ea5e9` → `var(--ks-info)`; `bg-white dark:bg-black` do container → `bg-canvas`; SVG `dotted-map` embutido como `<img src={dataURI}>` (mantém). Arco `motion.path` `pathLength` 0→1 → `transition` via `@/lib/motion` ou const local nomeada (loop). Ponto pulsante `<circle>` com `animate` `r`/`opacity` → idem.
- **Wire:** grupo provável `backgrounds` (fundo decorativo) — confirmar no `_showcase`. e2e: 2 testes padrão + assert do `<img>`/`<svg>` do mapa.
- **Risco:** baixo. `dotted-map` é síncrono, sem canvas/three.

### Batch 11 — `sparkles` (grupo `backgrounds`)

- **Dep:** `pnpm add @tsparticles/react @tsparticles/engine @tsparticles/slim`.
- **O que é:** campo de partículas "brilho" configurável (densidade, velocidade, cor, min/max size) via `@tsparticles`. `props`: `background?`, `minSize?`, `maxSize?`, `particleDensity?`, `particleColor?`, `speed?`, `className?`, `id?`.
- **Decisão 0:** novo — `particle-field` do CN é o primo mais próximo, mas é motor próprio (canvas 2D手写); `sparkles` é tsparticles de verdade, config declarativa, absorve o `sparkles` da Aceternity 1:1. **Não descartar** (a nota antiga do PLAN dizia "particle-field cobre" — cobre visualmente, não a API declarativa nem o preset de física do tsparticles). Confirmar com o usuário se quer os dois ou só um.
- **Adaptações:** `initParticlesEngine` + `loadSlim` — manter. `particleColor` default `#FFFFFF` → `var(--ks-foreground)` (resolver p/ string, tsparticles não lê CSS var — usar `getComputedStyle` no mount OU aceitar `#FFF` com comentário "cor livre por prop"). `background` default `#0d47a1`/transparent → `transparent`. `motion.div` de fade-in do container → `@/lib/motion`. Overlay de máscara radial `[mask-image:radial-gradient(...)]` → manter (padrão já usado). `useId` p/ o id do container.
- **Wire:** grupo `backgrounds`. e2e: 2 padrão + assert do container `<div id>` do tsparticles montado.
- **Risco:** médio. tsparticles v3 tem quirks de init assíncrono (engine só uma vez por página) — cuidar de múltiplas instâncias.

### ⛔ Batches 12–13 (`canvas-reveal-effect`, `3d-globe`) — BLOQUEADOS por incompatibilidade R3F

**Tentado 2026-09-10 no batch 12, revertido.** `@react-three/fiber@8.18.0` (a linha p/ React 18) depende de `react-reconciler@^0.27.0` + `scheduler@^0.21.0`, que foram feitos p/ React **18.0–18.2**. Este projeto está em **React 18.3.1**, cujos internals (`ReactSharedInternals`/`ReactCurrentOwner`) mudaram de shape. Resultado: `TypeError: Cannot read properties of undefined (reading 'ReactCurrentOwner')` já no import do `events-*.esm.js` do R3F — quebra no SSR **e** no client. Isolar via `next/dynamic({ ssr:false })` tira do bundle do servidor mas o client ainda quebra.

Caminhos possíveis (decisão do usuário):

1. **Upgrade React 18.3 → 19** — libera `@react-three/fiber@9` (limpo, mantido). É mudança project-wide, iniciativa separada (afeta todo o app, não só `cn/`).
2. **`pnpm.overrides` forçando `scheduler`/`react-reconciler` compatíveis** ou `patch-package` no R3F v8 — frágil, pode quebrar em `pnpm install` futuro / bump de dep.
3. **Deixar de fora** — `world-map` + `sparkles` já cobrem "mapa" e "campo de partículas"; `canvas-reveal-effect` (shader dot-reveal) e `3d-globe` ficam pendentes até (1).

Recomendação: opção 3 agora, (1) como trilha futura. Deps `three`/`@react-three/*` **removidas** do `package.json` na reversão. `NPM_DEP_MAP` em `registry-meta.mjs` mantém as entradas `three`/`@react-three/fiber`/`@react-three/drei` (inócuas — só lookup, nenhum componente importa).

<details><summary>Spec original do batch 12 (se/quando destravar)</summary>

- **Dep:** `pnpm add three @react-three/fiber` (drei NÃO — só este componente, sem drei).
- **O que é:** grade de "dots" que se revelam com shader GLSL (ruído + reveal por tempo), cor(es) configuráveis, sobre `<Canvas>` do R3F. `props`: `animationSpeed?`, `opacities?`, `colors?: number[][]`, `dotSize?`, `containerClassName?`, `showGradient?`.
- **Decisão 0:** novo — efeito de shader, nada parecido em `cn/`.
- **Adaptações:** shader GLSL inline (`u_colors`, `u_opacities`, `u_total_size`, `u_dot_size`) = **exceção documentada** (é o efeito, não superfície de UI — cor entra como `number[][]` RGB 0–1 por prop, default → tripla de `--ks-*` resolvida via helper `oklchToRgb`/valor fixo com comentário). `<Canvas>` do R3F já é client — garantir `ssr:false` via `dynamic` se a origem não isolar. `showGradient` overlay `bg-gradient-to-t from-gray-950` → `from-canvas`. `DotMatrix`/`Shader`/`ShaderMaterial` subcomponentes — manter estrutura.
- **Wire:** grupo `backgrounds`. e2e: 2 padrão + assert do `<canvas>` presente (não dá pra assertar pixel de shader).
- **Risco:** alto. GLSL + R3F + SSR. Testar isolado.

</details>

<details><summary>Spec original do batch 13 (mesmo bloqueio R3F acima)</summary>

- **Dep:** `pnpm add three @react-three/fiber @react-three/drei`.
- **O que é:** globo 3D (three + `ThreeGlobe` via drei/loader) com arcs animados entre coordenadas, pontos, auto-rotate, config de cor de globo/atmosfera/arco. `props`: `globeConfig`, `data: {startLat,startLng,endLat,endLng,arcAlt,color,order}[]`. ~400 linhas.
- **Decisão 0:** novo — não colide com `world-map` (2D pontilhado) nem `globe` (se `globe` != `3d-globe`, checar; provável alias).
- **Adaptações:** cores do `globeConfig` (`globeColor` `#1d072e`, `atmosphereColor` `#ffffff`, `polygonColor` `rgba(255,255,255,0.7)`, `ambientLight` `#38bdf8`, `directionalLeftLight` etc.) → defaults com `var(--ks-*)` resolvidos p/ hex no mount (three não lê CSS var) OU documentar como "config de cena 3D, cor livre". `pointLight`/`ambientLight` cores → idem. Auto-rotate + `Autorotate` — manter. `<Canvas>` client-only via `dynamic ssr:false`. `hexPolygonsData` (mapa de países) vem de um JSON embutido na origem — manter. `WebGLRendererConfig` — manter.
- **Wire:** grupo `display`. e2e: 2 padrão + `<canvas>` presente.
- **Risco:** alto. Maior arquivo, three + drei + globe.gl-style loader, JSON de países pesado.

</details>

---

## Status de execução

| Batch | Componente             | Estado                                                                                                                      |
| ----- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| 10    | `world-map`            | ✅ feito — commit `a9d1e6a`, changelog `aceternity-batch-10`. Dep `dotted-map`.                                             |
| 11    | `sparkles`             | ✅ feito — commit `f5248bd`, changelog `aceternity-batch-11`. Deps `@tsparticles/react@3` + engine + slim (v4 mudou a API). |
| 12    | `canvas-reveal-effect` | ✅ feito — React 19 + R3F v9 + isolamento de tipo. changelog `aceternity-batch-12-13`. Deps `three` + `@react-three/fiber`. |
| 13    | `3d-globe`             | ✅ feito — mesmo passe. Deps `three` + `@react-three/fiber` + `@react-three/drei`. Textura de exemplo vem de unpkg.         |

### Como os batches 12–13 foram destravados (2026-09-10)

1. **React 18.3 → 19.3** (branch `chore/react-19`, 14 fixes de tipo mecânicos) — libera `@react-three/fiber@9`, que não depende mais do `react-reconciler@0.27` incompatível.
2. **Isolamento de tipo do R3F.** A augmentation global `declare module 'react' { namespace JSX { interface IntrinsicElements extends ThreeElements {} } }` do R3F v9 colapsa a resolução de props de todo componente polimórfico do app (`motion.div`, `<Icon>`, radix `<Slot>`, `as?: ElementType`) → ~50 erros de `tsc --noEmit` em arquivos sem relação com 3D. Solução:
   - `tsconfig.json` exclui os dirs R3F + `src/types/r3f-jsx.d.ts` → programa principal nunca vê `@react-three/fiber` → 0 poison.
   - `tsconfig.r3f.json` — passe isolado que typecheca SÓ os dirs R3F com a augmentation ligada. `pnpm typecheck` encadeia os dois.
   - Shim `src/components/r3f/<slug>.d.ts` (tipos à mão) + `.js` (re-export runtime). `_showcase.tsx` importa de `@/components/r3f/<slug>` — nunca de `@/components/ui/cn/<slug>` direto. Ver `src/components/r3f/README.md`.
   - Dirs dos componentes ficam 100% normais → `registry:build` os varre igual; consumidor do `npx kikitocn add` recebe a fonte real.
   - **Padrão reutilizável** pra toda a "leva de componentes 3D" futura — passos em `src/components/r3f/README.md`.

## Estado (2026-09-10)

`chore/react-19` mergeada em `main` (fast-forward) e **pushada** — `origin/main` @ `fa13634` (React 19.3 + batch 12–13 + infra de isolamento R3F). Deploy Vercel disparado.

## Decisões do usuário (2026-09-10)

- **`sparkles` + `particle-field`:** manter **os dois** — não consolidar. APIs distintas (tsparticles declarativo × motor 2D próprio).
- **`github-globe`:** descartado. Pro/401, sem fonte. Não volta.
- **Blocos/seções de página:** aprovada a **frente de design original** — ver `docs/component-import/page-blocks/PLAN.md`. Não é port da Aceternity (todos Pro/401); é design próprio do Kikito CN sobre os tokens.
- **Peers React 19 defasados** — resolvidos de verdade: `kbar` `0.1.0-beta.45` → `^1.0.0` (o 1.0 estável já declara peer `react ^17 || ^18 || ^19`; API compatível, tsc 0). `react-speech-kit` (abandonado, peer `react ^16.8`) **removido** — substituído por hook local `src/hooks/use-speech-synthesis.ts` (wrapper mínimo da Web Speech API); shim `src/@types/react-speech-kit.d.ts` apagado.

## Pendências

- **e2e dos 2 novos 3D:** rodado 2026-09-10 contra a :3005 (`PLAYWRIGHT_BASE_URL`) — ver commit. (portas 3000/3001 seguem ocupadas por Agora Vai / KEENER; `PLAYWRIGHT_BASE_URL=http://localhost:3005` contorna sem depender da 3000).
- **Textura do `3d-globe`:** default vem de `unpkg.com/three-globe/example/img/*`. OK pra showcase; consumidor passa `config.textureUrl` próprio.
