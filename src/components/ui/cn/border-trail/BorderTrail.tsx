"use client";
/**
 * BorderTrail — "cometa" de luz que percorre continuamente a borda do
 * elemento pai via `offsetPath`/`offsetDistance` do CSS, mascarado pra só
 * aparecer sobre a faixa da borda (`mask-composite: intersect` entre um
 * retângulo cheio e um "buraco" do miolo). Adaptado de cuicui.day
 * (`other/creative-effects/border-trail`), MIT. Componente novo, grupo
 * "display" — nenhum componente CN existente faz esse mecanismo (difere de
 * `moving-border`, que desenha um `<rect>` SVG próprio com
 * `getPointAtLength`; aqui é 100% CSS `offset-path` sobre a borda do próprio
 * pai via `rounded-[inherit]`, plugado em cima de qualquer container).
 *
 * Adaptações:
 * - `bg-zinc-500` (cor fixa do cometa) → `bg-patina` como default, override
 *   via `className` (mesmo padrão de outros "cometas"/glows configuráveis).
 * - Transição de loop infinito (`repeat: Infinity, duration: 5, ease:
 *   "linear"`) NÃO está em `@/lib/motion` (que só cobre até 500ms — ver
 *   `MOTION_DURATION.slower`) nem faz sentido como preset genérico (duração
 *   arbitrária de "cometa correndo"). Documentado como const de módulo
 *   dedicada, mesmo padrão do `duration = 3000` default de
 *   `MovingBorder.tsx` — não é número mágico solto dentro do JSX.
 */
import { motion, type Transition } from "motion/react";

import { cn } from "@/lib/utils";

import type { BorderTrailProps } from "./border-trail.types";

// Loop infinito e linear, deliberado (o cometa nunca para) — duração de 5s colhida
// da origem cuicui.day, fora da escala de `MOTION_DURATION` (que topa em 500ms).
const DEFAULT_TRAIL_TRANSITION: Transition = {
  repeat: Number.POSITIVE_INFINITY,
  duration: 5,
  ease: "linear",
};

export function BorderTrail({ className, size = 60, transition, delay, onAnimationComplete, style }: BorderTrailProps) {
  return (
    <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]">
      <motion.div
        className={cn("absolute aspect-square bg-patina", className)}
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          ...style,
        }}
        animate={{ offsetDistance: ["0%", "100%"] }}
        transition={{ ...(transition ?? DEFAULT_TRAIL_TRANSITION), delay }}
        onAnimationComplete={onAnimationComplete}
      />
    </div>
  );
}
