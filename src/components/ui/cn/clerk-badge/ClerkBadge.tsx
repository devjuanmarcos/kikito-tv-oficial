/**
 * ClerkBadge — badge compacto com moldura tracejada nos 4 lados (inspirado
 * na documentação da Clerk), pra marcar um recurso como "Beta"/preview.
 * Variante de `badge` — mesma família, tratamento visual bem diferente
 * (moldura de linhas em vez de preenchimento/dot). Adaptado de cuicui.day
 * (common-ui/badges/clerk-badge), MIT.
 *
 * Adaptações:
 * - `bg-blue-50 dark:bg-blue-950` / `text-blue-500` / `text-blue-200
 *   dark:text-blue-900` (moldura) → `bg-info-soft` / `text-info` /
 *   `text-info/30` — família `info` é a mais próxima do azul original
 *   (rótulo informativo, não é erro/sucesso/aviso).
 * - `text-[0.625rem]/[0.875rem]` cru → mantido como exceção documentada:
 *   abaixo do mínimo da escala de tipografia (`.body-caption` = 0.75rem),
 *   mas é genuinamente um micro-label (badge inline "Beta"), não conteúdo
 *   primário.
 * - `inset-x-[-0.1875rem]`/`px-[0.1875rem]` (3px) → mantido: não bate exato
 *   com nenhum step da escala de spacing (2px/4px mais próximos), mas o
 *   offset de 3px é o que alinha a moldura tracejada com o texto; alterar
 *   pra 2px ou 4px desalinha visivelmente as linhas.
 */
import { cn } from "@/lib/utils";

import type { ClerkBadgeProps } from "./clerk-badge.types";

function DashedLine({ orientation, className }: { orientation: "horizontal" | "vertical"; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      height={orientation === "horizontal" ? "1" : "100%"}
      width={orientation === "horizontal" ? "100%" : "1"}
      stroke="currentColor"
      strokeDasharray="3.3 1"
    >
      {orientation === "horizontal" ? (
        <line x1="0" x2="100%" y1="0.5" y2="0.5" />
      ) : (
        <line x1="0.5" x2="0.5" y1="0" y2="100%" />
      )}
    </svg>
  );
}

export function ClerkBadge({ children = "Beta", className, ...props }: ClerkBadgeProps) {
  return (
    <span
      className={cn(
        "relative bg-info-soft px-[0.1875rem] font-medium text-info",
        // below scale minimum: micro-label genuíno (badge "Beta"), ver comentário no topo do arquivo
        "text-[0.625rem] leading-[0.875rem]",
        className
      )}
      {...props}
    >
      {children}
      <DashedLine
        orientation="horizontal"
        className="-top-px absolute inset-x-[-0.1875rem] block transform-gpu text-info/30"
      />
      <DashedLine
        orientation="horizontal"
        className="-bottom-px absolute inset-x-[-0.1875rem] block transform-gpu text-info/30"
      />
      <DashedLine
        orientation="vertical"
        className="-left-px absolute inset-y-[-0.1875rem] block transform-gpu text-info/30"
      />
      <DashedLine
        orientation="vertical"
        className="-right-px absolute inset-y-[-0.1875rem] block transform-gpu text-info/30"
      />
    </span>
  );
}
