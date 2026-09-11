/**
 * ModernSimpleBadges — badge minimalista (fundo tintado translúcido, sem
 * borda/ícone/dot), uma cor por instância. Variante de `badge` — a mais
 * enxuta da família, útil quando o `Badge` completo (7 props) é overkill.
 * Adaptado de cuicui.day (common-ui/badges/modern-simple-badges — variantes
 * `amber`/`red` do original generalizadas pras 9 famílias de accent do
 * design system), MIT.
 *
 * Adaptações:
 * - `bg-amber-500/15 text-amber-500` / `bg-red-500/15 text-red-500` (2
 *   cores fixas, 1 componente por cor) → prop `color` cobrindo as 9
 *   famílias de token já existentes (`primary`…`neutral`), 1 componente só.
 * - `rounded-md` nativo (6px) → `rounded-(--radius-sm)` (mesmo valor,
 *   token).
 * - `px-2 py-0.5` → `px-(--spacing-sm) py-(--spacing-3xs)` (2px/8px batem
 *   exato com os tokens de spacing).
 * - `text-sm` → `.body-callout` (mesmo 0.875rem).
 */
import { cn } from "@/lib/utils";

import type { ModernSimpleBadgeColor, ModernSimpleBadgesProps } from "./modern-simple-badges.types";

const COLOR_CLS: Record<ModernSimpleBadgeColor, string> = {
  primary: "bg-patina/15 text-patina",
  secondary: "bg-kinpaku/15 text-kinpaku",
  violet: "bg-violet/15 text-violet",
  rose: "bg-rose/15 text-rose",
  danger: "bg-danger/15 text-danger",
  success: "bg-success/15 text-success",
  warning: "bg-warning/15 text-warning",
  info: "bg-info/15 text-info",
  neutral: "bg-neutral/15 text-neutral",
};

export function ModernSimpleBadges({ color = "primary", children, className, ...props }: ModernSimpleBadgesProps) {
  return (
    <span
      className={cn(
        "inline body-callout rounded-(--radius-sm) px-(--spacing-sm) py-(--spacing-3xs)",
        COLOR_CLS[color],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
