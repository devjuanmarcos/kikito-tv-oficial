"use client";
/**
 * LayoutTextFlip — palavra que troca dentro de uma caixa, com animação de
 * layout (a caixa acompanha o tamanho da palavra). Adaptado da Aceternity
 * UI (ver `docs/component-import/aceternity/PLAN.md`). Componente novo,
 * grupo "display".
 *
 * Decisão 0: absorve DUAS origens próximas numa `variant`:
 * - `variant="label"` (default) = origem `layout-text-flip`: prefixo
 *   estático (`text`) + caixa com `AnimatePresence mode="popLayout"`.
 * - `variant="container"` = origem `container-text-flip`: sem prefixo, a
 *   caixa anima `width` medindo a palavra atual (`scrollWidth`).
 * As duas compartilham "palavra em caixa animada por layout" — viram a
 * mesma entrada de catálogo em vez de dois componentes quase iguais.
 *
 * Adaptações:
 * - `layoutId="subtext"` fixo (colidia entre instâncias) → `useId()`, e o
 *   componente se embrulha em `<LayoutGroup>` próprio (a origem dependia
 *   do consumidor prover um) — agora é self-contained.
 * - Cores skeuo (`bg-white dark:bg-neutral-900`, `ring-black/10`,
 *   `shadow-black/10`, `text-black dark:text-white`) → `bg-raised`,
 *   `border border-rule`, `text-foreground` (tokens reativos; o bloco
 *   `dark:` inteiro some).
 * - `text-2xl md:text-4xl` → `text-heading-05 md:text-heading-03`.
 *   `rounded-md` → `rounded-(--radius-md)`. `px-4 py-2` →
 *   `px-(--spacing-lg) py-(--spacing-sm)`.
 * - `useEffect(…, [])` com `words.length` no corpo → deps corretas.
 */
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useEffect, useId, useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { LayoutTextFlipProps } from "./layout-text-flip.types";

const BOX_CLASS =
  "relative inline-block w-fit overflow-hidden rounded-(--radius-md) border border-rule bg-raised px-(--spacing-lg) py-(--spacing-sm) text-heading-05 font-bold tracking-tight text-foreground shadow-sm md:text-heading-03";

// troca da caixa de texto — 0.35s, timing de origem (Aceternity) 1:1;
// entre `slow` (0.3) e `deliberate` (0.4), calibração própria do efeito.
const FLIP_TRANSITION = { duration: 0.35, ease: "easeInOut" } as const;

export function LayoutTextFlip({
  variant = "label",
  text = "",
  words,
  duration = 3000,
  className,
  textClassName,
}: LayoutTextFlipProps) {
  const uid = useId().replace(/[:]/g, "");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), duration);
    return () => clearInterval(id);
  }, [words.length, duration]);

  if (variant === "container") {
    // `layout` faz o motion animar a mudança de largura da caixa sozinho
    // conforme a palavra troca — sem medir `scrollWidth` na mão (a medição
    // manual lagava atrás da transição e cortava a palavra com o
    // `overflow-hidden`).
    return (
      <motion.p
        layout
        layoutId={`ks-ltf-${uid}`}
        transition={FLIP_TRANSITION}
        className={cn(BOX_CLASS, "text-center", className)}
      >
        <AnimatePresence mode="popLayout">
          <motion.span
            key={words[index]}
            initial={{ y: -32, filter: "blur(10px)", opacity: 0 }}
            animate={{ y: 0, filter: "blur(0px)", opacity: 1 }}
            exit={{ y: 32, filter: "blur(10px)", opacity: 0 }}
            transition={{ duration: MOTION_DURATION.deliberate }}
            className={cn("inline-block whitespace-nowrap", textClassName)}
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </motion.p>
    );
  }

  return (
    <LayoutGroup id={`ks-ltf-${uid}`}>
      <motion.span layout className={cn("inline-flex flex-wrap items-center gap-x-2 gap-y-1", className)}>
        {text && (
          <motion.span
            layoutId="ks-ltf-prefix"
            className="text-heading-05 font-bold tracking-tight text-foreground md:text-heading-03"
          >
            {text}
          </motion.span>
        )}
        <motion.span layout className={cn(BOX_CLASS, textClassName)}>
          <AnimatePresence mode="popLayout">
            <motion.span
              key={words[index]}
              initial={{ y: -40, filter: "blur(10px)" }}
              animate={{ y: 0, filter: "blur(0px)" }}
              exit={{ y: 50, filter: "blur(10px)", opacity: 0 }}
              transition={{ duration: MOTION_DURATION.slower }}
              className="inline-block whitespace-nowrap"
            >
              {words[index]}
            </motion.span>
          </AnimatePresence>
        </motion.span>
      </motion.span>
    </LayoutGroup>
  );
}
