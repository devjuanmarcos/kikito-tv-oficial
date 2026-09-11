"use client";
/**
 * ThemeSwitcher — botão com orbe gradiente (sol quente / lua fria) que
 * revela um "crescente" no modo escuro, mais o rótulo "Light"/"Dark" com
 * blur-swap. Adaptado de cuicui.day
 * (application-ui/theme/theme-switcher/theme-switcher-button), MIT.
 *
 * Adaptações:
 * - Origem usava `useState` local só pra decorar a demo (não trocava tema
 *   de verdade) — trocado por `useTheme` (`next-themes`), já configurado
 *   no projeto (mesma abordagem de `PillSwitchTheme`/`cn-header.tsx`), pra
 *   ser funcional de verdade.
 * - `border-neutral-500/10` -> `border-rule`; `bg-white dark:bg-neutral-800`
 *   -> `bg-raised`; `text-neutral-600 dark:text-neutral-300` -> `text-muted`;
 *   `hover:bg-neutral-100 dark:hover:bg-neutral-700` -> `hover:bg-graphite`.
 * - Gradientes `from-indigo-400 to-sky-200` (lua) e
 *   `from-rose-400 to-amber-300`/`dark:from-rose-600 dark:to-amber-600`
 *   (sol) mantidos literais — são a própria metáfora visual do componente
 *   (frio = lua, quente = sol), não decoração incidental; sem token
 *   semântico equivalente, mesmo racional já usado pros swatches do
 *   `ColorPicker`/`ArcColorPicker`.
 * - Máscara circular que "recorta" o crescente (`bg-white dark:bg-neutral-800`
 *   + hover) -> `bg-raised`/`group-hover:bg-graphite` (mesma cor do botão,
 *   pra continuar disfarçando o corte em qualquer tema).
 * - `duration-500` -> `duration-[500ms]` (bate exato com `--ks-motion-slower`).
 * - `duration-1000` (fade do rótulo "Light"/"Dark") não tem token — é maior
 *   que o teto da escala (`slower` = 500ms). Mantido literal 1000ms,
 *   documentado como acima do teto (mesmo padrão de exceção já usado nas
 *   seções de Radius/Bordas do CLAUDE.md).
 */
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

import type { ThemeSwitcherProps } from "./theme-switcher.types";

export function ThemeSwitcher({ className }: ThemeSwitcherProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      className={cn(
        "group relative inline-flex items-center gap-(--spacing-sm) overflow-hidden rounded-(--radius-md) border-(length:--border-width-hairline) border-rule bg-raised px-(--spacing-sm) py-(--spacing-2xs) font-medium tracking-tight text-muted hover:bg-graphite",
        className
      )}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      type="button"
      aria-label="Alternar entre claro e escuro"
    >
      <span className="relative size-6 scale-75 rounded-(--radius-pill) bg-linear-to-tr">
        {/* gradiente lua: fria, cores literais — metáfora visual, ver comentário acima */}
        <span
          className={cn(
            "absolute left-0 top-0 z-10 h-full w-full transform-gpu rounded-(--radius-pill) bg-linear-to-tr from-indigo-400 to-sky-200 transition-colors duration-[500ms]",
            isDark ? "scale-100" : "scale-90"
          )}
        />
        {/* gradiente sol: quente, cores literais — metáfora visual, ver comentário acima */}
        <span
          className={cn(
            "absolute left-0 top-0 z-10 h-full w-full transform-gpu rounded-(--radius-pill) bg-linear-to-tr from-rose-400 to-amber-300 transition-colors duration-[500ms] dark:from-rose-600 dark:to-amber-600",
            !isDark ? "opacity-100" : "opacity-0"
          )}
        />
        {/* máscara que "recorta" o crescente no modo escuro — mesma cor do botão pra disfarçar o corte */}
        <span
          className={cn(
            "absolute right-0 top-0 z-20 size-4 origin-top-right transform-gpu rounded-(--radius-pill) bg-raised transition-transform duration-[500ms] group-hover:bg-graphite",
            isDark ? "scale-100" : "scale-0"
          )}
        />
      </span>
      <span className="relative h-6 w-12">
        <span
          className={cn(
            // duration-[1000ms]: acima do teto da escala (slower/500ms) — mantido 1:1 da origem
            "absolute left-0 top-0 body-callout transition-all duration-[1000ms]",
            !isDark ? "-translate-y-4 opacity-0 blur-lg" : "translate-y-0 opacity-100 blur-none"
          )}
        >
          Dark
        </span>
        <span
          className={cn(
            "absolute left-0 top-0 body-callout transition-all duration-[1000ms]",
            isDark ? "translate-y-4 opacity-0 blur-lg" : "translate-y-0 opacity-100 blur-none"
          )}
        >
          Light
        </span>
      </span>
    </button>
  );
}
