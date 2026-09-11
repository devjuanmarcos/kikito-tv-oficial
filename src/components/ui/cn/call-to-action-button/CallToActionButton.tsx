/**
 * CallToActionButton — pill com badge + descrição + seta, pra anunciar
 * novidades ("New version"). Adaptado de cuicui.day
 * (common-ui/buttons/call-to-action-button), MIT — inspirado pela Supabase.
 *
 * Adaptações:
 * - Badge (`bg-violet-400/20 text-violet-600 dark:text-violet-300`) ->
 *   `bg-violet-soft text-violet-soft-fg` (mesma família cromática, token).
 * - Glow de fundo (`from-violet-100 to-violet-300 backdrop-blur-md`) ->
 *   camada sólida `bg-violet-soft` com `blur-md` (evita depender de stops de
 *   gradiente sobre token, mesmo efeito visual de glow atrás do pill).
 * - `border-neutral-400/15 hover:border-neutral-400/30` -> `border-rule`
 *   (hover ganha contraste via `hover:bg-graphite` em vez de escurecer a borda).
 * - `bg-neutral-400/5 hover:bg-neutral-400/10` (pill externo) -> `bg-raised
 *   hover:bg-graphite`.
 * - `text-neutral-500 dark:text-neutral-400` (descrição + seta) -> `text-muted`.
 * - `text-sm` -> `.body-callout` (0.875rem, match exato).
 * - `rounded-full` -> `rounded-(--radius-pill)`.
 * - `focus-visible:ring-*` -> `focus-visible:outline-*` (mesmo padrão de foco
 *   já usado em `Button.tsx`).
 * - `p-1 pr-3 gap-2` / badge `px-3 py-1` -> tokens de spacing estrutural.
 */
import { ArrowRightIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import type { CallToActionButtonProps } from "./call-to-action-button.types";

export function CallToActionButton({
  badgeLabel = "New version",
  children = "Check out the new features",
  className,
  ...props
}: CallToActionButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "group relative inline-flex flex-row items-center gap-(--spacing-sm) overflow-hidden rounded-(--radius-pill)",
        "border border-rule bg-raised p-(--spacing-2xs) pr-(--spacing-md) body-callout shadow-2xs transition duration-100",
        "hover:bg-graphite focus-visible:outline-2 focus-visible:outline-patina focus-visible:outline-offset-2",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="-z-10 absolute inset-0 rounded-(--radius-pill) bg-violet-soft opacity-70 blur-md transition-opacity group-hover:opacity-100"
      />
      <span className="inline-flex items-center rounded-(--radius-pill) bg-violet-soft px-(--spacing-md) py-(--spacing-2xs) body-callout text-violet-soft-fg">
        {badgeLabel}
      </span>
      <span className="text-muted">{children}</span>
      <ArrowRightIcon className="size-5 text-muted transition-transform duration-100 group-hover:translate-x-1" />
    </button>
  );
}
