/**
 * ModernInnerShadowCard — card simples com contorno sutil e um inner-shadow
 * que lê como "luz pegando a borda" (efeito mais visível no dark mode).
 * Sem glass/blur nenhum — por isso vira variante de `card` (plain container),
 * não de `glass-card`. Adaptado de cuicui.day
 * (common-ui/cards/modern-inner-shadow), MIT.
 *
 * Adaptações:
 * - `rounded-2xl` → `rounded-(--radius-lg)`.
 * - `border-neutral-500/10 dark:border-white/10` → `border-rule`.
 * - `bg-gray-50 dark:bg-neutral-800/80` → `bg-raised` (token de superfície,
 *   já reage ao tema sozinho).
 * - Inner-shadow original só existia no dark mode (`dark:shadow-[...
 *   rgba(248,248,248,0.06)_inset]`). Trocado por `color-mix(in srgb, white
 *   6%, transparent)` sempre ativo: sobre `bg-raised` claro (light mode) o
 *   brilho branco a 6% soma quase nada (visualmente neutro), preservando o
 *   comportamento original de "só percebido no escuro" sem duplicar regra
 *   por tema. Exceção documentada: precisa ser literal-branco pra funcionar
 *   como reflexo de luz, mesma categoria já usada pelo glare do
 *   `TiltCardImpl` em `Card.tsx`.
 * - Título `text-xl` → `.body-title`; corpo `text-sm` → `.body-callout`.
 * - `text-gray-600 dark:text-gray-300` → `text-foreground`; `text-gray-400`
 *   → `text-muted`; placeholder `text-neutral-500/20` → `text-faint/25`.
 * - `p-6` → `p-(--spacing-xl)` (1.5rem, match exato); `mb-2` →
 *   `mb-(--spacing-sm)` (0.5rem, match exato).
 */
import { cn } from "@/lib/utils";

import type { ModernInnerShadowCardProps } from "./modern-inner-shadow.types";

export function ModernInnerShadowCard({
  title = "Damn good card",
  description = "This card is better in dark mode. It has a nice inner shadow and a nice border. It's a good modern card.",
  placeholder = "To replace with some content",
  className,
  style,
}: ModernInnerShadowCardProps) {
  return (
    <div
      className={cn(
        "group max-w-sm rounded-(--radius-lg) border border-rule bg-raised p-(--spacing-xl)",
        "transform-gpu transition-transform hover:scale-[1.01]",
        className
      )}
      style={{
        boxShadow: "inset 2px 4px 16px 0 color-mix(in srgb, white 6%, transparent)",
        ...style,
      }}
    >
      <div className="h-40 translate-y-12 -rotate-6 text-center text-body-title font-bold tracking-tighter text-faint/25">
        {placeholder}
      </div>
      <h6 className="mb-(--spacing-sm) origin-left transform-gpu text-body-title font-semibold tracking-tighter text-foreground transition-all group-hover:scale-90">
        {title}
      </h6>
      <p className="text-body-callout tracking-tight text-muted">{description}</p>
    </div>
  );
}
