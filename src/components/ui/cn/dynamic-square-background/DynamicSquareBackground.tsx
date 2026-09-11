/**
 * DynamicSquareBackground — card de anúncio de feature/produto com fundo
 * animado de tiles (fade in/out escalonado) atrás do conteúdo. Variante de
 * `Card` (mesma família dos effects glass/glow/tilt/spotlight/gradient-border
 * já absorvidos por ele) — mas o padrão é decorativo e estático (grid de
 * tiles), não reativo à posição do mouse, então ganha componente próprio em
 * vez de mais um `effect=` interno do Card. Adaptado de cuicui.day
 * (common-ui/cards/dynamic-square-background), MIT.
 *
 * Adaptações:
 * - `border-neutral-400/20` → `border-rule`; `rounded-xl` → `rounded-(--radius-lg)`.
 * - Título `text-neutral-900 dark:text-neutral-100 text-xl` → `text-foreground
 *   .body-title` (1.25rem, match exato).
 * - Tag: `text-xs` → `.body-caption`; `border-neutral-900 dark:border-neutral-400`
 *   → `border-rule`; `rounded-xs` → `rounded-(--radius-xs)`.
 * - Descrição `text-neutral-500 dark:text-neutral-400` → `text-muted`.
 * - `<Link>` do next/link → `<a>` simples: o pacote publicado via
 *   `npx kikitocn add` não deve acoplar Next.js como peerDep quando um link
 *   nativo resolve igual (mesmo padrão já usado no `href` do `Card.tsx`).
 * - Botão: `border-neutral-500/15 bg-neutral-200/20 text-neutral-600
 *   dark:bg-neutral-500/20 dark:text-neutral-300` → `border-rule bg-raised/60
 *   text-foreground`, mantendo `backdrop-blur-md` (vidro real sobre o fundo
 *   animado — blur não tem token na tabela de cores/spacing). `rounded-lg`
 *   → `rounded-(--radius-base)` (8px, sem classe direta, ver CLAUDE.md).
 * - Tiles: `bg-sky-600/10 dark:bg-sky-400/15` → `bg-patina/10` (token único,
 *   já reage ao tema sozinho); linhas de grade `border-neutral-500/20` →
 *   `border-rule/60`.
 * - `px-8 py-4 gap-8` → `px-(--spacing-2xl) py-(--spacing-lg) gap-(--spacing-2xl)`.
 * - Delay do fade de cada tile: original usava `Math.random()` direto no
 *   render (bug de hydration mismatch client/server — mesma classe de
 *   problema documentada em `AnimatedTestimonials.tsx`). Trocado por uma
 *   fórmula determinística a partir do índice do tile.
 */
import { cn } from "@/lib/utils";

import type { DynamicSquareBackgroundProps } from "./dynamic-square-background.types";

const TILE_ROWS = 20;
const TILE_COLUMNS = 22;
const TILE_ANIMATION_DURATION = 14; // segundos
const TILE_DELAY_BUCKETS = 37; // primo próximo de rows*columns pra distribuir os delays sem padrão visível

function DecorativeTilesBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 flex select-none flex-wrap">
      {Array.from({ length: TILE_ROWS }).map((_, rowIndex) => (
        <div key={`ks-dsb-row-${rowIndex}`} className="flex h-4 w-full border-b border-dashed border-rule/60">
          {Array.from({ length: TILE_COLUMNS }).map((_, colIndex) => {
            const bucket = (rowIndex * TILE_COLUMNS + colIndex) % TILE_DELAY_BUCKETS;
            const delay = (bucket / TILE_DELAY_BUCKETS) * TILE_ANIMATION_DURATION;
            return (
              <div
                key={`ks-dsb-tile-${rowIndex}-${colIndex}`}
                className="relative h-4 w-[15px] border-r border-dashed border-rule/60"
              >
                <div
                  className="h-4 w-[15px] bg-patina/10"
                  style={{
                    opacity: 0,
                    animationName: "ks-dynamic-square-tiles",
                    animationIterationCount: "infinite",
                    animationTimingFunction: "ease",
                    animationDelay: `${delay}s`,
                    animationDuration: `${TILE_ANIMATION_DURATION}s`,
                  }}
                />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function DynamicSquareBackground({
  title,
  tag,
  description,
  buttonText,
  buttonHref,
  className,
}: DynamicSquareBackgroundProps) {
  return (
    <>
      <style>{`
        @keyframes ks-dynamic-square-tiles {
          0%, 40%, 80% { opacity: 0; }
          20%, 60% { opacity: 1; }
        }
      `}</style>
      <div
        className={cn(
          "relative flex w-80 flex-col gap-(--spacing-2xl) overflow-hidden rounded-(--radius-lg) border border-rule px-(--spacing-2xl) py-(--spacing-lg)",
          className
        )}
      >
        <DecorativeTilesBackground />
        <div className="z-20">
          <div>
            <h3 className="inline text-body-title font-semibold text-foreground">{title}</h3>
            <span className="ml-2 inline-block rounded-(--radius-xs) border border-rule px-(--spacing-3xs) align-top text-body-caption font-medium uppercase tracking-tight text-faint">
              {tag}
            </span>
          </div>
          <p className="mt-(--spacing-3xs) text-body-callout text-muted">{description}</p>
        </div>
        <a
          className="z-20 inline-flex h-12 w-full items-center justify-center rounded-(--radius-base) border border-rule bg-raised/60 text-body-callout font-medium text-foreground backdrop-blur-md transition-colors hover:bg-raised"
          href={buttonHref}
        >
          {buttonText}
        </a>
      </div>
    </>
  );
}
