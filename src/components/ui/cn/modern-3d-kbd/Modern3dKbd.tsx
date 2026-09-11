"use client";
/**
 * Modern3dKbd — tecla estilo keycap física, com relevo 3D via box-shadow em
 * duas camadas (externa + interna) e leve translação ao clicar. Adaptado de
 * cuicui.day (application-ui/kbd/modern-3d-kbd), MIT.
 *
 * Adaptações:
 * - `bg-neutral-300 dark:bg-neutral-900` / `bg-neutral-100 dark:bg-neutral-800`
 *   -> `bg-graphite` / `bg-graphite-2` (superfícies semânticas já distintas
 *   por tema).
 * - `border-neutral-500/50 dark:border-neutral-700` -> `border-rule`.
 * - `text-neutral-500 dark:text-neutral-300` -> `text-muted`.
 * - `rounded-[16px]`/`rounded-[15px]` (entre os tokens 14px e 20px, sem match
 *   exato) -> `rounded-(--radius-lg)` no keycap externo.
 * - Os dois `shadow-[...]` (luz "de cima" + sombra "de baixo" formando o
 *   relevo 3D) usam rgba branco/preto literais — é a técnica de skeuomorfismo
 *   em si (luz/sombra física), sem token equivalente; mantidos com comentário,
 *   mesmo carve-out do `Card` (`effect="tilt"` glare).
 */
import { cn } from "@/lib/utils";

import type { Modern3dKbdProps } from "./modern-3d-kbd.types";

export function Modern3dKbd({ symbol = "⌘", label = "command", className, style }: Modern3dKbdProps) {
  return (
    <kbd
      style={style}
      className={cn(
        "inline-flex transform-gpu cursor-pointer select-none rounded-(--radius-lg) border-(length:--border-width-thin) border-rule bg-graphite outline-hidden transition-all duration-150 active:shadow-none",
        // luz/sombra física do keycap — literal, sem token equivalente
        "shadow-[-10px_0px_15px_rgba(255,255,255,1),3px_10px_12.5px_rgba(0,0,0,0.1)] dark:shadow-[-10px_0px_15px_rgba(0,0,0,0.3),3px_10px_12.5px_rgba(255,255,255,0.05)]",
        className
      )}
    >
      <span
        className={cn(
          "z-10 block -translate-y-1 transform-gpu rounded-(--radius-md) bg-graphite-2 px-(--spacing-md) py-(--spacing-xs) text-muted transition-all duration-150 active:translate-y-0 active:shadow-transparent",
          "shadow-[inset_0px_2px_4px_rgba(255,255,255,0.8)] dark:shadow-[inset_0px_2px_4px_rgba(255,255,255,0.05)]"
        )}
      >
        <span aria-hidden="true" className="block text-end">
          {symbol}
        </span>
        <span className="body-caption font-medium text-nowrap">{label}</span>
      </span>
    </kbd>
  );
}
