"use client";
/**
 * SpotlightNew — dois grupos de feixes espelhados (esquerda/direita) que
 * oscilam suavemente em X, dando um "holofote" duplo atrás do conteúdo.
 * Adaptado da Aceternity UI, origem `spotlight-new` (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "backgrounds" — mais elaborado que `light-beam` (Batch 02), que é um
 * feixe único estático em fade.
 *
 * Adaptações:
 * - `w-screen h-screen` → `w-full h-full` (fica dentro do container do
 *   consumidor, não força a viewport).
 * - Gradientes default `hsla(210, 100%, …)` (azul) → tons de
 *   `var(--ks-patina)` via `color-mix`. Continuam props de cor livre
 *   (arte, mesma exceção de `Vortex`) — quem quiser outro tom passa a prop.
 * - Estrutura (2 `motion.div` com `x: [0, ±xOffset, 0]` em loop reverse)
 *   preservada 1:1.
 */
import { motion } from "motion/react";

import type { SpotlightNewProps } from "./spotlight-new.types";

const G1 =
  "radial-gradient(68.54% 68.72% at 55.02% 31.46%, color-mix(in srgb, var(--ks-patina) 10%, transparent) 0, color-mix(in srgb, var(--ks-patina) 3%, transparent) 50%, transparent 80%)";
const G2 =
  "radial-gradient(50% 50% at 50% 50%, color-mix(in srgb, var(--ks-patina) 8%, transparent) 0, color-mix(in srgb, var(--ks-patina) 3%, transparent) 80%, transparent 100%)";
const G3 =
  "radial-gradient(50% 50% at 50% 50%, color-mix(in srgb, var(--ks-patina) 6%, transparent) 0, color-mix(in srgb, var(--ks-patina) 3%, transparent) 80%, transparent 100%)";

export function SpotlightNew({
  gradientFirst = G1,
  gradientSecond = G2,
  gradientThird = G3,
  translateY = -350,
  width = 560,
  height = 1380,
  smallWidth = 240,
  duration = 7,
  xOffset = 100,
}: SpotlightNewProps) {
  const loop = { duration, repeat: Infinity, repeatType: "reverse" as const, ease: "easeInOut" as const };
  // fade-in inicial do spotlight — timing de origem (Aceternity) preservado 1:1,
  // acima do teto de --ks-motion-* (0.5s); é aparição ambiente, não interação.
  const appear = { duration: 1.5 } as const;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={appear}
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <motion.div
        animate={{ x: [0, xOffset, 0] }}
        transition={loop}
        className="pointer-events-none absolute top-0 left-0 z-40 h-full w-full"
      >
        <div
          style={{ transform: `translateY(${translateY}px) rotate(-45deg)`, background: gradientFirst, width, height }}
          className="absolute top-0 left-0"
        />
        <div
          style={{
            transform: "rotate(-45deg) translate(5%, -50%)",
            background: gradientSecond,
            width: smallWidth,
            height,
          }}
          className="absolute top-0 left-0 origin-top-left"
        />
        <div
          style={{
            transform: "rotate(-45deg) translate(-180%, -70%)",
            background: gradientThird,
            width: smallWidth,
            height,
          }}
          className="absolute top-0 left-0 origin-top-left"
        />
      </motion.div>

      <motion.div
        animate={{ x: [0, -xOffset, 0] }}
        transition={loop}
        className="pointer-events-none absolute top-0 right-0 z-40 h-full w-full"
      >
        <div
          style={{ transform: `translateY(${translateY}px) rotate(45deg)`, background: gradientFirst, width, height }}
          className="absolute top-0 right-0"
        />
        <div
          style={{
            transform: "rotate(45deg) translate(-5%, -50%)",
            background: gradientSecond,
            width: smallWidth,
            height,
          }}
          className="absolute top-0 right-0 origin-top-right"
        />
        <div
          style={{
            transform: "rotate(45deg) translate(180%, -70%)",
            background: gradientThird,
            width: smallWidth,
            height,
          }}
          className="absolute top-0 right-0 origin-top-right"
        />
      </motion.div>
    </motion.div>
  );
}
