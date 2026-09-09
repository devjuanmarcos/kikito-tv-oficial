"use client";
/**
 * LayoutGrid — grade de cards com imagem; clicar num card faz ele animar
 * (via `layoutId` compartilhado) pro centro, expandido sobre um scrim
 * escurecido, revelando um conteúdo. Clicar fora fecha. Adaptado da
 * Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`).
 * Componente novo, grupo "display" — sem primo no CN.
 *
 * Adaptações:
 * - `bg-white` dos cards → `bg-raised` (token reativo).
 * - Scrim `bg-black` → `bg-[oklch(0%_0_0)]` (mesma convenção de scrim de
 *   overlay do `Modal` CN), opacidade animada 0 → 0.5.
 * - `rounded-lg`/`rounded-xl` → `rounded-(--radius-lg)`. `p-10` →
 *   `p-(--spacing-3xl)`. `gap-4` → `gap-(--spacing-lg)`.
 * - `JSX.Element | React.ReactNode` → `React.ReactNode` (evita o namespace
 *   global `JSX`, que nem sempre resolve nesta config de TS).
 * - `<img alt="thumbnail">` fixo → `alt` vem do card (`card.alt`), cai pra
 *   string vazia (imagem decorativa) se ausente.
 * - `motion`/`layoutId` preservados 1:1 — é o mecanismo da transição.
 */
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { LayoutGridCard, LayoutGridProps } from "./layout-grid.types";

export function LayoutGrid({ cards, className }: LayoutGridProps) {
  const [selected, setSelected] = useState<LayoutGridCard | null>(null);
  const [lastSelected, setLastSelected] = useState<LayoutGridCard | null>(null);

  function handleClick(card: LayoutGridCard) {
    setLastSelected(selected);
    setSelected(card);
  }

  function handleOutsideClick() {
    setLastSelected(selected);
    setSelected(null);
  }

  return (
    <div
      className={cn(
        "relative mx-auto grid h-full w-full max-w-7xl grid-cols-1 gap-(--spacing-lg) p-(--spacing-3xl) md:grid-cols-3",
        className
      )}
    >
      {cards.map((card) => (
        <div key={card.id} className={card.className}>
          <motion.div
            onClick={() => handleClick(card)}
            className={cn(
              "relative overflow-hidden",
              card.className,
              selected?.id === card.id
                ? "absolute inset-0 z-50 m-auto flex h-1/2 w-full cursor-pointer flex-col flex-wrap items-center justify-center rounded-(--radius-lg) md:w-1/2"
                : lastSelected?.id === card.id
                  ? "z-40 h-full w-full rounded-(--radius-lg) bg-raised"
                  : "h-full w-full rounded-(--radius-lg) bg-raised"
            )}
            layoutId={`ks-lg-card-${card.id}`}
          >
            {selected?.id === card.id && <SelectedCard selected={selected} />}
            <motion.img
              layoutId={`ks-lg-image-${card.id}`}
              src={card.thumbnail}
              alt={card.alt ?? ""}
              className="absolute inset-0 h-full w-full object-cover object-top transition duration-200"
            />
          </motion.div>
        </div>
      ))}
      <motion.div
        onClick={handleOutsideClick}
        className={cn(
          "absolute top-0 left-0 z-10 h-full w-full bg-[oklch(0%_0_0)]",
          selected?.id ? "pointer-events-auto" : "pointer-events-none"
        )}
        animate={{ opacity: selected?.id ? 0.5 : 0 }}
      />
    </div>
  );
}

function SelectedCard({ selected }: { selected: LayoutGridCard }) {
  return (
    <div className="relative z-[60] flex h-full w-full flex-col justify-end rounded-(--radius-lg) shadow-2xl">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        className="absolute inset-0 z-10 h-full w-full bg-[oklch(0%_0_0)]"
      />
      <AnimatePresence>
        <motion.div
          layoutId={`ks-lg-content-${selected.id}`}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: MOTION_DURATION.slow, ease: "easeInOut" }}
          className="relative z-[70] px-8 pb-4"
        >
          {selected.content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
