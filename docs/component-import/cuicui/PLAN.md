# cuicui.day — recon completo + plano de import

Fonte: <https://cuicui.day> · repo público **MIT** <https://github.com/damien-schneider/cuicui>
(monorepo, tudo em `packages/ui/cuicui/<seção>/<rota>/<variante>/`). Recon feito em 2026-09-10
via GitHub tree API — o `sitemap.xml` e a sidebar do site estão **desatualizados** (o repo
tem mais rotas que o site mostra). O repo é a fonte da verdade.

## O que dá pra pegar vs. o que não dá

**Dá pra pegar: tudo que é componente/hook/util.** Cada item tem a fonte `.tsx`/`.ts`
lida direto do GitHub (`gh api repos/damien-schneider/cuicui/contents/<path>`), licença
MIT, sem paywall/Pro/401. Não existe o problema que a Aceternity tinha (blocos 100% Pro).

**Não entra no port (não é componente reutilizável):**

| Bucket                      | Conteúdo                                                                                      | Por quê                                                                                                                        |
| --------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `tools/*` (5)               | `bezier-curve-generator`, `color-converter`, `css-selectors`, `form-builder`, `noise-creator` | apps de ferramenta interativa (páginas), não componente de biblioteca                                                          |
| `all-in-one-themes/` (1)    | `cuicui-default-style`                                                                        | arquivo de tema/tokens da cuicui — o Kikito CN tem os seus                                                                     |
| `snippets/*` (6 categorias) | `bash`, `css`, `html`, `javascript`, `regex`, `typescript`                                    | trechos de código de referência em MDX, não componentes. Se o time quiser, vira uma página de referência à parte — não é port. |

## Inventário — 146 variantes de componente + 37 hooks + 5 utils

Contagem por seção do repo: application-ui **27**, common-ui **28**, hooks **37**,
marketing-ui **17**, other **31**, utils **5** (`+` tools 5 e themes 1 fora do escopo).

Cada linha abaixo = uma variante no repo cuicui. **Decisão 0** = novo componente CN
vs. variante nova numa página CN que já existe (regra do usuário: implementar na mesma
página como outro `type`/variante, pra ter tudo).

### application-ui (27)

| cuicui rota / variante                     | Decisão 0 (CN alvo)                                                       |
| ------------------------------------------ | ------------------------------------------------------------------------- |
| action-menu / advanced-bottom-action-menu  | **novo** — bottom action sheet (grupo `overlays`)                         |
| alert / modern-glassy-alert                | variante de `alert`                                                       |
| alert / simple-alert                       | variante de `alert`                                                       |
| authentication / half-sided-glassmorphism  | **novo** — layout de tela de auth (candidato a `blocks`, ver page-blocks) |
| banners / floating-growing-banner          | variante de `banner` / `sticky-banner`                                    |
| battery / battery-indicator                | **novo** — `battery` (grupo `display` ou `charts`)                        |
| code / advanced-code-block                 | variante de `code-block`                                                  |
| code / code-card                           | variante de `code-block`                                                  |
| code / code-snippet                        | variante de `code-block`                                                  |
| code / inline-code                         | variante de `code-block` (ou `tag`/`kbd` inline)                          |
| color-picker / arc-color-picker            | variante de `color-picker`                                                |
| context-menu / mac-os-context-menu         | variante de `context-menu`                                                |
| cookie-banner / simple-cookie-banner       | **novo** — `cookie-banner` (grupo `feedback`)                             |
| dropdown-menu / mac-os-dropdown            | variante de `dropdown-menu`                                               |
| kbd / modern-3d-kbd                        | variante de `kbd`                                                         |
| kbd / modern-detailed-kbd                  | variante de `kbd`                                                         |
| notification / dynamic-island-notification | variante de `toast` (estilo Dynamic Island)                               |
| search-bars / growing-search               | variante de `search-input`                                                |
| settings / dynamic-settings                | **novo** — painel de settings (grupo `display`/`layout`)                  |
| signature / react-signature                | variante/dup de `signature-pad` — avaliar antes                           |
| sliders / elastic-slider                   | variante de `slider`                                                      |
| sliders / simple-modern-slider             | variante de `slider`                                                      |
| static-steppers / code                     | variante de `stepper` / `progress-steps`                                  |
| table-of-contents / modul-inspired         | variante de `table-of-contents`                                           |
| theme / pill-switch-theme                  | variante de `theme-selector`                                              |
| theme / theme-switcher                     | variante de `theme-selector`                                              |
| tree / recursive-tree                      | variante de `tree-view`                                                   |

### common-ui (28)

| cuicui rota / variante                 | Decisão 0                                                      |
| -------------------------------------- | -------------------------------------------------------------- |
| badges / advanced-badges               | variante de `badge`                                            |
| badges / clerk-badge                   | variante de `badge`                                            |
| badges / modern-simple-badges          | variante de `badge`                                            |
| blockquotes / modern-simple-quote      | variante de `quote-block`                                      |
| buttons / before-effect-button         | variante de `button`                                           |
| buttons / call-to-action-button        | variante de `button`                                           |
| buttons / dual-action-button           | variante de `split-button` / `button-group`                    |
| buttons / github-stars                 | **novo** — botão de GitHub stars com contador (grupo `inputs`) |
| buttons / growing-button               | variante de `button`                                           |
| buttons / magnetic-button              | dup de `magnetic-button` — pular ou virar variante             |
| buttons / modern-animated-button       | variante de `button`                                           |
| buttons / shiny-rotating-border-button | variante de `moving-border`                                    |
| cards / dynamic-square-background      | variante de `card` / `glow-card`                               |
| cards / hover-effect-card              | variante de `card-hover-effect`                                |
| cards / modern-inner-shadow            | variante de `card` / `glass-card`                              |
| cards / notification-card              | **novo** — card de notificação (grupo `display`)               |
| cards / testimony-card                 | variante de `animated-testimonials` / `user-card`              |
| checkboxes / simple-checkbox           | dup de `checkbox` — pular                                      |
| inputs / droppable-file                | variante de `file-upload`                                      |
| inputs / modern-simple-input           | dup de `input` — pular                                         |
| loaders / spinner-loader               | variante de `spinner`                                          |
| loaders / three-dot-simple-loader      | variante de `spinner`                                          |
| navbar / simple-with-cta               | variante de `navbar-menu` (candidato a `blocks`)               |
| navigation / mac-dock                  | variante de `dock`                                             |
| navigation / side-menu-smooth-hover    | variante de `vertical-nav` / `sidebar`                         |
| navigation / vercel-navigation         | variante de `navigation-menu`                                  |
| skeletons / classic-pulse              | variante de `skeleton`                                         |
| skeletons / shiny-gradient             | variante de `skeleton`                                         |

### marketing-ui (17) — alinhar com a frente **page-blocks**

Estas seções são exatamente o material da frente `docs/component-import/page-blocks/PLAN.md`
(design original). O código da cuicui aqui serve de **referência de layout**, não port 1:1 —
mas como é MIT, dá pra usar como base e adaptar aos tokens.

| cuicui rota / variante                     | Decisão 0                                                  |
| ------------------------------------------ | ---------------------------------------------------------- |
| carousels / cylindric-3d-carousel          | variante de `carousel`                                     |
| carousels / simple-carousel                | variante de `carousel`                                     |
| features / animated-cards                  | bloco `feature-grid` (variante)                            |
| features / feature-four-images             | bloco `feature-grid` (variante)                            |
| features / stack                           | bloco `feature-grid` (variante)                            |
| footer / sticky-footer                     | bloco `footer` (variante)                                  |
| pricing-tables / gradient                  | bloco `pricing` (variante) / `price-table`                 |
| pricing-tables / many-offers               | bloco `pricing` (variante)                                 |
| questions-and-answers / full-section       | bloco `faq` (variante)                                     |
| questions-and-answers / gradient-qna       | bloco `faq` (variante)                                     |
| questions-and-answers / messaging-like-qna | bloco `faq` (variante)                                     |
| statistics / animated-counter              | variante de `stat` / `animated-number`                     |
| statistics / animated-on-scroll            | variante de `stat` / bloco `stats`                         |
| statistics / increase-to-value             | variante de `animated-number`                              |
| statistics / trigger-on-scroll             | variante de `scroll-reveal` + `stat`                       |
| testimonials / marquee                     | variante de `infinite-moving-cards` / bloco `testimonials` |
| testimonials / testimonials-component      | bloco `testimonials` (variante)                            |

### other (31)

| cuicui rota / variante                    | Decisão 0                                                              |
| ----------------------------------------- | ---------------------------------------------------------------------- |
| books / modern-book-cover                 | **novo** — capa de livro 3D (grupo `display`)                          |
| creative-effects / animated-noise         | variante de `noise-background`                                         |
| creative-effects / border-trail           | **novo** — luz correndo na borda (grupo `display`)                     |
| creative-effects / bottom-blur-out        | **novo** — scrim de blur na base (grupo `backgrounds`/`display`)       |
| creative-effects / trailing-images        | **novo** — rastro de imagens seguindo o cursor (grupo `display`)       |
| creative-effects / wavy-line              | **novo** — linha ondulada animada (grupo `display`)                    |
| cursors / dynamic-cards                   | variante de `following-pointer`                                        |
| cursors / follow-cursor                   | variante de `following-pointer`                                        |
| equalizer / equalizer                     | **novo** — barras de equalizador animadas (grupo `display`)            |
| font-effects / glow-text                  | variante de `text-shine` / `text-gradient`                             |
| font-effects / variable-font-cursor       | **novo** — peso de fonte variável reagindo ao cursor (grupo `display`) |
| mock-ups / airpods                        | **novo** — mockup de device (grupo `display`)                          |
| mock-ups / laptops                        | **novo** — mockup de laptop (grupo `display`)                          |
| mock-ups / smartphone                     | **novo** — mockup de smartphone (grupo `display`)                      |
| patterns / dashed-pattern                 | variante de `grid-pattern`                                             |
| patterns / dots-pattern                   | variante de `grid-pattern`                                             |
| patterns / flickering-pattern             | variante de `grid-pattern`                                             |
| patterns / grid-pattern                   | dup de `grid-pattern` — pular ou virar variante base                   |
| patterns / lines-pattern                  | variante de `grid-pattern`                                             |
| patterns / moving-bands                   | **novo** — faixas diagonais em movimento (grupo `backgrounds`)         |
| qr-code / bar-code-generator              | **novo** — gerador de código de barras (grupo `display`)               |
| qr-code / qr-code-generator               | **novo** — gerador de QR code (grupo `display`)                        |
| text-animation / scramble-hover           | variante de `encrypted-text`                                           |
| text-animation / shiny-text               | dup de `text-shine` — pular                                            |
| text-animation / typewritter              | dup de `typewriter` — pular                                            |
| text-animation / word-list-swap           | variante de `flip-words` / `morphing-text`                             |
| transition-wrappers / animated-number     | dup de `animated-number` — pular                                       |
| transition-wrappers / blur-appear         | variante de `scroll-reveal` / `text-effect`                            |
| transition-wrappers / slide-in-on-scroll  | variante de `scroll-reveal`                                            |
| transition-wrappers / text-effect         | dup de `text-effect` — pular                                           |
| transition-wrappers / text-effect-wrapper | dup de `text-effect` — pular                                           |

### hooks (37) — 4 já existem no Kikito, 33 novos

Já em `src/hooks/`: **use-copy-to-clipboard**, **use-debounce**, **use-isomorphic-layout-effect**,
**use-window-size** — pular (ou comparar implementação e ficar com a melhor).

**33 novos:** use-auto-scroll, use-battery, use-bluetooth, use-click-outside, use-cookies,
use-counter, use-draggable, use-drop-zone, use-event-callback, use-event-listener,
use-first-visit, use-geolocation, use-history, use-in-view, use-input-value, use-key-press,
use-konami-code, use-local-storage, use-location, use-measure, use-memory, use-mouse,
use-network-status, use-online-status, use-rerender, use-session-storage, use-speech-to-text,
use-step, use-stopwatch, use-text-to-speech, use-throttle, use-video, use-window-scroll-position.

**Decidido (usuário, 2026-09-10):** hooks **publicáveis no registry** (grupo `hooks`,
`kikitocn add use-x`) **e** consumidos pelos próprios componentes `cn/`. Infra em
"Prep B" acima; batch `cuicui-hooks-00` monta a infra antes do `-01`.

### utils (5)

| cuicui        | Decisão 0                                                  |
| ------------- | ---------------------------------------------------------- |
| cn            | dup de `src/lib/utils.ts` `cn()` — pular                   |
| catch-error   | **novo** — helper `[err, data]` tuple (tiny)               |
| create-error  | **novo** — factory de erro tipado (tiny)                   |
| format-string | comparar com `src/lib/format.ts` — provável variante/merge |
| sleep         | **novo** — `sleep(ms)` (tiny)                              |

## Resumo dos números

| Bucket             | Total                                 | Já temos (pular) | Novo componente CN | Variante em página existente |
| ------------------ | ------------------------------------- | ---------------- | ------------------ | ---------------------------- |
| application-ui     | 27                                    | ~1               | ~5                 | ~21                          |
| common-ui          | 28                                    | ~3               | ~2                 | ~23                          |
| marketing-ui       | 17                                    | 0                | (via blocks)       | ~17                          |
| other              | 31                                    | ~6               | ~15                | ~10                          |
| hooks              | 37                                    | 4                | 33                 | —                            |
| utils              | 5                                     | 1                | 3                  | 1                            |
| **fora do escopo** | tools 5 · themes 1 · snippets (6 cat) | —                | —                  | —                            |

Ordem de grandeza: **~50 componentes novos** + **~90 variantes** + **33 hooks** + **3 utils**.

## Fluxo por item (mesmo dos batches Aceternity)

extrair (`gh api …/contents/<path>`) → Decisão 0 → adaptar tokens/tipografia/motion →
wire (cn-registry + registry-meta + `_showcase` + e2e) → `registry:build` → verificar
(`pnpm typecheck` [2 passes], `pnpm lint`, playwright chromium 1-worker
`PLAYWRIGHT_BASE_URL=http://localhost:3005`) → **1 entrada de changelog POR ITEM**
(regra não-negociável 2 do CLAUDE.md) → commit.

---

## Prep — uma vez, antes do batch 01

**A. Perfil de adaptação da cuicui** (confirmado inspecionando fontes 2026-09-10 — é
quase idêntico ao dos batches Aceternity):

| Origem cuicui                                                                                                         | Vira                                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `import { cn } from "@/cuicui/utils/cn"`                                                                              | `@/lib/utils`                                                                                                                                 |
| `import … from "@/cuicui/hooks/use-*"`                                                                                | `@/hooks/use-*` (portar o hook primeiro, ou usar o equivalente Kikito)                                                                        |
| paleta Tailwind crua (`bg-neutral-50`, `dark:bg-neutral-900`, `bg-amber-500`, `border-neutral-400/15`, `text-white`…) | tokens `--ks-*` / classes semânticas (`bg-base`, `bg-raised`, `border-rule`, `text-foreground`, accent `patina`/`warning`/…)                  |
| `rounded-xl` / `rounded-2xl` / `rounded-[Npx]`                                                                        | `--radius-*` (`rounded-(--radius-lg)` etc.)                                                                                                   |
| `text-sm` / `text-xl` / `text-[Npx]`                                                                                  | tokens de tipografia (`.body-callout`, `.heading-05`…)                                                                                        |
| `motion/react` (JÁ é o pacote do Kikito)                                                                              | manter; número mágico em `transition`/spring → preset de `@/lib/motion` ou `const` nomeada no módulo (mesmo carve-out dos batches Aceternity) |
| `lucide-react`                                                                                                        | manter (o dashboard já usa) **ou** inline SVG se o padrão do grupo `cn/` for inline — decidir por grupo                                       |
| `export default`                                                                                                      | `export const <Pascal>` nomeado                                                                                                               |
| shader/`<canvas>`/`fillStyle`                                                                                         | exceção documentada com comentário (igual CLAUDE.md)                                                                                          |

**B. Arquitetura dos hooks — DECIDIDO (usuário, 2026-09-10):** os hooks são
**publicáveis no registry** (`kikitocn add use-mouse`) **E** usados pelos nossos próprios
componentes `cn/`. Infra necessária (batch `cuicui-hooks-00`, antes do `-01`):

1. **Onde vivem:** `src/hooks/cn/<use-x>/` — dir próprio por hook (`index.ts` com o hook
   nomeado + `<use-x>.types.ts` se precisar). Separado dos hooks internos do dashboard
   (`src/hooks/use-data-grid` etc.) pra o scan do registry não arrastar o que é
   dashboard-only. `_showcase.tsx` ganha uma demo por hook (grupo `hooks`).
2. **`CN_GROUPS`** (`src/lib/cn-registry.tsx`): novo `{ id: "hooks", label: "Hooks",
description: "React hooks para composição", icon: "🪝" }`. `check-registry-sync.mjs`
   passa a aceitar automaticamente (lê de `CN_GROUPS`).
3. **`build-registry.mjs`:** novo `buildHook(name)` espelhando `buildLib` — lê
   `src/hooks/cn/<name>/*.ts`, `type: "registry:hook"` (ou `registry:lib`), `group: "hooks"`.
   `main()` varre `src/hooks/cn/*` além de `CN_DIR`. `HOOKS` list em `registry-meta.mjs`
   (título/descrição por hook), igual `COMPONENT_META`.
4. **Detecção de import** (pra um componente `cn/` puxar o hook automaticamente): em
   `parseImports`, estender `sharedLibDep(mod)` — `@/hooks/cn/use-x` (ou `@/hooks/use-x`)
   → `registryDep "use-x"`. Assim `DynamicIslandNotification` importando
   `@/hooks/cn/use-measure` já sai com `use-measure` em `registryDependencies` do JSON, e
   `kikitocn add dynamic-island-notification` instala o hook junto — mesmo mecanismo de
   `@/lib/motion` hoje.
5. **`registry:lib` empacota junto:** conferir se o CLI (`kikitocn add`) resolve
   `registry:hook` como resolve `registry:lib`/`registry:file` (ver
   `docs/design-system-maintenance/registry-shared-libs/PLAN.md`). Se não, adaptar o
   resolver do CLI.
6. **Consumo interno:** componentes `cn/` importam `@/hooks/cn/use-x` direto. Os 4 que já
   existem em `src/hooks/` (`use-copy-to-clipboard`, `use-debounce`,
   `use-isomorphic-layout-effect`, `use-window-size`) — mover pra `src/hooks/cn/`,
   comparar impl com a da cuicui, ficar com a melhor, e reapontar os imports internos que
   já usavam.

---

## Plano por seção

Ordem geral: **utils → hooks → application-ui → common-ui → other**. `marketing-ui`
não tem batch próprio — cada rota vira variante de um bloco da frente
`../page-blocks/PLAN.md` (ver "marketing-ui" no fim).

### application-ui — 4 batches (`cuicui-app-01..04`)

| Batch                   | Itens                                                                                                                                                               | Nota                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cuicui-app-01`         | `alert`×2, `banners/floating-growing-banner`, `code`×4                                                                                                              | tudo variante; `code/*` no `code-block` como `variant` (`advanced`/`card`/`snippet`/`inline`). Baixo risco.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `cuicui-app-02`         | `color-picker/arc`, `context-menu/mac-os`, `dropdown-menu/mac-os`, `kbd`×2, `search-bars/growing-search`, `table-of-contents/modul-inspired`, `tree/recursive-tree` | variantes; `mac-os-*` são estilo de skin — entram como `variant="macos"`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `cuicui-app-03`         | `sliders`×2, `theme`×2, `static-steppers/code`, `notification/dynamic-island`                                                                                       | variantes; dynamic-island vira `variant` do `toast` (usa `useMeasure` → portar hook antes ou usar `useResizeObserver` do Kikito).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `cuicui-app-04` (novos) | `action-menu/advanced-bottom-action-menu`, `battery/battery-indicator`, `cookie-banner/simple`, `settings/dynamic-settings`                                         | ✅ feito (2026-09-11). 4 componentes novos: `action-menu` (overlays), `battery-indicator` (display), `cookie-banner` (feedback), `settings-panel` (display). `authentication/half-sided-glassmorphism` → confirmado no repo fonte, deferido pra frente `page-blocks` (bloco `auth`), não portado. `signature/react-signature` → comparado com `signature-pad` existente: mesma capacidade central (captura de assinatura + limpar + salvar); a diferença real (saída SVG com afinamento de traço via `@uiw/react-signature`, copiar-como-SVG) exigiria uma dependência npm nova só por isso — pulado, não virou variante. |

### common-ui — 4 batches (`cuicui-common-01..04`)

| Batch              | Itens                                                                                                                                                                                                                                    | Nota                                                                                      |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `cuicui-common-01` | `buttons`×4 (`before-effect`, `call-to-action`, `growing`, `modern-animated`)                                                                                                                                                            | variantes de `button`. `magnetic-button` = **dup** (pular).                               |
| `cuicui-common-02` | `buttons/dual-action` (→ `split-button`), `buttons/shiny-rotating-border` (→ `moving-border` variante), `buttons/github-stars` (**novo**), `badges`×3, `blockquotes/modern-simple-quote`                                                 | mix variante + 1 novo.                                                                    |
| `cuicui-common-03` | `cards`×5 (`dynamic-square-background`, `hover-effect-card`, `modern-inner-shadow`, `notification-card` **novo**, `testimony-card`), `skeletons`×2, `loaders`×2                                                                          | maioria variante; `notification-card` novo.                                               |
| `cuicui-common-04` | `inputs/droppable-file` (→ `file-upload` variante), `navbar/simple-with-cta` (→ `navbar-menu`; candidato a `blocks`), `navigation`×3 (`mac-dock`→`dock`, `side-menu-smooth-hover`→`vertical-nav`, `vercel-navigation`→`navigation-menu`) | variantes. `checkboxes/simple-checkbox` e `inputs/modern-simple-input` = **dup** (pular). |

### other — 4 batches (`cuicui-other-01..04`)

| Batch                                      | Itens                                                                                                                                                                                                                                                                                                   | Nota                                                                                                                                                         |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `cuicui-other-01` (patterns)               | `patterns`×6 (`dashed`, `dots`, `flickering`, `lines` → variantes de `grid-pattern`; `moving-bands` **novo** `backgrounds`; `grid` = dup base, virar `variant="grid"`)                                                                                                                                  | SVG/`<canvas>` — cor via `--ks-rule`/`text-faint`, exceção onde precisar.                                                                                    |
| `cuicui-other-02` (efeitos de texto/fonte) | `text-animation/scramble-hover` (→ `encrypted-text` variante), `text-animation/word-list-swap` (→ `flip-words`/`morphing-text` variante), `font-effects/glow-text` (→ `text-shine` variante), `font-effects/variable-font-cursor` (**novo**)                                                            | `shiny-text`, `typewritter` = **dup** (pular).                                                                                                               |
| `cuicui-other-03` (movimento/cursor)       | `creative-effects`×5 (`animated-noise`→`noise-background` variante; `border-trail`, `bottom-blur-out`, `trailing-images`, `wavy-line` = **novos**), `cursors`×2 (→ `following-pointer` variantes), `transition-wrappers/blur-appear` + `slide-in-on-scroll` (→ `scroll-reveal`/`text-effect` variantes) | `transition-wrappers/{animated-number,text-effect,text-effect-wrapper}` = **dup** (pular).                                                                   |
| `cuicui-other-04` (novos autônomos)        | `books/modern-book-cover`, `equalizer/equalizer`, `mock-ups`×3 (`airpods`, `laptops`, `smartphone`), `qr-code`×2 (`qr-code-generator`, `bar-code-generator`)                                                                                                                                            | 7 componentes novos. `qr-code` e `bar-code` provavelmente puxam lib de geração — checar dep (candidato a `NPM_DEP_MAP`). `mock-ups` = CSS/SVG puro, sem dep. |

### hooks — `cuicui-hooks-00` (infra) + `-01..03`

`cuicui-hooks-00`: monta a infra de hooks publicáveis (Prep B, passos 1–6) — grupo
`hooks` em `CN_GROUPS`, `buildHook` no `build-registry.mjs`, `HOOKS` em
`registry-meta.mjs`, `sharedLibDep` reconhecendo `@/hooks/cn/*`, mover os 4 hooks que já
existem pra `src/hooks/cn/`. Sem componente novo — é infra + 4 hooks migrados. 1 changelog
("Nova categoria: Hooks").

Depois, 33 hooks novos em 3 batches (4 já existem: `use-copy-to-clipboard`, `use-debounce`,
`use-isomorphic-layout-effect`, `use-window-size` — migrados no `-00`, comparar impl com a
da cuicui e ficar com a melhor).

| Batch             | Hooks                                                                                                                                                                                                     | Tema                                            |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `cuicui-hooks-01` | use-battery, use-bluetooth, use-geolocation, use-network-status, use-online-status, use-memory, use-video, use-speech-to-text, use-text-to-speech                                                         | APIs do browser (feature-detect + fallback SSR) |
| `cuicui-hooks-02` | use-click-outside, use-event-listener, use-event-callback, use-key-press, use-konami-code, use-in-view, use-measure, use-mouse, use-window-scroll-position, use-draggable, use-drop-zone, use-auto-scroll | DOM / eventos / observers                       |
| `cuicui-hooks-03` | use-counter, use-step, use-stopwatch, use-throttle, use-cookies, use-local-storage, use-session-storage, use-history, use-location, use-first-visit, use-input-value, use-rerender                        | estado / storage / navegação                    |

Cada hook: SSR-safe (`typeof window`), tipado, sem dep nova (exceto o que a origem já
usa). e2e leve por hook (monta a demo, sem crash). 1 changelog por hook.

### utils — 1 batch (`cuicui-utils-01`)

`catch-error` (`[error, data]` tuple), `create-error` (factory tipado), `sleep(ms)`.
Vão pra `src/lib/` (ou `src/lib/utils/`). `format-string` → comparar com
`src/lib/format.ts`; provável merge, não item separado. `cn` = **dup** (pular).
1 changelog só se algum for exposto no catálogo; senão, é infra (sem changelog).

### marketing-ui — sem batch próprio, alimenta `../page-blocks/PLAN.md`

| cuicui                    | Bloco alvo (page-blocks)                                  |
| ------------------------- | --------------------------------------------------------- |
| `features`×3              | `feature-grid` — 3 variantes                              |
| `footer/sticky-footer`    | `footer` — variante                                       |
| `pricing-tables`×2        | `pricing` — 2 variantes (+ `price-table` no `cn/`)        |
| `questions-and-answers`×3 | `faq` — 3 variantes                                       |
| `statistics`×4            | `stats` — variantes (+ `animated-number`/`stat` no `cn/`) |
| `testimonials`×2          | `testimonials` — variantes                                |
| `carousels`×2             | variantes de `carousel` (esse fica no `cn/`, não é bloco) |

Quando a frente page-blocks rodar, usar o código cuicio dessas rotas como **base de
layout** (MIT), adaptado aos tokens — não port 1:1, mas acelera.

---

## Ordem de execução consolidada

1. `cuicui-utils-01` (destrava componentes/hooks que usam esses helpers)
2. `cuicui-hooks-00` (infra de hooks publicáveis) → `cuicui-hooks-01..03` (33 hooks)
3. `cuicui-app-01..04`
4. `cuicui-common-01..04`
5. `cuicui-other-01..04`
6. `marketing-ui` junto da frente page-blocks

~16 batches de componente + 1 infra + 3 de hooks + 1 de utils = **21 batches**.

## Status

- [x] Recon completo (2026-09-10)
- [x] Plano por seção (2026-09-10)
- [x] Decisão B: hooks **publicáveis no registry** + consumidos pelos componentes `cn/` (2026-09-10)
- [x] `cuicui-utils-01`
- [x] `cuicui-hooks-00` (infra) + `-01..03`
- [x] `cuicui-app-01..04` — application-ui **fechado** (2026-09-11): `cuicui-app-04` foi o
      último batch, entregando os 4 componentes novos autônomos (`action-menu`,
      `battery-indicator`, `cookie-banner`, `settings-panel`). `authentication/half-sided-glassmorphism`
      ficou de fora — deferido pra `page-blocks` por ser layout de tela inteira, não
      widget reutilizável. `signature/react-signature` ficou de fora — comparado com o
      `signature-pad` já existente, a diferença real (SVG + afinamento de traço via lib
      `@uiw/react-signature`) não justificou puxar uma dependência nova só pra este batch.
- [x] `cuicui-common-01..04` — common-ui **fechado** (2026-09-11): `cuicui-common-04` foi
      o último batch, entregando `droppable-file` (absorvido por `file-upload`),
      `simple-with-cta` (absorvido por `navbar-menu`), `mac-dock` (absorvido por `dock` —
      comparado linha a linha com o `Dock.tsx` existente antes de portar; mantido por ser
      mecanismo genuinamente diferente, magnificação discreta via CSS `:hover` vs. o
      rastreamento contínuo de proximidade do mouse já existente), `side-menu-smooth-hover`
      (absorvido por `vertical-nav`) e `vercel-navigation` (absorvido por `navigation-menu`,
      unificando as duas variantes hover/click da origem numa prop `trigger`).
      `checkboxes/simple-checkbox` e `inputs/modern-simple-input` confirmados como
      duplicados do `Checkbox.tsx`/`Input.tsx` existentes — pulados, não portados.
- [x] `cuicui-other-01..04` — other **fechado** (2026-09-15): `cuicui-other-04` foi o
      último batch, entregando os 7 componentes novos autônomos que faltavam
      (`modern-book-cover`, `equalizer`, `airpods-mockup`, `laptop-mockup`,
      `smartphone-mockup`, `qr-code-generator`, `bar-code-generator`). Os 6 primeiros
      já tinham sido escritos numa sessão anterior interrompida por rate-limit
      (retomada nesta sessão, revisados e mantidos); `bar-code-generator` foi escrito
      do zero (dependência nova `jsbarcode`, par do `qr-code-generator` que usa
      `qrcode.react`). Revisão encontrou e corrigiu 1 bug real herdado (`var(--ks-canvas)`
      nunca definida em `kikitocn-tokens.css`, trocada pela CSS var real —
      `var(--ks-lacquer-deep)` — que `bg-canvas` resolve) nos 2 componentes que a usavam
      neste batch; o mesmo bug segue presente em 3 componentes publicados em batches
      anteriores (`mask-container`, `gooey-input`, `sticky-scroll`), fora do escopo
      deste batch — sinalizado à parte.

**Com isso, o escopo de porte de componentes do catálogo cuicui.day está FECHADO**:
`application-ui` (27), `common-ui` (28), `hooks` (37), `other` (31) e `utils` (5) —
todos os batches acima entregues e verificados. A única frente que resta do recon
original é `marketing-ui` (17 itens) que, por decisão já registrada acima ("sem
batch próprio"), não vira port 1:1 — alimenta a frente separada
`docs/component-import/page-blocks/PLAN.md` (design original sobre os tokens do
Kikito CN, usando o código da cuicui só como referência de layout). Essa é a única
linha em aberto herdada deste plano; não faz parte do escopo de porte de componentes.

- [ ] `marketing-ui` → page-blocks (única frente aberta — ver nota acima)
