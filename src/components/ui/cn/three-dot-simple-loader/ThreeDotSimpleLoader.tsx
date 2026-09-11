/**
 * ThreeDotSimpleLoader — 3 dots que saltam em sequência escalonada
 * (`animate-bounce` nativo + delay por índice). Variante de `spinner`
 * (mesma família de "indicador de carregamento" do `variant="bounce-dots"`
 * já existente lá, exposto aqui como loader isolado, espelhando a API do
 * cuicui original). Adaptado de cuicui.day
 * (common-ui/loaders/three-dot-simple-loader), MIT.
 *
 * Adaptações:
 * - `bg-neutral-900 dark:invert` (truque de inverter cor) → classes de
 *   intent semânticas (`bg-patina` etc.), corretas nos dois temas sem
 *   `invert`.
 * - `size-7` (28px) → prop `size` numérica, default 28.
 * - `space-x-2` → `gap-(--spacing-sm)`.
 * - Delays (`-0.3s`/`-0.15s`/`0s`) mantidos como números diretos — são um
 *   offset de stagger por índice, não uma duração/easing da tabela de
 *   tokens de motion (mesmo padrão já usado em `bounceDotsTransition` no
 *   `Spinner.tsx`).
 */
import { cn } from "@/lib/utils";

import type { ThreeDotSimpleLoaderIntent, ThreeDotSimpleLoaderProps } from "./three-dot-simple-loader.types";

const INTENT_BG_CLS: Record<ThreeDotSimpleLoaderIntent, string> = {
  primary: "bg-patina",
  secondary: "bg-kinpaku",
  neutral: "bg-faint",
};

const DOT_DELAYS = ["-0.3s", "-0.15s", "0s"];

export function ThreeDotSimpleLoader({
  size = 28,
  intent = "primary",
  label = "Loading...",
  className,
}: ThreeDotSimpleLoaderProps) {
  return (
    <div className={cn("flex items-center gap-(--spacing-sm)", className)} role="status" aria-label={label}>
      <span className="sr-only">{label}</span>
      {DOT_DELAYS.map((delay) => (
        <span
          key={delay}
          aria-hidden="true"
          className={cn("animate-bounce rounded-full", INTENT_BG_CLS[intent])}
          style={{ width: size, height: size, animationDelay: delay }}
        />
      ))}
    </div>
  );
}
