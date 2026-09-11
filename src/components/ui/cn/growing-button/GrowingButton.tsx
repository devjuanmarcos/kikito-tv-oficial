/**
 * GrowingButton — botão compacto (só ícone) que cresce no hover pra revelar
 * um rótulo, substituindo um tooltip pra ações pouco usadas. Adaptado de
 * cuicui.day (common-ui/buttons/growing-button), MIT.
 *
 * Adaptações:
 * - `text-neutral-400` -> `text-muted`.
 * - `hover:bg-neutral-400/15 active:bg-neutral-400/25` -> `hover:bg-graphite-2
 *   active:bg-graphite` (tokens, sem opacidade crua sobre cinza cru).
 * - `text-sm` (rótulo revelado) -> `.body-callout`.
 * - `rounded-md` (6px) -> `rounded-sm` (`--radius-sm` = 6px, match exato).
 * - `px-2 py-1 gap-1` -> spacing tokens estruturais.
 * - `max-w-20` (origem, rótulo curto "Feature list") -> `max-w-32`, folga
 *   maior pra rótulos genéricos; é uma técnica de morph via max-width fixo
 *   (não `auto`), então rótulos muito longos ainda truncam — limitação
 *   herdada da origem, não deste port.
 */
import { ChevronDownIcon, SparklesIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import type { GrowingButtonProps } from "./growing-button.types";

export function GrowingButton({ icon, label, chevron = true, className, ...props }: GrowingButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "group flex transform-gpu items-center gap-(--spacing-2xs) rounded-sm px-(--spacing-sm) py-(--spacing-2xs)",
        "text-muted transition-colors hover:bg-graphite-2 active:bg-graphite",
        className
      )}
      {...props}
    >
      <span aria-hidden="true" className="size-4 shrink-0">
        {icon ?? <SparklesIcon className="size-4" />}
      </span>
      <span className="w-fit max-w-0 transform-gpu overflow-hidden whitespace-nowrap transition-all duration-500 group-hover:max-w-32">
        <span className="body-callout inline-block opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          {label}
        </span>
      </span>
      {chevron && <ChevronDownIcon aria-hidden="true" className="size-4 shrink-0" />}
    </button>
  );
}
