/**
 * BeforeEffectButton — pseudo-elemento ::before que aparece atrás do rótulo
 * no hover (ou fica sempre visível), dando a sensação de um "pill" realçado.
 * Adaptado de cuicui.day (common-ui/buttons/before-effect-button), MIT.
 *
 * Adaptações:
 * - `text-neutral-600 dark:text-neutral-400` -> `text-muted`; hover/active
 *   escurecem pra `text-foreground` em vez de opacidade crua na mesma cor.
 * - `before:bg-neutral-500/10` (base) / `/30` (hover) / `/20` (active) ->
 *   `before:bg-graphite-2` em três níveis, mesmo token sem cor crua.
 * - `before:border-neutral-500/5 dark:before:border-neutral-600/10` ->
 *   `before:border-rule` (já adapta por tema, sem opacidade extra).
 * - `rounded-md` (6px no Tailwind puro) -> `rounded-sm` (`--radius-sm` = 6px,
 *   match exato).
 * - `px-2 py-1` -> `px-(--spacing-sm) py-(--spacing-2xs)` (spacing estrutural).
 * - `text-sm` (herdado do botão) -> `.body-callout`.
 */
import { cn } from "@/lib/utils";

import type { BeforeEffectButtonProps } from "./before-effect-button.types";

export function BeforeEffectButton({ children, className, hoverOnly = true, ...props }: BeforeEffectButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "relative body-callout px-(--spacing-sm) py-(--spacing-2xs) text-muted transition-colors",
        "hover:text-foreground active:text-foreground/90",
        "before:absolute before:inset-0 before:-z-10 before:transform-gpu before:rounded-sm before:border before:border-rule",
        "before:bg-graphite-2 before:transition before:duration-200 before:ease-out before:content-['']",
        hoverOnly
          ? "before:scale-0 before:opacity-0 hover:before:scale-100 hover:before:opacity-100"
          : "before:scale-100 before:opacity-100 hover:before:bg-graphite",
        "active:before:bg-graphite-2/70",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
