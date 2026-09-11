"use client";
/**
 * ShinyRotatingBorderButton — um blob desfocado gira orbitando a borda do
 * botão em loop, enquanto o texto ganha um gradiente animado — variante do
 * mesmo conceito de "luz percorrendo a borda" do `moving-border` (que usa
 * um ponto único calculado por `getPointAtLength` sobre um path SVG); aqui
 * a técnica é um `motion.span` desfocado animando `top`/`left` em loop, sem
 * SVG. Adaptado de cuicui.day
 * (common-ui/buttons/shiny-rotating-border-button), MIT.
 *
 * Adaptações:
 * - `#3BC4F2, #7A69F9, #F26378, #F5833F` (hex cru do gradiente rainbow) →
 *   `var(--ks-info)`, `var(--ks-kinpaku)`, `var(--ks-rose)`,
 *   `var(--ks-warning)` — composição de 4 tokens de accent já existentes,
 *   mesma sensação "rainbow" sem introduzir cor nova fora do sistema.
 * - `bg-neutral-200 dark:bg-neutral-600` / `bg-white dark:bg-neutral-800` →
 *   `bg-raised` / `bg-base` (tokens de superfície).
 * - `text-neutral-600 dark:text-neutral-200` → `text-muted`.
 * - `text-sm` → `.body-callout`.
 * - `duration: 3` / `duration: 1` mágicos em `transition` → consts
 *   nomeadas no módulo (loop infinito não tem preset equivalente em
 *   `@/lib/motion` — presets ali cobrem enter/exit, não animação contínua
 *   — mesmo carve-out documentado em `MovingBorder.tsx`).
 * - `group-hover:scale-3` (shorthand não-padrão do preset Tailwind da
 *   cuicui) → `group-hover:scale-[3]` (arbitrary value padrão do Tailwind).
 */
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

import type { ShinyRotatingBorderButtonProps } from "./shiny-rotating-border-button.types";

// Loop infinito sem preset equivalente em @/lib/motion — const nomeada e documentada,
// mesmo carve-out usado em MovingBorder.tsx.
const ORBIT_DURATION_S = 3;
const TEXT_GRADIENT_DURATION_S = 1;

const RAINBOW_GRADIENT =
  "linear-gradient(135deg, var(--ks-info), var(--ks-kinpaku), var(--ks-rose), var(--ks-warning))";
const RAINBOW_GRADIENT_TEXT_STEPS = [
  "linear-gradient(90deg, var(--ks-info), var(--ks-kinpaku), var(--ks-rose), var(--ks-warning))",
  "linear-gradient(90deg, var(--ks-warning), var(--ks-info), var(--ks-kinpaku), var(--ks-rose))",
  "linear-gradient(90deg, var(--ks-rose), var(--ks-warning), var(--ks-info), var(--ks-kinpaku))",
  "linear-gradient(90deg, var(--ks-kinpaku), var(--ks-rose), var(--ks-warning), var(--ks-info))",
  "linear-gradient(90deg, var(--ks-info), var(--ks-kinpaku), var(--ks-rose), var(--ks-warning))",
];

export function ShinyRotatingBorderButton({ children, className, ...props }: ShinyRotatingBorderButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "group relative overflow-hidden rounded-full bg-raised p-px transition-transform active:scale-95",
        className
      )}
      {...props}
    >
      <motion.span
        aria-hidden="true"
        initial={{ top: 0, left: 0 }}
        animate={{
          top: ["50%", "0%", "50%", "100%", "50%"],
          left: ["0%", "50%", "100%", "50%", "0%"],
        }}
        transition={{ duration: ORBIT_DURATION_S, ease: "linear", repeat: Number.POSITIVE_INFINITY }}
        className="-translate-x-1/2 -translate-y-1/2 absolute z-10 size-8 transform-gpu blur-xs transition-transform duration-300 group-hover:scale-[3]"
      >
        <motion.span
          animate={{ rotate: ["0deg", "360deg"] }}
          transition={{ duration: ORBIT_DURATION_S, ease: "linear", repeat: Number.POSITIVE_INFINITY }}
          className="block size-full transform-gpu rounded-full"
          style={{ background: RAINBOW_GRADIENT }}
        />
      </motion.span>

      <span className="relative z-10 block rounded-full bg-base px-(--spacing-md) py-(--spacing-xs)">
        <motion.span
          animate={{ backgroundImage: RAINBOW_GRADIENT_TEXT_STEPS }}
          transition={{ duration: TEXT_GRADIENT_DURATION_S, ease: "linear", repeat: Number.POSITIVE_INFINITY }}
          className="body-callout block transform-gpu bg-clip-text tracking-tight text-muted transition-colors duration-500 group-hover:text-transparent"
        >
          {children}
        </motion.span>
      </span>
    </button>
  );
}
