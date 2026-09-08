"use client";
/**
 * SquigglyText — embrulha `children` num filtro SVG `feTurbulence` +
 * `feDisplacementMap` que troca de quadro em loop, dando um wobble
 * "desenhado à mão". Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display" — distorção geométrica por filtro SVG, nenhum efeito de texto
 * CN faz isso (`text-wave` é opacidade por caractere, não deslocamento).
 *
 * A origem já era bem escrita (`useId` sanitizado pra `url(#…)`,
 * `useTime`/`useTransform` sem número mágico em `transition`, SVG de
 * filtros `aria-hidden` fora de fluxo). Adaptações mínimas:
 * - Prefixo dos ids de filtro → `ks-` (namespacing consistente com os
 *   outros componentes CN que injetam `<defs>`).
 * - `style` passthrough mesclado ao `filter` animado.
 * - Sem cor: o efeito é puramente geométrico, herda `currentColor`.
 */
import { motion, useTime, useTransform } from "motion/react";
import React, { useId } from "react";

import { cn } from "@/lib/utils";

import type { SquigglyTextProps } from "./squiggly-text.types";

export function SquigglyText({
  children,
  steps = 5,
  stepDuration = 80,
  scale = [6, 8],
  baseFrequency = 0.02,
  numOctaves = 3,
  as = "span",
  className,
  style,
}: SquigglyTextProps) {
  const rawId = useId();
  const safeId = rawId.replace(/[:_]/g, "");
  const filterId = (i: number) => `ks-squiggly-${safeId}-${i}`;

  const filters = React.useMemo(
    () => Array.from({ length: steps }, (_, i) => `url(#ks-squiggly-${safeId}-${i})`),
    [steps, safeId]
  );

  const time = useTime();
  const filter = useTransform(time, (t) => filters[Math.floor(t / stepDuration) % filters.length]);

  const scaleAt = (i: number) => (Array.isArray(scale) ? scale[i % scale.length] : scale);

  const Wrapper = as === "div" ? motion.div : motion.span;

  return (
    <Wrapper style={{ filter, ...style }} className={cn("inline-block", className)}>
      <svg
        aria-hidden
        className="pointer-events-none absolute h-0 w-0 overflow-hidden"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {Array.from({ length: steps }).map((_, i) => (
            <filter id={filterId(i)} key={i}>
              <feTurbulence baseFrequency={baseFrequency} numOctaves={numOctaves} result="noise" seed={i} />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale={scaleAt(i)} />
            </filter>
          ))}
        </defs>
      </svg>
      {children}
    </Wrapper>
  );
}
