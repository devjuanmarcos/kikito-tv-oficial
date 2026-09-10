"use client";
/**
 * MaskContainer — um texto de fundo (`revealText`) coberto por uma camada
 * opaca; uma máscara circular segue o cursor e cresce no hover, "furando"
 * a camada e revelando `children` por dentro. Adaptado da Aceternity UI,
 * origem `svg-mask-effect` (ver `docs/component-import/aceternity/PLAN.md`).
 * Componente novo, grupo "display".
 *
 * Adaptações:
 * - `[mask-image:url(/mask.svg)]` (asset externo) → círculo SVG inline
 *   como data URI, zero rede.
 * - `backgroundColor: "var(--slate-900)" | "var(--white)"` (vars que não
 *   existem no projeto) → `var(--ks-graphite)` / `var(--ks-canvas)`.
 *   Camada opaca `bg-black dark:bg-white` → `bg-foreground` (reativo).
 * - `text-6xl` → `text-heading-01`; `text-4xl` → `text-heading-03`.
 * - `h-screen` → `h-full` (altura via `className`).
 * - Refs/handlers `any` → tipados. Cleanup do listener captura o nó no
 *   escopo do efeito (o original lia `containerRef.current` já possivelmente
 *   nulo no unmount).
 */
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { MaskContainerProps } from "./mask-container.types";

// círculo branco central — substitui o /mask.svg externo da origem
const MASK_SVG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Ccircle cx='50' cy='50' r='50' fill='white'/%3E%3C/svg%3E\")";

export function MaskContainer({ children, revealText, size = 40, revealSize = 600, className }: MaskContainerProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mouse, setMouse] = useState<{ x: number | null; y: number | null }>({ x: null, y: null });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const onMove = (e: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };
    node.addEventListener("mousemove", onMove);
    return () => node.removeEventListener("mousemove", onMove);
  }, []);

  const maskSize = isHovered ? revealSize : size;
  const mx = mouse.x ?? 0;
  const my = mouse.y ?? 0;

  return (
    <motion.div
      ref={containerRef}
      className={cn("relative h-full w-full", className)}
      animate={{ backgroundColor: isHovered ? "var(--ks-graphite)" : "var(--ks-canvas)" }}
      transition={{ backgroundColor: { duration: MOTION_DURATION.slow } }}
    >
      <motion.div
        className="absolute flex h-full w-full items-center justify-center bg-foreground [mask-repeat:no-repeat]"
        style={{ maskImage: MASK_SVG, WebkitMaskImage: MASK_SVG }}
        animate={{
          // motion aplica o prefixo -webkit- sozinho pra mask-*
          maskPosition: `${mx - maskSize / 2}px ${my - maskSize / 2}px`,
          maskSize: `${maskSize}px`,
        }}
        transition={{
          maskSize: { duration: MOTION_DURATION.slow, ease: "easeInOut" },
          maskPosition: { duration: MOTION_DURATION.fast, ease: "linear" },
        }}
      >
        <div className="absolute inset-0 z-0 h-full w-full bg-foreground opacity-50" />
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative z-20 mx-auto max-w-4xl text-center text-heading-03 font-bold text-canvas"
        >
          {children}
        </div>
      </motion.div>

      <div className="flex h-full w-full items-center justify-center text-heading-01 font-bold text-foreground">
        {revealText}
      </div>
    </motion.div>
  );
}
