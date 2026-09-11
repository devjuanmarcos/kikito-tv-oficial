"use client";
/**
 * ModernDetailedKbd — tecla com camadas de shadow detalhadas simulando
 * profundidade/reflexo (mais sutil que o `Modern3dKbd`), estados hover/active.
 * Adaptado de cuicui.day (application-ui/kbd/modern-detailed-kbd), MIT.
 *
 * Adaptações:
 * - `from-neutral-200 to-neutral-200/50 dark:from-neutral-950 dark:to-neutral-950/65`
 *   -> `from-graphite to-graphite/50` (gradiente com token semântico único —
 *   já diferencia luz/escuro sozinho, sem par dark: explícito).
 * - `text-neutral-800 dark:text-neutral-300` -> `text-foreground`.
 * - `rounded-lg` sem sufixo de token (bug latente documentado no CLAUDE.md:
 *   resolve pro `--radius` nativo do Tailwind, não pro nosso) -> `rounded-(--radius-md)`.
 * - As 6 camadas de `shadow-[...]` (default/hover/active × light/dark) formam
 *   o relevo físico da tecla — rgba preto/branco literais, sem token
 *   equivalente (mesmo carve-out do `Modern3dKbd`); mantidas 1:1.
 */
import { cn } from "@/lib/utils";

import type { ModernDetailedKbdProps } from "./modern-detailed-kbd.types";

export function ModernDetailedKbd({ children, className, style }: ModernDetailedKbdProps) {
  return (
    <kbd
      style={style}
      className={cn(
        "grid transform-gpu select-none place-content-center text-nowrap rounded-(--radius-md) px-(--spacing-lg) py-(--spacing-sm) body-callout font-medium tracking-tighter transition-all duration-100",
        "bg-linear-to-b from-graphite to-graphite/50 text-foreground",
        // camadas de relevo físico — literal, sem token equivalente (default/hover/active)
        "shadow-[0_1.5px_0.5px_1.5px_rgba(0,0,0,0.1),_0_0_0.5px_1px_rgba(0,0,0,0.25),_inset_0_1px_0.5px_0.5px_rgba(255,255,255,0.4),_inset_0_1px_1px_1px_rgba(255,255,255,0.8)]",
        "dark:shadow-[0_1.5px_0.5px_2.5px_rgba(0,0,0,0.4),_0_0_0.5px_1px_rgba(0,0,0,1),_inset_0_2px_1px_1px_rgba(0,0,0,0.25),_inset_0_1px_1px_1px_rgba(255,255,255,0.2)]",
        "hover:shadow-[0_0_0_0_rgba(0,0,0,0),_0_0_0.5px_1px_rgba(0,0,0,0.25),_inset_0_1px_0.5px_0.5px_rgba(255,255,255,0.4),_inset_0_1px_1px_1px_rgba(255,255,255,0.8)]",
        "dark:hover:shadow-[0_0_0_0_rgba(0,0,0,0),_0_0_0.5px_1px_rgba(0,0,0,1),_inset_0_2px_1px_1px_rgba(0,0,0,0.25),_inset_0_1px_1px_0_rgba(255,255,255,0.15)]",
        "active:shadow-[0_0_0_0_rgba(0,0,0,0),_0_0_1px_1px_rgba(0,0,0,0.15),_inset_0_1px_0.5px_0.5px_rgba(0,0,0,0.3),_inset_0_1.5px_1.5px_1.5px_rgba(255,255,255,0.6)]",
        "dark:active:shadow-[0_0_0_0_rgba(0,0,0,0),_0_0_1px_1px_rgba(0,0,0,1),_inset_0_2px_2px_1px_rgba(0,0,0,1),_inset_0_2px_2px_0_rgba(255,255,255,0.1)]",
        className
      )}
    >
      {children}
    </kbd>
  );
}
