/**
 * ModernSimpleQuote — citação compacta em formato "cartão": ícones de
 * aspas flanqueando o texto, fundo tintado, borda de destaque à esquerda e
 * autoria alinhada à direita. Variante de `quote-block` (mesma família:
 * blockquote estilizado com autoria), tratamento mais denso/cartão do que
 * as 4 variantes já existentes lá (`default`/`bordered`/`filled`/
 * `minimal`). Adaptado de cuicui.day
 * (common-ui/blockquotes/modern-simple-quote), MIT.
 *
 * Adaptações:
 * - `border-amber-500/70` / `bg-amber-500/15` / `text-amber-700
 *   dark:text-amber-400` → `border-warning`, `bg-warning-soft`,
 *   `text-warning-soft-fg` — família `warning` é a mais próxima do amber
 *   original (tom de "destaque/atenção").
 * - `rounded-xl` nativo (12px) → `rounded-(--radius-md)` (10px, mesmo
 *   token usado pelas variantes `default`/`filled` de `QuoteBlock.tsx`).
 * - `border-l-4` (4px) → `border-l-(length:--border-width-heavy)` (match
 *   exato do token).
 * - `text-sm` → `.body-callout`; `text-sm` da autoria → `.body-caption`.
 * - `QuoteIcon` (lucide) → SVG próprio inline, mesmo path/técnica
 *   (`fill=currentColor`, decorativo) já usada em `QuoteBlock.tsx`.
 */
import { cn } from "@/lib/utils";

import type { ModernSimpleQuoteProps } from "./modern-simple-quote.types";

function QuoteGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 28" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M0 28V17.143Q0 12 2.571 7.429T10.286 0L12.571 2.857Q9.143 4.857 7.143 8.214T5.143 14.857H10.857V28H0ZM18.286 28V17.143Q18.286 12 20.857 7.429T28.571 0L30.857 2.857Q27.429 4.857 25.429 8.214T23.429 14.857H29.143V28H18.286Z" />
    </svg>
  );
}

export function ModernSimpleQuote({ quote, author, className, style }: ModernSimpleQuoteProps) {
  return (
    <blockquote
      style={style}
      className={cn(
        "rounded-(--radius-md) border-l-(length:--border-width-heavy) border-warning bg-warning-soft px-(--spacing-lg) py-(--spacing-sm) text-warning-soft-fg",
        className
      )}
    >
      <p className="body-callout m-0 inline italic">
        <QuoteGlyph className="mr-1 -translate-y-1 inline size-3 fill-current" />
        {quote}
        <QuoteGlyph className="ml-1 translate-y-1 inline size-3 fill-current" />
      </p>
      {author && (
        <p className="body-caption mt-(--spacing-xs) text-end font-semibold italic tracking-tight">{author}</p>
      )}
    </blockquote>
  );
}
