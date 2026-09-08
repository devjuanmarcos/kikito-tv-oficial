"use client";
/**
 * LightBeam — feixe de luz decorativo (elipse desfocada) que aparece com
 * fade, tipicamente atrás de um hero. Adaptado da Aceternity UI, origem
 * chamada `Spotlight` (ver `docs/component-import/aceternity/PLAN.md`) —
 * renomeado pra não colidir com o `Spotlight` CN já existente (esse é um
 * highlight radial que SEGUE o cursor sobre conteúdo; este aqui é um feixe
 * de luz estático decorativo, sem interação nenhuma — mecanismos e usos
 * completamente diferentes apesar do nome igual na origem).
 *
 * A origem depende de uma classe `animate-spotlight` (keyframe CSS que
 * não existe no projeto) — substituída por fade via preset `fadeIn` de
 * `@/lib/motion` (nunca número mágico solto em componente que anima via
 * `motion`, regra do CLAUDE.md).
 *
 * Cor: `fill="white"` (default da origem) -> `var(--ks-patina)`, feixe de
 * marca por padrão; documentado como prop livre (`fill`) igual a outros
 * componentes desta leva que aceitam cor configurável.
 */
import { motion } from "motion/react";

import { fadeIn, transitionSlow } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { LightBeamProps } from "./light-beam.types";

export function LightBeam({ className, fill = "var(--ks-patina)" }: LightBeamProps) {
  return (
    <motion.svg
      initial="initial"
      animate="animate"
      variants={fadeIn}
      transition={transitionSlow}
      className={cn("pointer-events-none absolute z-[1] h-[169%] w-[138%] lg:w-[84%]", className)}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 3787 2842"
      fill="none"
    >
      <g filter="url(#ks-light-beam-blur)">
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill={fill}
          fillOpacity="0.21"
        />
      </g>
      <defs>
        <filter
          id="ks-light-beam-blur"
          x="0.860352"
          y="0.838989"
          width="3785.16"
          height="2840.26"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="151" result="effect1_foregroundBlur_1065_8" />
        </filter>
      </defs>
    </motion.svg>
  );
}
