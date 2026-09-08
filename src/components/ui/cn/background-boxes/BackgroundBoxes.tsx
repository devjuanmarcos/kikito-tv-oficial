"use client";
/**
 * BackgroundBoxes — grade isométrica (skew) de caixas que acendem uma cor
 * aleatória ao passar o mouse por cima. Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "backgrounds".
 *
 * Achado real de performance: a origem usa grade fixa 150×100 = 15.000 nós
 * DOM (`motion.div` aninhado, cada um com seu próprio `whileHover`) — trava
 * qualquer página real. Reduzido pra default 30×20 = 600 nós (ainda cobre
 * uma tela cheia visualmente) e exposto via props `rows`/`cols` pra quem
 * precisar ajustar.
 *
 * Cores: array de pastéis livres (`#93c5fd`, `#f9a8d4`, ...) -> paleta de
 * accent tokens da marca via `var(--ks-*)` (inline, cor sorteada em
 * runtime por célula — Tailwind não gera classe dinâmica). `border-slate-700`
 * -> `border-rule`. Ícone de "+" `text-slate-700` -> `text-faint`.
 */
import { motion } from "motion/react";
import { useMemo } from "react";

import { cn } from "@/lib/utils";

import type { BackgroundBoxesProps } from "./background-boxes.types";

const HOVER_COLORS = [
  "var(--ks-patina)",
  "var(--ks-kinpaku)",
  "var(--ks-violet)",
  "var(--ks-rose)",
  "var(--ks-danger)",
  "var(--ks-success)",
  "var(--ks-info)",
  "var(--ks-warning)",
];

function randomHoverColor() {
  return HOVER_COLORS[Math.floor(Math.random() * HOVER_COLORS.length)];
}

export function BackgroundBoxes({ rows = 30, cols = 20, className }: BackgroundBoxesProps) {
  const rowArr = useMemo(() => Array.from({ length: rows }, (_, i) => i), [rows]);
  const colArr = useMemo(() => Array.from({ length: cols }, (_, i) => i), [cols]);

  return (
    <div
      style={{ transform: "translate(-40%,-60%) skewX(-48deg) skewY(14deg) scale(0.675) rotate(0deg) translateZ(0)" }}
      className={cn(
        "absolute -top-1/4 left-1/4 z-0 flex h-full w-full -translate-x-1/2 -translate-y-1/2 p-(--spacing-lg)",
        className
      )}
    >
      {rowArr.map((i) => (
        <div key={`row-${i}`} className="relative h-8 w-16 border-l border-rule">
          {colArr.map((j) => (
            <motion.div
              key={`col-${j}`}
              whileHover={{ backgroundColor: randomHoverColor(), transition: { duration: 0 } }}
              className="relative h-8 w-16 border-t border-r border-rule"
            >
              {j % 2 === 0 && i % 2 === 0 ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="pointer-events-none absolute -top-[14px] -left-[22px] h-6 w-10 stroke-[1px] text-faint"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
                </svg>
              ) : null}
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  );
}
