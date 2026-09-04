"use client";
/**
 * PointerHighlight — envolve `children` (tipicamente uma palavra/trecho de
 * texto) e desenha um retângulo animado (`whileInView`) contornando-o, com
 * um ícone de ponteiro deslizando até o canto inferior direito. Adaptado da
 * Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`). Componente
 * novo — nenhum componente CN existente faz callout/ênfase de texto por
 * traço animado; grupo "display".
 *
 * Cores: `border-neutral-800 dark:border-neutral-200` -> `border-rule`
 * (regra do projeto é sempre `border-rule` pra cor de borda, sem exceção).
 * `text-blue-500` (ponteiro) -> `text-patina`, mesmo papel de acento de
 * marca usado como default noutros componentes desta leva.
 */
import { motion } from "motion/react";
import type React from "react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { PointerHighlightProps } from "./pointer-highlight.types";

export function PointerHighlight({
  children,
  rectangleClassName,
  pointerClassName,
  containerClassName,
}: PointerHighlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    setDimensions({ width, height });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        setDimensions({ width: w, height: h });
      }
    });
    resizeObserver.observe(el);
    return () => resizeObserver.unobserve(el);
  }, []);

  return (
    <div className={cn("relative w-fit", containerClassName)} ref={containerRef}>
      {children}
      {dimensions.width > 0 && dimensions.height > 0 && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-0"
          initial={{ opacity: 0, scale: 0.95, originX: 0, originY: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <motion.div
            className={cn("absolute inset-0 border-(length:--border-width-hairline) border-rule", rectangleClassName)}
            initial={{ width: 0, height: 0 }}
            whileInView={{ width: dimensions.width, height: dimensions.height }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1, x: dimensions.width + 4, y: dimensions.height + 4 }}
            style={{ rotate: -90 }}
            transition={{ opacity: { duration: 0.1, ease: "easeInOut" }, duration: 1, ease: "easeInOut" }}
          >
            <PointerIcon className={cn("h-5 w-5 text-patina", pointerClassName)} />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

function PointerIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 16 16"
      height="1em"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M14.082 2.182a.5.5 0 0 1 .103.557L8.528 15.467a.5.5 0 0 1-.917-.007L5.57 10.694.803 8.652a.5.5 0 0 1-.006-.916l12.728-5.657a.5.5 0 0 1 .556.103z" />
    </svg>
  );
}
