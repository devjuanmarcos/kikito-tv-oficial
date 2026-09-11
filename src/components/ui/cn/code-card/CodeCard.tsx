/**
 * CodeCard — cartão de código com o nome da linguagem rotacionado na
 * lateral esquerda; leve deslocamento horizontal no hover. Adaptado de
 * cuicui.day (application-ui/code/code-card), MIT.
 *
 * Adaptações:
 * - `bg-white dark:bg-neutral-800` -> `bg-raised`; `border-neutral-500/15`
 *   -> `border-rule`; `text-neutral-400/500` -> `text-faint`;
 *   `text-neutral-600/300` -> `text-foreground`.
 * - `text-sm` (linguagem + código) -> `text-body-callout` (0.875rem, mesmo
 *   valor em px do `text-sm` original).
 */
import { cn } from "@/lib/utils";

import type { CodeCardProps } from "./code-card.types";

export function CodeCard({ code, language, className, style }: CodeCardProps) {
  return (
    <div
      style={style}
      className={cn(
        "group max-w-md overflow-hidden rounded-(--radius-xl) border border-rule bg-raised shadow-sm transition-transform duration-300 hover:-translate-x-1",
        className
      )}
    >
      <div className="flex items-end">
        <span
          className="shrink-0 pr-(--spacing-3xs) pb-(--spacing-lg) pl-(--spacing-sm) text-end font-medium tracking-widest text-faint text-body-callout"
          style={{ writingMode: "sideways-lr", textOrientation: "mixed" }}
        >
          {language}
        </span>
        <div className="w-full rounded-(--radius-xl) border-l border-rule bg-raised px-(--spacing-lg) py-(--spacing-sm) shadow-lg transition-transform duration-300 group-hover:translate-x-1">
          <pre className="overflow-x-auto pr-(--spacing-lg)">
            <code className="font-mono text-body-callout text-foreground">{code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
