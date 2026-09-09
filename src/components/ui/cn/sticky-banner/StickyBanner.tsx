"use client";
/**
 * StickyBanner — faixa `sticky top-0` que entra deslizando de cima, com
 * botão de fechar, e opcionalmente some quando a página rola. Adaptado da
 * Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`).
 * Componente novo, grupo "feedback" — `banner`/`notice-bar` do CN não
 * reagem ao scroll.
 *
 * Adaptações:
 * - `console.log(latest)` (debug) removido.
 * - Fundo continua `bg-transparent` (o consumidor pinta via `className`,
 *   igual à origem) — nenhum token forçado.
 * - Ícone de fechar `text-white` → `text-current` (herda a cor do texto
 *   que o consumidor definiu na faixa).
 * - `import React, { SVGProps }` inline → tipos normais.
 */
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import type React from "react";
import { useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { StickyBannerProps } from "./sticky-banner.types";

export function StickyBanner({ children, hideOnScroll = false, className }: StickyBannerProps) {
  const [open, setOpen] = useState(true);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (hideOnScroll) setOpen(latest <= 40);
  });

  return (
    <motion.div
      className={cn(
        "sticky inset-x-0 top-0 z-40 flex min-h-14 w-full items-center justify-center bg-transparent px-4 py-1",
        className
      )}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: open ? 0 : -100, opacity: open ? 1 : 0 }}
      transition={{ duration: MOTION_DURATION.slow, ease: "easeInOut" }}
    >
      {children}
      <motion.button
        type="button"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer"
        onClick={() => setOpen((o) => !o)}
        aria-label="Fechar"
      >
        <CloseIcon className="h-5 w-5 text-current" />
      </motion.button>
    </motion.div>
  );
}

function CloseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
