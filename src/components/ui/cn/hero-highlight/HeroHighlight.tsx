"use client";
/**
 * HeroHighlight — fundo de pontos onde, no hover, uma máscara radial no
 * cursor revela os pontos numa cor de destaque. `Highlight` é um `<span>`
 * cujo fundo "pinta" da esquerda pra direita ao montar. Adaptado da
 * Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`).
 * Componente novo, grupo "backgrounds".
 *
 * Adaptações:
 * - A origem tinha 4 patterns (light/dark × default/hover) alternados por
 *   `dark:hidden`/`dark:block`. Como as cores vão embutidas numa data-URI
 *   de SVG (não aceita CSS var nem classe — mesma exceção de
 *   `grid-pattern`), reduzi pra 2 patterns estáticos: default num cinza
 *   neutro que funciona nos dois temas na opacidade usada, hover num roxo
 *   próximo de `--ks-violet`. O bloco `dark:` inteiro sai.
 * - `bg-white dark:bg-black` → `bg-canvas` (token reativo).
 * - `h-[40rem]` cravado → `min-h-[40rem]` (sobrescrevível via `className`).
 * - `Highlight`: `from-indigo-300 to-purple-300 dark:from-indigo-500…` →
 *   `from-patina/30 to-violet/30` (uma regra, reativa). `rounded-lg` →
 *   `rounded-(--radius-md)`.
 */
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import type React from "react";

import { cn } from "@/lib/utils";

import type { HeroHighlightProps, HighlightProps } from "./hero-highlight.types";

// cor embutida na data-URI SVG (não aceita CSS var) — exceção grid-pattern
const DOTS_DEFAULT =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16' fill='none'%3E%3Ccircle fill='%23808080' cx='10' cy='10' r='2.5'/%3E%3C/svg%3E\")";
const DOTS_HOVER =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16' fill='none'%3E%3Ccircle fill='%238b5cf6' cx='10' cy='10' r='2.5'/%3E%3C/svg%3E\")";

export function HeroHighlight({ children, className, containerClassName }: HeroHighlightProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const mask = useMotionTemplate`radial-gradient(200px circle at ${mouseX}px ${mouseY}px, black 0%, transparent 100%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <div
      className={cn(
        "group relative flex min-h-[40rem] w-full items-center justify-center bg-canvas",
        containerClassName
      )}
      onMouseMove={handleMouseMove}
    >
      <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: DOTS_DEFAULT }} />
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
        style={{ backgroundImage: DOTS_HOVER, WebkitMaskImage: mask, maskImage: mask }}
      />
      <div className={cn("relative z-20", className)}>{children}</div>
    </div>
  );
}

// varredura do realce sob o texto — timing de origem (Aceternity) preservado 1:1,
// acima do teto de --ks-motion-* (0.5s); é revelação deliberada, não micro-interação.
const HIGHLIGHT_SWEEP = { duration: 2, ease: "linear", delay: 0.5 } as const;

export function Highlight({ children, className }: HighlightProps) {
  return (
    <motion.span
      initial={{ backgroundSize: "0% 100%" }}
      animate={{ backgroundSize: "100% 100%" }}
      transition={HIGHLIGHT_SWEEP}
      style={{ backgroundRepeat: "no-repeat", backgroundPosition: "left center", display: "inline" }}
      className={cn(
        "relative inline-block rounded-(--radius-md) bg-gradient-to-r from-patina/30 to-violet/30 px-1 pb-1 text-foreground",
        className
      )}
    >
      {children}
    </motion.span>
  );
}
