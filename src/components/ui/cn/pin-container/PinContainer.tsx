"use client";
/**
 * PinContainer — "alfinete" 3D: um card que tomba pra trás em perspectiva
 * no hover, revelando uma etiqueta flutuante com anéis de ping animados e
 * uma haste luminosa. Adaptado da Aceternity UI, origem `3d-pin` (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display".
 *
 * Adaptações:
 * - Card e pílula do título (`bg-black` / `bg-zinc-950`) → `bg-graphite`.
 *   O pin é chrome flutuante estilo marcador de mapa, sempre-escuro por
 *   natureza — texto mantido claro literal (mesma exceção "sempre escuro"
 *   de `terminal-block`/`macbook-scroll`).
 * - Cores do glow: `emerald` do sublinhado → `var(--ks-success)`;
 *   `sky-500`/`cyan-500`/`cyan-600`/`cyan-300` dos anéis/haste →
 *   `var(--ks-patina)` (feixe de marca). `border-white/[0.1]` → `border-rule`.
 * - `rounded-2xl` → `rounded-(--radius-xl)`. `text-xs` → `text-body-caption`.
 * - `shadow-[0_8px_16px_rgb(0_0_0/0.4)]` mantido literal (sombra de design).
 * - Animações dos 3 anéis (`opacity: [0,1,0.5,0]`, `duration: 6`, delays
 *   0/2/4, `repeat: Infinity`) preservadas 1:1 — são o efeito.
 */
import { motion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";

import type { PinContainerProps, PinPerspectiveProps } from "./pin-container.types";

export function PinContainer({ children, title, href, className, containerClassName }: PinContainerProps) {
  const [transform, setTransform] = useState("translate(-50%,-50%) rotateX(0deg)");

  return (
    <a
      className={cn("group/pin relative z-50 cursor-pointer", containerClassName)}
      onMouseEnter={() => setTransform("translate(-50%,-50%) rotateX(40deg) scale(0.8)")}
      onMouseLeave={() => setTransform("translate(-50%,-50%) rotateX(0deg) scale(1)")}
      href={href}
    >
      <div
        style={{ perspective: "1000px", transform: "rotateX(70deg) translateZ(0deg)" }}
        className="absolute top-1/2 left-1/2 mt-4 ml-[0.09375rem] -translate-x-1/2 -translate-y-1/2"
      >
        <div
          style={{ transform }}
          /* pin sempre-escuro: chrome flutuante estilo map-pin (exceção terminal-block) */
          className="absolute top-1/2 left-1/2 flex items-start justify-start overflow-hidden rounded-(--radius-xl) border border-rule bg-graphite p-4 shadow-[0_8px_16px_rgb(0_0_0/0.4)] transition duration-700"
        >
          <div className={cn("relative z-50", className)}>{children}</div>
        </div>
      </div>
      <PinPerspective title={title} />
    </a>
  );
}

export function PinPerspective({ title }: PinPerspectiveProps) {
  return (
    <motion.div className="pointer-events-none z-[60] flex h-80 w-96 items-center justify-center opacity-0 transition duration-500 group-hover/pin:opacity-100">
      <div className="inset-0 -mt-7 h-full w-full flex-none">
        <div className="absolute inset-x-0 top-0 flex justify-center">
          {/* pílula decorativa — o link é o <a> externo do PinContainer, então
              aqui é <span> (dois <a> aninhados = HTML inválido / hydration error) */}
          <span className="relative z-10 flex items-center space-x-2 rounded-(--radius-pill) bg-graphite px-4 py-0.5 ring-1 ring-rule">
            <span className="relative z-20 inline-block py-0.5 text-body-caption font-bold text-white">{title}</span>
            <span className="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-[var(--ks-success)]/0 via-[var(--ks-success)]/90 to-[var(--ks-success)]/0 transition-opacity duration-500 group-hover/btn:opacity-40" />
          </span>
        </div>

        <div
          style={{ perspective: "1000px", transform: "rotateX(70deg) translateZ(0)" }}
          className="absolute top-1/2 left-1/2 mt-4 ml-[0.09375rem] -translate-x-1/2 -translate-y-1/2"
        >
          {[0, 2, 4].map((delay) => (
            <motion.div
              key={delay}
              initial={{ opacity: 0, scale: 0, x: "-50%", y: "-50%" }}
              animate={{ opacity: [0, 1, 0.5, 0], scale: 1, z: 0 }}
              transition={{ duration: 6, repeat: Infinity, delay }}
              className="absolute top-1/2 left-1/2 h-[11.25rem] w-[11.25rem] rounded-[50%] bg-[var(--ks-patina)]/[0.08] shadow-[0_8px_16px_rgb(0_0_0/0.4)]"
            />
          ))}
        </div>

        <motion.div className="absolute right-1/2 bottom-1/2 h-20 w-px translate-y-[14px] bg-gradient-to-b from-transparent to-[var(--ks-patina)] blur-[2px] group-hover/pin:h-40" />
        <motion.div className="absolute right-1/2 bottom-1/2 h-20 w-px translate-y-[14px] bg-gradient-to-b from-transparent to-[var(--ks-patina)] group-hover/pin:h-40" />
        <motion.div className="absolute right-1/2 bottom-1/2 z-40 h-[4px] w-[4px] translate-x-[1.5px] translate-y-[14px] rounded-full bg-[var(--ks-patina)] blur-[3px]" />
        <motion.div className="absolute right-1/2 bottom-1/2 z-40 h-[2px] w-[2px] translate-x-[0.5px] translate-y-[14px] rounded-full bg-[var(--ks-patina)]" />
      </div>
    </motion.div>
  );
}
