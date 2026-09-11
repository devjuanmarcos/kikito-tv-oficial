/**
 * SpinnerLoader — anel giratório simples (border-spin), tamanho e cor
 * configuráveis. Variante de `spinner` (mesmo mecanismo do `variant="ring"`
 * já existente lá, mas como componente isolado — cuicui expõe isso como
 * loader próprio, não como variante de um componente maior). Adaptado de
 * cuicui.day (common-ui/loaders/spinner-loader), MIT.
 *
 * Adaptações:
 * - `border-4 border-neutral-700 border-t-transparent dark:invert` (truque
 *   de inverter cor via `dark:invert`) → `border-(length:--border-width-heavy)`
 *   (4px, match exato) + classes de intent semânticas (`border-patina` etc.),
 *   já corretas nos dois temas sem precisar de `invert`.
 * - `size-10` (40px) → prop `size` numérica, default 40.
 */
import { cn } from "@/lib/utils";

import type { SpinnerLoaderIntent, SpinnerLoaderProps } from "./spinner-loader.types";

const INTENT_CLS: Record<SpinnerLoaderIntent, string> = {
  primary: "border-patina border-t-transparent",
  secondary: "border-kinpaku border-t-transparent",
  neutral: "border-faint border-t-transparent",
};

export function SpinnerLoader({ size = 40, intent = "primary", label = "Loading...", className }: SpinnerLoaderProps) {
  return (
    <div className={cn("inline-flex items-center justify-center", className)} role="status" aria-label={label}>
      <span
        aria-hidden="true"
        className={cn("animate-spin rounded-full border-(length:--border-width-heavy)", INTENT_CLS[intent])}
        style={{ width: size, height: size }}
      />
      <span className="sr-only">{label}</span>
    </div>
  );
}
