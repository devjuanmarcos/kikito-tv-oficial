"use client";
/**
 * FloatingNav — pílula de navegação `fixed top-10` que some ao rolar a
 * página pra baixo e reaparece ao rolar pra cima (`useScroll` +
 * `useMotionValueEvent`). Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "layout" — diferente de `floating-bar` do CN (barra de ação/
 * notificação dispensável, não uma nav que reage à direção do scroll).
 *
 * Adaptações:
 * - `navItems[].icon: JSX.Element` → `React.ReactNode`.
 * - `bg-white/80 dark:bg-black/50 border-white/10` → `bg-raised/90
 *   border-rule`. `text-neutral-600 hover:bg-neutral-100 …` →
 *   `text-muted hover:bg-base hover:text-foreground`. Divisória
 *   `bg-neutral-200 dark:bg-white/10` → `bg-rule`.
 * - CTA `bg-neutral-900 text-white dark:bg-white dark:text-black` →
 *   `bg-foreground text-canvas`, texto via prop `ctaLabel` (era "Login"
 *   cravado) + `onCtaClick`.
 * - `text-sm` → `text-body-callout`. `scrollYProgress.getPrevious()!`
 *   (non-null) → guardado com `?? 0`.
 */
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { FloatingNavProps } from "./floating-navbar.types";

export function FloatingNav({ navItems, ctaLabel = "Entrar", onCtaClick, className }: FloatingNavProps) {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current !== "number") return;
    const direction = current - (scrollYProgress.getPrevious() ?? 0);
    if (scrollYProgress.get() < 0.05) setVisible(false);
    else setVisible(direction < 0);
  });

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 1, y: -100 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: MOTION_DURATION.standard }}
        className={cn("fixed inset-x-0 top-10 z-[5000] mx-auto flex max-w-fit items-center justify-center", className)}
      >
        <div className="flex items-center justify-center gap-2 rounded-full border border-rule bg-raised/90 px-2 py-1.5 shadow-lg backdrop-blur-md">
          <div className="flex items-center gap-1">
            {navItems.map((navItem, idx) => (
              <a
                key={`link-${idx}`}
                href={navItem.link}
                className="relative flex items-center gap-1 rounded-full px-4 py-2 text-body-callout font-medium text-muted transition-colors hover:bg-base hover:text-foreground"
              >
                <span className="block sm:hidden">{navItem.icon}</span>
                <span className="hidden sm:block">{navItem.name}</span>
              </a>
            ))}
          </div>
          <div className="h-5 w-px bg-rule" />
          <button
            type="button"
            onClick={onCtaClick}
            className="relative rounded-full bg-foreground px-4 py-2 text-body-callout font-medium text-canvas transition-all hover:opacity-90"
          >
            {ctaLabel}
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
