# Importação de componentes — Aceternity UI

Usuário pediu (2026-09-03) uma leva de 16 componentes específicos da [Aceternity UI](https://ui.aceternity.com) como prioridade, com o objetivo final declarado de trazer **a biblioteca inteira** pra Kikito CN, adaptada com nossos tokens/motion. Este doc rastreia o método de extração e o status de cada um — segue o mesmo formato de `../new-components/PLAN.md`.

## Método de extração (sem instalar nada)

A ideia original do usuário era instalar via CLI, extrair e depois desinstalar. Achado real: não precisa — a Aceternity publica um **registry compatível com shadcn** (mesmo formato do `kikitocn add`), e o JSON de cada componente é público via HTTP:

```bash
curl -sL "https://ui.aceternity.com/registry/<slug>.json" -o "<slug>.json"
```

O JSON tem `files[].content` com o source **completo** (não é preview truncado). Um componente pode depender de outro registry item via `registryDependencies` (ex.: `expandable-card-demo-standard` depende de `use-outside-click.json`) — checar esse campo antes de considerar a extração completa.

**Achados de nomenclatura** (o slug na URL da página `/components/<slug>` nem sempre bate com o slug do registry):

- `expandable-card` → o registry real é `expandable-card-demo-standard` (nome do componente de EXEMPLO, não do primitivo) — descoberto via a página web, que mostra o comando de instalação com o nome certo.
- `shooting-stars-and-stars-background` → 2 componentes separados: `shooting-stars` + `stars-background`.
- Componentes **Pro** (pagos) retornam `401 Unauthorized` do registry — não dá pra extrair sem assinatura. Nenhum dos 16 pedidos caiu nessa (todos abertos), mas vai acontecer eventualmente ao cobrir a biblioteca inteira.

## Decisão 0 — novo vs. variante de algo que já existe

Mesmo processo do `/import-component` — cruzar contra o registry antes de portar. Achados reais desta rodada:

| Componente Aceternity                                                                                                                                      | Existe primo na Kikito CN?                                                    | Decisão                                                                                                                                                                               |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `terminal`                                                                                                                                                 | `cn/terminal-block` (lista estática de linhas)                                | **Novo** — origem é simulação de digitação char-a-char com som de teclado + highlight de sintaxe bash; mecanismo totalmente diferente                                                 |
| `timeline`                                                                                                                                                 | `cn/timeline` (variant "scroll" = cards alternados estáticos, apesar do nome) | **Variant nova** no Super `Timeline` (`variant="scroll-progress"`) — a origem é scroll real (`useScroll`/`useTransform`) com linha crescendo, nosso "scroll" atual não tem nada disso |
| `loader` (5 variantes)                                                                                                                                     | `cn/spinner` (variants ring/orbital)                                          | **Variantes novas** no `Spinner` — mesmo conceito ("indicador de carregamento"), só mais formas                                                                                       |
| `card-hover-effect`                                                                                                                                        | `glow-card`/`tilt-card`/`spotlight` (todos mouse-tracking)                    | **Novo** — mecanismo é `layoutId` compartilhado entre cards do MESMO grid (highlight desliza de card pra card), não iluminação por cursor num card isolado                            |
| `animated-tooltip`                                                                                                                                         | `tooltip`/`avatar-group`                                                      | **Novo** — cluster de avatares com tooltip de spring physics que segue X do cursor dentro do avatar, nenhum dos dois faz isso                                                         |
| `link-preview`                                                                                                                                             | `hover-card`                                                                  | **Novo** — renderiza preview real de uma URL (screenshot/iframe), `hover-card` é conteúdo manual                                                                                      |
| `images-badge`                                                                                                                                             | `avatar-group`                                                                | **Novo** — pasta 3D que abre em leque com física de mola, nada a ver com stack de avatares                                                                                            |
| `keyboard`                                                                                                                                                 | `keyboard-shortcuts` (lista de atalhos)                                       | **Novo** — teclado QWERTY visual completo, conceito diferente                                                                                                                         |
| macbook-scroll, webcam-pixel-grid, shooting-stars, stars-background, expandable-card, focus-cards, multi-step-loader, following-pointer, pointer-highlight | nenhum                                                                        | **Novo**, sem ambiguidade                                                                                                                                                             |

## ✅ Feitos

| Nome origem      | Componente Kikito CN                       | Grupo   | O que mudou em relação à origem                                                                                                                                                                                                                                                                                                                                                                       |
| ---------------- | ------------------------------------------ | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `macbook-scroll` | `display/macbook-scroll` — `MacbookScroll` | display | `@tabler/icons-react` (19 ícones) → SVG inline. Chassi/teclado mantidos com cor literal (mockup de hardware, mesma exceção de `warp-background`). `AceternityLogo` removida → prop `closedLidBadge`. Overlay de fade e cor do título usam token (`bg-canvas`/`text-foreground`). Keypad inteiro `aria-hidden` (achado real: 19 ícones sem isso contavam como `role=img` na árvore de acessibilidade). |

## ⏳ Pendentes (ordem de prioridade dada pelo usuário)

1. `webcam-pixel-grid`
2. `images-badge`
3. `shooting-stars` + `stars-background` (juntos, mesma categoria "Backgrounds")
4. `keyboard`
5. `terminal` → vira `terminal-typewriter` (nome não pode colidir com `terminal-block`)
6. `card-hover-effect`
7. `expandable-card` (registry real: `expandable-card-demo-standard` + dep `use-outside-click`)
8. `focus-cards`
9. `multi-step-loader`
10. `loader` → variantes novas no `Spinner`, não componente novo
11. `animated-tooltip`
12. `link-preview`
13. `timeline` → variant nova no Super `Timeline`, não componente novo
14. `following-pointer`
15. `pointer-highlight`

Depois desta leva: continuar cobrindo o resto do catálogo Aceternity (objetivo declarado do usuário), aplicando o mesmo processo — checar Decisão 0 antes de portar cada um.

## Nota — achado de inconsistência com doc antigo

`../new-components/PLAN.md` (rodada anterior, biblioteca vendorizada diferente — não é este projeto Aceternity) tinha marcado `toggle.tsx`, `native-select.tsx` e `direction.tsx` como "descartados, redundante com Switch/Select existente". Nesta sessão (2026-09-03), numa varredura à parte contra o **shadcn/ui oficial**, os 3 foram construídos mesmo assim como componentes novos genuinamente distintos (`Toggle` = botão aria-pressed isolado ≠ `Switch`; `NativeSelect` = `<select>` nativo pro picker mobile ≠ listbox customizado; `Direction` = provider de LTR/RTL real, ainda que fino). A conclusão antiga parece ter sido apressada (confundiu Toggle com Switch). Não revertido — os 3 já estão em produção e documentados no changelog público. Deixado registrado aqui pra não confundir quem ler o doc antigo depois.
