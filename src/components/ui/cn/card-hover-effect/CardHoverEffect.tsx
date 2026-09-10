"use client";
/**
 * CardHoverEffect — grid de cards onde um highlight de fundo desliza
 * suavemente de card pra card ao passar o mouse (Framer Motion `layoutId`
 * compartilhado). Adaptado da Aceternity UI (ver `docs/component-import/
 * aceternity/PLAN.md`). Componente novo — `glow-card`/`tilt-card`/
 * `spotlight` iluminam 1 card isolado a partir da posição do cursor
 * DENTRO dele; aqui o efeito é um retângulo que MIGRA entre irmãos do
 * mesmo grid, mecanismo (`layoutId`) e resultado visual diferentes.
 */
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { CardHoverEffectProps } from "./card-hover-effect.types";

export function CardHoverEffect({ items, className }: CardHoverEffectProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className={cn("grid grid-cols-1 py-(--spacing-lg) md:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((item, idx) => (
        <a
          href={item.link}
          key={item.link}
          className="group relative block h-full w-full p-(--spacing-2xs)"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 block h-full w-full rounded-(--radius-xl) bg-graphite"
                layoutId="ks-card-hover-background"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: MOTION_DURATION.fast } }}
                exit={{ opacity: 0, transition: { duration: MOTION_DURATION.fast, delay: 0.2 } }}
              />
            )}
          </AnimatePresence>
          <div className="relative z-20 h-full w-full overflow-hidden rounded-(--radius-lg) border-(length:--border-width-hairline) border-rule bg-base p-(--spacing-lg) group-hover:border-foreground/20">
            <div className="relative z-50">
              <h4 className="mt-(--spacing-md) font-bold tracking-wide text-foreground">{item.title}</h4>
              <p className="mt-(--spacing-xl) text-body-callout leading-relaxed tracking-wide text-faint">
                {item.description}
              </p>
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}
