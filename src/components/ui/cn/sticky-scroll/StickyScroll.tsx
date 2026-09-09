"use client";
/**
 * StickyScroll — coluna de texto rolável ao lado de um painel grudado que
 * troca de conteúdo e de cor de fundo conforme cada seção entra em foco.
 * Adaptado da Aceternity UI, origem `sticky-scroll-reveal` (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display".
 *
 * Adaptações:
 * - `backgroundColors` (`#0f172a`/`#000`/`#171717`) → `var(--ks-graphite/
 *   canvas/sunken)`. `linearGradients` (cyan→emerald etc) → pares de
 *   accent de marca.
 * - `text-slate-100`/`text-slate-300` → `text-foreground`/`text-muted`.
 * - `text-2xl` → `text-heading-05`. Classe `text-kg` (typo, no-op) removida.
 * - `content?: React.ReactNode | any` → `React.ReactNode`. `ref<any>` →
 *   `HTMLDivElement`.
 */
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { StickyScrollProps } from "./sticky-scroll.types";

const BG_COLORS = ["var(--ks-graphite)", "var(--ks-canvas)", "var(--ks-sunken)"];
const GRADIENTS = [
  "linear-gradient(to bottom right, var(--ks-patina), var(--ks-success))",
  "linear-gradient(to bottom right, var(--ks-rose), var(--ks-violet))",
  "linear-gradient(to bottom right, var(--ks-kinpaku), var(--ks-warning))",
];

export function StickyScroll({ content, contentClassName }: StickyScrollProps) {
  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: ref, offset: ["start start", "end start"] });
  const cardLength = content.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const breakpoints = content.map((_, i) => i / cardLength);
    const closest = breakpoints.reduce(
      (acc, bp, i) => (Math.abs(latest - bp) < Math.abs(latest - breakpoints[acc]) ? i : acc),
      0
    );
    setActiveCard(closest);
  });

  const [gradient, setGradient] = useState(GRADIENTS[0]);
  useEffect(() => {
    setGradient(GRADIENTS[activeCard % GRADIENTS.length]);
  }, [activeCard]);

  return (
    <motion.div
      ref={ref}
      animate={{ backgroundColor: BG_COLORS[activeCard % BG_COLORS.length] }}
      className="relative flex h-[30rem] justify-center space-x-10 overflow-y-auto rounded-(--radius-md) p-10"
    >
      <div className="relative flex items-start px-4">
        <div className="max-w-2xl">
          {content.map((item, index) => (
            <div key={item.title + index} className="my-20">
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: activeCard === index ? 1 : 0.3 }}
                className="text-heading-05 font-bold text-foreground"
              >
                {item.title}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: activeCard === index ? 1 : 0.3 }}
                className="mt-10 max-w-sm text-muted"
              >
                {item.description}
              </motion.p>
            </div>
          ))}
          <div className="h-40" />
        </div>
      </div>
      <div
        style={{ background: gradient }}
        className={cn(
          "sticky top-10 hidden h-60 w-80 overflow-hidden rounded-(--radius-md) lg:block",
          contentClassName
        )}
      >
        {content[activeCard]?.content ?? null}
      </div>
    </motion.div>
  );
}
