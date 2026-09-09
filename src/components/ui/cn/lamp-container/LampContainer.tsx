"use client";
/**
 * LampContainer — cabeçalho de seção com um glow de "lâmpada"
 * (conic-gradient) que abre atrás do conteúdo ao entrar na viewport.
 * Adaptado da Aceternity UI, origem `lamp`/`lamp-effect` (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "backgrounds".
 *
 * Adaptações:
 * - `bg-slate-950` (5×) → `bg-graphite` (superfície escura tokenizada; o
 *   componente é intencionalmente escuro — o glow só faz sentido sobre
 *   fundo escuro, mesma categoria de `glowing-stars-card`).
 * - `from-cyan-500`/`to-cyan-500`/`bg-cyan-500`/`bg-cyan-400` →
 *   `var(--ks-patina)` / `bg-patina` / `bg-info` (feixe de marca).
 * - `text-white` inútil nas divs de conic-gradient (não há texto ali) —
 *   removido.
 * - `min-h-screen` → `min-h-full` (altura via consumidor).
 * - `LampDemo` (default export com heading hardcoded) removido — só o
 *   `LampContainer` genérico.
 * - Animações `whileInView` + delays preservadas 1:1.
 */
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

import type { LampContainerProps } from "./lamp-container.types";

const IN_VIEW = { delay: 0.3, duration: 0.8, ease: "easeInOut" as const };

export function LampContainer({ children, className }: LampContainerProps) {
  return (
    <div
      className={cn(
        "relative z-0 flex min-h-full w-full flex-col items-center justify-center overflow-hidden rounded-(--radius-md) bg-graphite",
        className
      )}
    >
      <div className="relative isolate z-0 flex w-full flex-1 scale-y-125 items-center justify-center">
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={IN_VIEW}
          style={{ backgroundImage: "conic-gradient(var(--conic-position), var(--tw-gradient-stops))" }}
          className="bg-gradient-conic absolute inset-auto right-1/2 h-56 w-[30rem] overflow-visible from-[var(--ks-patina)] via-transparent to-transparent [--conic-position:from_70deg_at_center_top]"
        >
          <div className="absolute bottom-0 left-0 z-20 h-40 w-[100%] bg-graphite [mask-image:linear-gradient(to_top,white,transparent)]" />
          <div className="absolute bottom-0 left-0 z-20 h-[100%] w-40 bg-graphite [mask-image:linear-gradient(to_right,white,transparent)]" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={IN_VIEW}
          style={{ backgroundImage: "conic-gradient(var(--conic-position), var(--tw-gradient-stops))" }}
          className="bg-gradient-conic absolute inset-auto left-1/2 h-56 w-[30rem] from-transparent via-transparent to-[var(--ks-patina)] [--conic-position:from_290deg_at_center_top]"
        >
          <div className="absolute right-0 bottom-0 z-20 h-[100%] w-40 bg-graphite [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute right-0 bottom-0 z-20 h-40 w-[100%] bg-graphite [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>
        <div className="absolute top-1/2 h-48 w-full translate-y-12 scale-x-150 bg-graphite blur-2xl" />
        <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md" />
        <div className="absolute inset-auto z-50 h-36 w-[28rem] -translate-y-1/2 rounded-full bg-patina opacity-50 blur-3xl" />
        <motion.div
          initial={{ width: "8rem" }}
          whileInView={{ width: "16rem" }}
          transition={IN_VIEW}
          className="absolute inset-auto z-30 h-36 w-64 -translate-y-[6rem] rounded-full bg-info blur-2xl"
        />
        <motion.div
          initial={{ width: "15rem" }}
          whileInView={{ width: "30rem" }}
          transition={IN_VIEW}
          className="absolute inset-auto z-50 h-0.5 w-[30rem] -translate-y-[7rem] bg-info"
        />
        <div className="absolute inset-auto z-40 h-44 w-full -translate-y-[12.5rem] bg-graphite" />
      </div>

      <div className="relative z-50 flex -translate-y-80 flex-col items-center px-5">{children}</div>
    </div>
  );
}
