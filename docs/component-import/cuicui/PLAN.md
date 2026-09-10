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

**Decisão de arquitetura pendente:** hoje `src/hooks/` é interno (não publicado no registry).
A cuicui publica hooks como itens de catálogo. Opções: (a) só copiar pra `src/hooks/` interno;
(b) criar grupo `hooks` no registry e publicar via `kikitocn add`. Recomendação: (b) se o
objetivo é o catálogo público ter "tudo".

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

extrair (`gh api …/contents/<path>`) → Decisão 0 → adaptar tokens/tipografia/motion
(`--ks-*`, `@/lib/motion`, canvas/GLSL = exceção documentada) → wire (cn-registry +
registry-meta + `_showcase` + e2e) → `registry:build` → verificar (`pnpm typecheck` [2
passes], `pnpm lint`, playwright chromium 1-worker `PLAYWRIGHT_BASE_URL=http://localhost:3005`)
→ **1 entrada de changelog POR ITEM** (regra não-negociável 2 do CLAUDE.md) → commit.

Batches sugeridos por seção (uma seção ≈ uma leva ≈ um commit), na ordem:
application-ui → common-ui → other → hooks → utils → marketing-ui (dobra na frente page-blocks).

## Status

- [x] Recon completo (2026-09-10)
- [ ] Decisão do usuário: grupo `hooks` publicável no registry? (arquitetura)
- [ ] Batch 01 — application-ui
- [ ] Batches 02+ — restante
