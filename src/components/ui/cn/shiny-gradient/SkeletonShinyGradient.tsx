/**
 * SkeletonShinyGradient — bloco de skeleton com uma varredura de brilho
 * (shimmer) cruzando na horizontal ou vertical, por cima da superfície
 * `bg-graphite` já usada pelo `Skeleton`. Variante de `skeleton`. Adaptado
 * de cuicui.day (common-ui/skeletons/shiny-gradient), MIT.
 *
 * Adaptações:
 * - `before:via-white/50` (light) / `dark:before:via-rose-100/10` (dark) →
 *   cor única `color-mix(in srgb, white 35%, transparent)`: o brilho precisa
 *   ser sempre mais claro que a superfície por trás, independente do tema —
 *   mesma categoria de exceção já usada pelo glare do `TiltCardImpl` em
 *   `Card.tsx`. Simplifica pra 1 gradiente em vez de 2 regras por tema.
 * - `cn` de `@/cuicui/utils/cn` → `@/lib/utils`.
 * - Superfície de base agora é `bg-graphite` (mesmo token do `Skeleton`),
 *   em vez de depender só das classes passadas via `className`.
 * - Keyframe `shine` → `ks-shine` (nome prefixado pra não colidir com
 *   outro `@keyframes shine` na mesma página).
 */
import { cn } from "@/lib/utils";

import type { SkeletonShinyGradientProps } from "./shiny-gradient.types";

export function SkeletonShinyGradient({
  orientation = "horizontal",
  className,
  children,
  ...props
}: SkeletonShinyGradientProps) {
  const isHorizontal = orientation === "horizontal";

  return (
    <>
      <style>
        {`
          .ks-shimmer::before {
            animation: ks-shine 1.5s infinite ease-out;
          }
          @keyframes ks-shine {
            0% {
              transform: ${isHorizontal ? "translate3d(-100%, 0, 0)" : "translate3d(0, -100%, 0)"};
            }
            100% {
              transform: ${isHorizontal ? "translate3d(100%, 0, 0)" : "translate3d(0, 100%, 0)"};
            }
          }
        `}
      </style>
      <div
        className={cn(
          "ks-shimmer relative isolate overflow-hidden rounded-(--radius-sm) bg-graphite",
          "before:absolute before:inset-0 before:from-transparent before:to-transparent",
          // no token equivalent: brilho precisa ser literal-branco (mais claro que
          // qualquer superfície do tema), mesma exceção do glare em Card.tsx
          "before:via-[color-mix(in_srgb,white_35%,transparent)]",
          isHorizontal ? "before:bg-linear-to-r" : "before:bg-linear-to-b",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </>
  );
}
