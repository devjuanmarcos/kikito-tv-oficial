/**
 * InlineCode — `<code>` inline estilizado pra citar trechos de código em
 * meio a texto corrido. Adaptado de cuicui.day
 * (application-ui/code/inline-code), MIT.
 *
 * Adaptações:
 * - `rounded-lg` (~8px na origem) -> `rounded-(--radius-base)` (8px, token
 *   sem classe direta — ver CLAUDE.md).
 * - `border-black/5` + gradiente sutil -> `border-rule` + `bg-graphite`
 *   (mesmo par de superfície já usado no `CodeBlock` irmão pra código).
 * - `text-neutral-900 dark:text-neutral-100` -> `text-foreground`.
 * - `text-sm` -> `text-body-callout` (0.875rem, mesmo valor em px).
 */
import { cn } from "@/lib/utils";

import type { InlineCodeProps } from "./inline-code.types";

export function InlineCode({ children, className, style }: InlineCodeProps) {
  return (
    <code
      style={style}
      className={cn(
        "rounded-(--radius-base) border border-rule bg-graphite px-(--spacing-xs) py-(--spacing-2xs) font-mono text-body-callout text-foreground tracking-tight",
        className
      )}
    >
      {children}
    </code>
  );
}
