"use client";
/**
 * PillSwitchTheme — pill vertical com sol/lua que troca claro/escuro num
 * clique, mais um botão "sistema" que aparece ao passar o mouse. Adaptado
 * de cuicui.day (application-ui/theme/pill-switch-theme), MIT.
 *
 * Adaptações:
 * - Já usava `next-themes` (`useTheme`) — mesma lib já configurada no
 *   projeto (`src/providers/ThemeProvider.tsx`), sem mudança de comportamento.
 * - `bg-neutral-50 dark:bg-neutral-900` -> `bg-raised`.
 * - `border-neutral-500/20` -> `border-rule`.
 * - `text-neutral-600 dark:text-neutral-300` -> `text-muted`.
 * - `duration-300`/`duration-150` -> `duration-[300ms]`/`duration-[150ms]`
 *   (batem exato com os tokens `--ks-motion-slow`/`--ks-motion-fast` — CSS
 *   puro, não `motion`, então bracket explícito em vez do preset TS, mesmo
 *   padrão já usado em `Slider.tsx`/`ThemeSelector.tsx`).
 */
import { MoonIcon, SunIcon, SunMoonIcon } from "lucide-react";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

import type { PillSwitchThemeProps } from "./pill-switch-theme.types";

export function PillSwitchTheme({ className }: PillSwitchThemeProps) {
  const { setTheme, theme, resolvedTheme } = useTheme();

  function handleSwitchTheme() {
    if (resolvedTheme === "dark") setTheme("light");
    else if (resolvedTheme === "light") setTheme("dark");
  }

  return (
    <div className={cn("group relative", className)}>
      <button
        type="button"
        onClick={handleSwitchTheme}
        aria-label="Alternar entre claro e escuro"
        className={cn(
          "peer group relative h-14 w-10 overflow-hidden rounded-(--radius-pill) border-(length:--border-width-hairline) border-rule bg-raised p-(--spacing-sm) transition",
          "hover:scale-110 transform-gpu transition duration-[150ms]"
        )}
      >
        <SunIcon
          className={cn(
            "absolute left-1/2 top-2 z-50 size-5 -translate-x-1/2 transform-gpu text-muted transition-all duration-[300ms]",
            resolvedTheme === "light"
              ? "translate-y-0 scale-100 opacity-100 group-hover:scale-75 group-hover:opacity-90"
              : "-translate-y-8 scale-90 opacity-50 group-hover:-translate-y-3"
          )}
        />
        <MoonIcon
          className={cn(
            "absolute bottom-2 left-1/2 z-50 size-5 -translate-x-1/2 transform-gpu text-muted transition-all duration-[300ms]",
            resolvedTheme === "dark"
              ? "translate-y-0 scale-100 opacity-100 group-hover:scale-75 group-hover:opacity-90"
              : "translate-y-8 scale-75 opacity-50 group-hover:translate-y-3"
          )}
        />
      </button>
      <button
        type="button"
        onClick={() => setTheme("system")}
        aria-label="Usar tema do sistema"
        className={cn(
          "peer group absolute left-12 top-1/2 size-10 -translate-y-1/2 overflow-hidden rounded-(--radius-pill) border-(length:--border-width-hairline) border-rule bg-raised p-(--spacing-sm) transition",
          "peer-hover:scale-110 transform-gpu transition duration-[300ms] inline-flex items-center justify-center",
          "-translate-x-4 scale-0 opacity-0 group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100"
        )}
      >
        <SunMoonIcon
          className={cn(
            "size-5 transform-gpu text-muted transition-all duration-[300ms]",
            theme === "system" ? "scale-100 opacity-100" : "scale-75 opacity-50"
          )}
        />
      </button>
    </div>
  );
}
