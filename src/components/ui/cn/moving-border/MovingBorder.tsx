"use client";
/**
 * MovingBorderButton — botão com um ponto de luz que percorre a borda,
 * calculado por `getPointAtLength` sobre um `<rect>` SVG. Adaptado da
 * Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`).
 * Componente novo, grupo "inputs" — diferente de `gradient-border`
 * (borda em conic-gradient contínuo); aqui é um único ponto viajando.
 *
 * Adaptações:
 * - `Button` (export) → `MovingBorderButton` (colidia com `button`). O
 *   helper `MovingBorder` continua exportado pra uso avulso.
 * - `bg-[radial-gradient(#0ea5e9…)]` → `var(--ks-patina)`.
 * - `border-slate-800 bg-slate-900/[0.8] text-white` → `border-rule
 *   bg-raised text-foreground` (tokens reativos; some o `backdrop-blur`
 *   sobre fundo escuro fixo).
 * - `text-xl`/`text-sm` → `text-body-title`/`text-body-callout`.
 * - `as: any` → `React.ElementType`; `pathRef<any>` → `SVGRectElement`.
 */
import { motion, useAnimationFrame, useMotionTemplate, useMotionValue, useTransform } from "motion/react";
import { useRef } from "react";

import { cn } from "@/lib/utils";

import type { MovingBorderButtonProps, MovingBorderProps } from "./moving-border.types";

export function MovingBorderButton({
  borderRadius = "1.75rem",
  children,
  as: Component = "button",
  containerClassName,
  borderClassName,
  duration,
  className,
  ...rest
}: MovingBorderButtonProps) {
  return (
    <Component
      className={cn("relative h-16 w-40 overflow-hidden bg-transparent p-[1px] text-body-title", containerClassName)}
      style={{ borderRadius }}
      {...rest}
    >
      <div className="absolute inset-0" style={{ borderRadius: `calc(${borderRadius} * 0.96)` }}>
        <MovingBorder duration={duration} rx="30%" ry="30%">
          <div
            className={cn(
              "h-20 w-20 opacity-80 [background:radial-gradient(var(--ks-patina)_40%,transparent_60%)]",
              borderClassName
            )}
          />
        </MovingBorder>
      </div>

      <div
        className={cn(
          "relative flex h-full w-full items-center justify-center border border-rule bg-raised text-body-callout text-foreground antialiased backdrop-blur-xl",
          className
        )}
        style={{ borderRadius: `calc(${borderRadius} * 0.96)` }}
      >
        {children}
      </div>
    </Component>
  );
}

export function MovingBorder({ children, duration = 3000, rx, ry }: MovingBorderProps) {
  const pathRef = useRef<SVGRectElement>(null);
  const progress = useMotionValue(0);

  useAnimationFrame((time) => {
    const length = pathRef.current?.getTotalLength();
    if (length) progress.set(((time * length) / duration) % length);
  });

  const x = useTransform(progress, (val) => pathRef.current?.getPointAtLength(val).x ?? 0);
  const y = useTransform(progress, (val) => pathRef.current?.getPointAtLength(val).y ?? 0);
  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`;

  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="absolute h-full w-full"
        width="100%"
        height="100%"
      >
        <rect fill="none" width="100%" height="100%" rx={rx} ry={ry} ref={pathRef} />
      </svg>
      <motion.div style={{ position: "absolute", top: 0, left: 0, display: "inline-block", transform }}>
        {children}
      </motion.div>
    </>
  );
}
