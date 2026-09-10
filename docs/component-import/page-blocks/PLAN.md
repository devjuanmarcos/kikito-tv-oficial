# Page Blocks — frente de design original do Kikito CN

Aprovado pelo usuário em 2026-09-10. **Não é port.** Os blocos/seções da Aceternity
UI são 100% Pro/401 — sem fonte acessível, e reconstruir layout pago de
screenshot/memória seria reproduzir material com direitos. Esta frente é design
**original** do Kikito CN: seções de página inteiras, montadas sobre os tokens
(`--ks-*`, tipografia, radius, spacing, motion, borda) e compostas a partir dos
~294 primitivos que já existem em `src/components/ui/cn/**`.

## Objetivo

Preencher os âncoras `/cn#blocos` (hoje links mortos em `cn-header.tsx`) com
seções prontas pra colar numa landing: hero, pricing, CTA, feature grid, footer,
FAQ, depoimentos, stats, logo cloud, newsletter. O usuário do `npx kikitocn add`
instala um bloco e tem uma seção inteira, responsiva e nos dois temas, sem montar
do zero.

## Não-objetivos

- Não é página inteira montada (isso é a frente **Templates**, `/cn#templates` —
  outra trilha, provavelmente composição de blocos).
- Não copiar layout de nenhuma biblioteca paga. Referência visual = padrões
  genéricos de landing (hero centralizado, pricing 3 colunas, etc.), não um
  design específico.
- Não introduzir dependência nova. Bloco é composição de primitivo CN + tokens.

## Arquitetura

- **Grupo novo `blocks`** em `CN_GROUPS` (`src/lib/cn-registry.tsx`) — label
  "Blocks", ícone a definir. Some ao `check-registry-sync.mjs` como grupo válido.
- Cada bloco vive em `src/components/ui/cn/blocks/<slug>/`:
  - `<Pascal>.tsx` — o bloco. **Só** compõe primitivos de `@/components/ui/cn/*`,
    elementos nativos e tokens. Zero hex, zero `text-sm`, zero `rounded-[Npx]`
    fora da escala — as mesmas regras do CLAUDE.md valem igual.
  - `<slug>.types.ts` — props. Todo bloco recebe `className?` e o conteúdo por
    prop (headline, itens, planos…), com defaults de exemplo pra renderizar
    sozinho no showcase.
  - `index.ts`.
- **Variantes:** cada bloco entrega 2–3 (`variant="centered" | "split" | ...`),
  não um layout único. Segue o padrão de escala-própria-do-componente do
  CLAUDE.md pra padding/gap por variante.
- **Responsivo + dark/light obrigatório** — gate visual do `/validate-component`
  aplica igual.
- **Registry:** `registry-meta.mjs` COMPONENT_META + `cn-registry.tsx` CN_REGISTRY
  (grupos batendo), `_showcase.tsx` demo, e2e. `registry:build`.
- **Changelog:** 1 entrada POR BLOCO (regra não-negociável 2 do CLAUDE.md), `href`
  `/pt/cn/blocks/<slug>`. Quando o grupo `blocks` estrear, 1 entrada extra
  "Nova categoria: Blocks" apontando pra `/pt/cn/blocks`.

## Blocos — ordem de prioridade

| #   | slug           | O que é                                                | Primitivos que provavelmente compõe                    |
| --- | -------------- | ------------------------------------------------------ | ------------------------------------------------------ |
| 1   | `hero`         | Título + subtítulo + CTAs + mídia/mockup. 3 variantes. | Button, Badge, `aurora-background`/`spotlight-new` opt |
| 2   | `pricing`      | 2–4 planos, destaque no recomendado, toggle mês/ano.   | Card, Button, Badge, Switch, Toggle                    |
| 3   | `cta`          | Faixa de conversão: headline curta + 1–2 botões.       | Button, `background-boxes`/gradient opt                |
| 4   | `feature-grid` | Grade de features com ícone + título + texto.          | Card, ícones inline                                    |
| 5   | `footer`       | Colunas de links + logo + social + copyright + locale. | Link, Separator, `native-select`/Direction             |
| 6   | `faq`          | Lista de perguntas expansíveis, 1–2 colunas.           | Accordion / MultiAccordion                             |
| 7   | `testimonials` | Grade/carrossel de depoimentos com avatar.             | `animated-testimonials`, `infinite-moving-cards`, Card |
| 8   | `stats`        | 3–4 números-chave com label.                           | `animated-number`, Card                                |
| 9   | `logo-cloud`   | Faixa de logos de clientes, estática ou em marquee.    | `infinite-moving-cards`, img                           |
| 10  | `newsletter`   | Campo de e-mail + botão + nota de privacidade.         | Input, Button, Form                                    |

## Fluxo por bloco (mesmo dos batches Aceternity, menos o "extrair")

design da variante → montar sobre primitivos + tokens → wire (cn-registry +
registry-meta + `_showcase` + e2e) → `registry:build` → verificar (`pnpm
typecheck`, `pnpm lint`, playwright chromium 1-worker — usar
`PLAYWRIGHT_BASE_URL=http://localhost:3005` enquanto :3000/:3001 estiverem
ocupadas) → **1 entrada de changelog por bloco** → commit.

## Milestone 1

Grupo `blocks` criado + `hero` (3 variantes) + `cta` (2 variantes) + entrada
"Nova categoria: Blocks". Valida o pipeline de bloco ponta a ponta antes de
escalar pros outros 8.

## Status

- [ ] Milestone 1 — grupo `blocks` + `hero` + `cta`
- [ ] Blocos 4–10
- [ ] Popular o âncora `/cn#blocos` na landing (`src/app/[locale]/cn/page.tsx`)
