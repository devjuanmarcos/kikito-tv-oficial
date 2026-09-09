"use client";
/**
 * HoverBorderGradient — botão onde uma luz radial "salta" entre as quatro
 * bordas (TOP/LEFT/BOTTOM/RIGHT) em ciclo e converge num highlight ao
 * passar o mouse. Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "inputs" — diferente de `gradient-border` (conic contínuo).
 *
 * Adaptações:
 * - Highlight `#3275F8` → `var(--ks-patina)`.
 * - Os brancos de `movingMap` (`hsl(0,0%,100%)`) são a luz viajante —
 *   mantidos literais (exceção "glare/luz" do CLAUDE.md).
 * - Container `bg-black/20 dark:bg-white/20` → `border border-rule
 *   bg-raised`. Pílula interna `bg-black text-white` → `bg-raised
 *   text-foreground`. Máscara `bg-black inset-[2px]` → `bg-raised`.
 * - Handler de mouse tipado (`React.MouseEvent<HTMLElement>`).
 */
import { motion } from "motion/react";
import type React from "react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import type { HoverBorderGradientProps } from "./hover-border-gradient.types";

type Direction = "TOP" | "LEFT" | "BOTTOM" | "RIGHT";

// luz viajante branca — exceção "glare/luz" do CLAUDE.md
const MOVING_MAP: Record<Direction, string> = {
  TOP: "radial-gradient(20.7% 50% at 50% 0%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
  LEFT: "radial-gradient(16.6% 43.1% at 0% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
  BOTTOM: "radial-gradient(20.7% 50% at 50% 100%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
  RIGHT: "radial-gradient(16.2% 41.2% at 100% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
};
const HIGHLIGHT = "radial-gradient(75% 181% at 50% 50%, var(--ks-patina) 0%, rgba(255, 255, 255, 0) 100%)";

const ORDER: Direction[] = ["TOP", "LEFT", "BOTTOM", "RIGHT"];

export function HoverBorderGradient({
  children,
  containerClassName,
  className,
  as: Tag = "button",
  duration = 1,
  clockwise = true,
  ...rest
}: HoverBorderGradientProps) {
  const [hovered, setHovered] = useState(false);
  const [direction, setDirection] = useState<Direction>("TOP");

  useEffect(() => {
    if (hovered) return;
    const id = setInterval(() => {
      setDirection((prev) => {
        const i = ORDER.indexOf(prev);
        return ORDER[clockwise ? (i - 1 + ORDER.length) % ORDER.length : (i + 1) % ORDER.length];
      });
    }, duration * 1000);
    return () => clearInterval(id);
  }, [hovered, clockwise, duration]);

  return (
    <Tag
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative flex h-min w-fit flex-col flex-nowrap content-center items-center justify-center gap-10 overflow-visible rounded-full border border-rule bg-raised p-px decoration-clone transition duration-500",
        containerClassName
      )}
      {...rest}
    >
      <div className={cn("z-10 w-auto rounded-[inherit] bg-raised px-4 py-2 text-foreground", className)}>
        {children}
      </div>
      <motion.div
        className="absolute inset-0 z-0 flex-none overflow-hidden rounded-[inherit]"
        style={{ filter: "blur(2px)", position: "absolute", width: "100%", height: "100%" }}
        initial={{ background: MOVING_MAP[direction] }}
        animate={{ background: hovered ? [MOVING_MAP[direction], HIGHLIGHT] : MOVING_MAP[direction] }}
        transition={{ ease: "linear", duration }}
      />
      <div className="absolute inset-[2px] z-[1] flex-none rounded-(--radius-pill) bg-raised" />
    </Tag>
  );
}
