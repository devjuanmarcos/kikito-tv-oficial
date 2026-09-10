"use client";
/**
 * CometCard — card com tilt 3D guiado por spring, deslocamento
 * acompanhando o cursor, um glare (reflexo) que segue o ponteiro e
 * scale+z no hover. Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display" — `tilt-card` do CN é tilt simples sem spring nem glare
 * móvel; este é o "cartão de coleção" com brilho de cometa.
 *
 * Adaptações:
 * - Glare `radial-gradient(... rgba(255,255,255,0.9) ...)` mantido literal:
 *   é reflexo especular branco, independe do tema (exceção "glare/reflexo"
 *   do CLAUDE.md).
 * - `boxShadow` de 4 camadas mantido literal — sombra de design
 *   específica, não superfície de UI genérica.
 * - `rounded-2xl`/`rounded-[16px]` → `rounded-(--radius-xl)`.
 * - Estrutura (perspective/transform-3d, springs, useMotionTemplate)
 *   preservada 1:1 — é o mecanismo do efeito.
 */
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import type React from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { CometCardProps } from "./comet-card.types";

export function CometCard({ rotateDepth = 17.5, translateDepth = 20, className, children }: CometCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [`-${rotateDepth}deg`, `${rotateDepth}deg`]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [`${rotateDepth}deg`, `-${rotateDepth}deg`]);
  const translateX = useTransform(mouseXSpring, [-0.5, 0.5], [`-${translateDepth}px`, `${translateDepth}px`]);
  const translateY = useTransform(mouseYSpring, [-0.5, 0.5], [`${translateDepth}px`, `-${translateDepth}px`]);

  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], [0, 100]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], [0, 100]);
  // reflexo especular branco literal — exceção "glare" do CLAUDE.md
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.9) 10%, rgba(255, 255, 255, 0.75) 20%, rgba(255, 255, 255, 0) 80%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div className={cn("perspective-distant transform-3d", className)}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          translateX,
          translateY,
          boxShadow:
            "rgba(0, 0, 0, 0.01) 0px 520px 146px 0px, rgba(0, 0, 0, 0.04) 0px 333px 133px 0px, rgba(0, 0, 0, 0.26) 0px 83px 83px 0px, rgba(0, 0, 0, 0.29) 0px 21px 46px 0px",
        }}
        initial={{ scale: 1, z: 0 }}
        whileHover={{ scale: 1.05, z: 50, transition: { duration: MOTION_DURATION.standard } }}
        className="relative rounded-(--radius-xl)"
      >
        {children}
        <motion.div
          className="pointer-events-none absolute inset-0 z-50 h-full w-full rounded-(--radius-xl) mix-blend-overlay"
          style={{ background: glareBackground, opacity: 0.6 }}
          transition={{ duration: MOTION_DURATION.standard }}
        />
      </motion.div>
    </div>
  );
}
