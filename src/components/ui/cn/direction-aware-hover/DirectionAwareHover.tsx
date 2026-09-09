"use client";
/**
 * DirectionAwareHover — card de imagem onde, no hover, a imagem e o rótulo
 * deslizam a partir da borda por onde o cursor entrou (calculado com
 * `atan2`). Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display".
 *
 * Adaptações:
 * - `console.log("direction", …)` (debug) removido.
 * - `bg-gray-50 dark:bg-black` → `bg-base` (token reativo).
 * - Scrim `bg-black/40` → `bg-[oklch(0%_0_0/0.4)]` (convenção de scrim
 *   do Modal CN).
 * - `text-white` do rótulo mantido (fica sobre a imagem — legibilidade,
 *   não superfície de UI).
 * - `rounded-lg` → `rounded-(--radius-md)`.
 * - `<img alt="image">` → `alt` vem do consumidor (`imageAlt`), cai pra
 *   string vazia; `eslint-disable` documentado.
 */
import { AnimatePresence, motion } from "motion/react";
import type React from "react";
import { useRef, useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { DirectionAwareHoverProps } from "./direction-aware-hover.types";

const DIRS = ["top", "right", "bottom", "left"] as const;
type Dir = (typeof DIRS)[number];

const imgVariants = {
  initial: { x: 0 },
  exit: { x: 0, y: 0 },
  top: { y: 20 },
  bottom: { y: -20 },
  left: { x: 20 },
  right: { x: -20 },
};
const textVariants = {
  initial: { y: 0, x: 0, opacity: 0 },
  exit: { y: 0, x: 0, opacity: 0 },
  top: { y: -20, opacity: 1 },
  bottom: { y: 2, opacity: 1 },
  left: { x: -2, opacity: 1 },
  right: { x: 20, opacity: 1 },
};

export function DirectionAwareHover({
  imageUrl,
  imageAlt = "",
  children,
  childrenClassName,
  imageClassName,
  className,
}: DirectionAwareHoverProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [direction, setDirection] = useState<Dir>("left");

  function handleMouseEnter(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const { width: w, height: h, left, top } = ref.current.getBoundingClientRect();
    const x = e.clientX - left - (w / 2) * (w > h ? h / w : 1);
    const y = e.clientY - top - (h / 2) * (h > w ? w / h : 1);
    const d = Math.round(Math.atan2(y, x) / 1.57079633 + 5) % 4;
    setDirection(DIRS[d] ?? "left");
  }

  return (
    <motion.div
      onMouseEnter={handleMouseEnter}
      ref={ref}
      className={cn(
        "group/card relative h-60 w-60 overflow-hidden rounded-(--radius-md) bg-transparent md:h-96 md:w-96",
        className
      )}
    >
      <AnimatePresence mode="wait">
        <motion.div className="relative h-full w-full" initial="initial" whileHover={direction} exit="exit">
          <motion.div className="absolute inset-0 z-10 hidden h-full w-full bg-[oklch(0%_0_0/0.4)] transition duration-500 group-hover/card:block" />
          <motion.div
            variants={imgVariants}
            transition={{ duration: MOTION_DURATION.standard, ease: "easeOut" }}
            className="relative h-full w-full bg-base"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={imageAlt}
              className={cn("h-full w-full scale-[1.15] object-cover", imageClassName)}
              width="1000"
              height="1000"
              src={imageUrl}
            />
          </motion.div>
          <motion.div
            variants={textVariants}
            transition={{ duration: MOTION_DURATION.slower, ease: "easeOut" }}
            className={cn("absolute bottom-4 left-4 z-40 text-white", childrenClassName)}
          >
            {children}
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
