"use client";
/**
 * Marker — indicador inline de status/nota dentro de uma conversa (ex.:
 * "Explorou 4 arquivos", "— Hoje —", um card de sistema bordado). Equivalente
 * ao `Marker` do shadcn/ui — parte do kit de chat (gap real achado na
 * varredura de 2026-09-03, junto com Bubble/Message/MessageScroller/
 * Attachment). Componentes novos porque nenhum conceito de "linha dentro de
 * uma transcrição de conversa" existia em `cn/` — `chat-bubble/ChatBubble`
 * (já existente) é só a bolha isolada, sem vocabulário pra status/separador/
 * anexo/scroller de conversa inteira.
 *
 * 3 variants:
 * - "default": linha discreta (ícone + texto), ex. status de streaming.
 * - "border": card bordado, ex. nota de sistema.
 * - "separator": linha central com o conteúdo no meio (ex. "— Hoje —").
 *
 * `asChild` (via `@radix-ui/react-slot`, mesmo padrão já usado em
 * `cn/form`/`cn/sidebar`) permite renderizar como `<a>`/`<button>` real
 * quando o marker é clicável (ex.: pular pro anchor de uma virada de
 * conversa).
 *
 * Sem `motion`: é conteúdo estático de status, não há entrada/saída
 * controlada por este componente — quem monta a lista decide se anima
 * (ex.: via `MessageScroller`/`AnimatePresence` externo).
 */
import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/lib/utils";

import type { MarkerContentProps, MarkerIconProps, MarkerProps } from "./marker.types";

export function Marker({ variant = "default", asChild = false, children, className, style }: MarkerProps) {
  const Comp = asChild ? Slot : "div";

  if (variant === "separator") {
    return (
      <Comp
        role={asChild ? undefined : "separator"}
        style={style}
        className={cn("flex items-center gap-(--spacing-sm) w-full text-body-caption text-faint", className)}
      >
        <span className="flex-1 h-px bg-rule" aria-hidden="true" />
        {children}
        <span className="flex-1 h-px bg-rule" aria-hidden="true" />
      </Comp>
    );
  }

  return (
    <Comp
      style={style}
      className={cn(
        "inline-flex items-center gap-(--spacing-xs) text-body-caption text-faint",
        variant === "border" &&
          "border border-rule rounded-(--radius-md) bg-raised px-(--spacing-md) py-(--spacing-sm) text-foreground",
        className
      )}
    >
      {children}
    </Comp>
  );
}

/** Slot de ícone decorativo — escondido de leitor de tela (o texto em MarkerContent já carrega o significado). */
export function MarkerIcon({ children, className }: MarkerIconProps) {
  return (
    <span aria-hidden="true" className={cn("inline-flex items-center shrink-0 [&>svg]:w-3.5 [&>svg]:h-3.5", className)}>
      {children}
    </span>
  );
}

export function MarkerContent({ children, className }: MarkerContentProps) {
  return <span className={cn("whitespace-nowrap", className)}>{children}</span>;
}
