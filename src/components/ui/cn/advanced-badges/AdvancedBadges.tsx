/**
 * AdvancedBadges — badge com matriz de variantes (cor × tamanho × raio ×
 * contorno) via `cva`, pra composições mais elaboradas do que o `Badge`
 * base (ex.: badge quadrado só-ícone, contorno independente do
 * preenchimento). Variante de `badge` — mesma família, matriz de props
 * mais explícita. Adaptado de cuicui.day
 * (common-ui/badges/advanced-badges), MIT.
 *
 * Adaptações:
 * - `badgeColorVariants` cru (`text-green-600 bg-green-400/10
 *   dark:text-green-400 border-green-200/80` etc., 7 cores Tailwind fixas)
 *   → 9 famílias de tokens semânticos (`bg-<cor>-soft text-<cor>-soft-fg
 *   border-<cor>/40`), mesmo padrão de composição já usado por
 *   `Badge.tsx`.
 * - `rounded-xs/md/lg/full` nativos → `rounded-(--radius-*)` tokens.
 * - `dark:bg-neutral-800 dark:border-neutral-700` fixos no cva base →
 *   removidos (os tokens de cor já resolvem por tema sozinhos).
 */
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

import type {
  AdvancedBadgesColor,
  AdvancedBadgesProps,
  AdvancedBadgesRounded,
  AdvancedBadgesSize,
} from "./advanced-badges.types";

const COLOR_CLS: Record<AdvancedBadgesColor, string> = {
  primary: "bg-patina-soft text-patina-soft-fg border-patina/40",
  secondary: "bg-kinpaku-soft text-kinpaku-soft-fg border-kinpaku/40",
  violet: "bg-violet-soft text-violet-soft-fg border-violet/40",
  rose: "bg-rose-soft text-rose-soft-fg border-rose/40",
  danger: "bg-danger-soft text-danger-soft-fg border-danger/40",
  success: "bg-success-soft text-success-soft-fg border-success/40",
  warning: "bg-warning-soft text-warning-soft-fg border-warning/40",
  info: "bg-info-soft text-info-soft-fg border-info/40",
  neutral: "bg-graphite text-foreground border-rule",
};

const SIZE_CLS: Record<AdvancedBadgesSize, string> = {
  sm: "h-6 px-(--spacing-sm)",
  md: "h-7 px-(--spacing-md)",
  lg: "h-8 px-(--spacing-lg)",
  icon: "size-9",
};

const ROUNDED_CLS: Record<AdvancedBadgesRounded, string> = {
  sm: "rounded-(--radius-xs)",
  md: "rounded-(--radius-sm)",
  lg: "rounded-(--radius-md)",
  full: "rounded-full",
};

const advancedBadgesVariants = cva(
  "inline-flex items-center justify-center gap-1 body-callout font-medium whitespace-nowrap transition-colors",
  {
    variants: {
      color: COLOR_CLS,
      size: SIZE_CLS,
      rounded: ROUNDED_CLS,
      border: {
        true: "border-(length:--border-width-hairline)",
        false: "",
      },
    },
    defaultVariants: {
      color: "neutral",
      size: "md",
      rounded: "md",
      border: false,
    },
  }
);

export function AdvancedBadges({ color, size, rounded, border, children, className, ...props }: AdvancedBadgesProps) {
  return (
    <div className={cn(advancedBadgesVariants({ color, size, rounded, border }), className)} {...props}>
      {children}
    </div>
  );
}
