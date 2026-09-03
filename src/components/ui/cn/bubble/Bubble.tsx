"use client";
/**
 * Bubble — superfície de mensagem numa conversa (o "balão" em si), parte do
 * kit de chat (gap real achado na varredura de 2026-09-03). Equivalente ao
 * `Bubble` do shadcn/ui.
 *
 * Decisão novo-vs-variant vs. `cn/chat-bubble` (já existente): aquele é um
 * componente FECHADO — 1 mensagem, 1 avatar, 1 status, sem composição (nada
 * de reactions, sem agrupar bolhas consecutivas do mesmo remetente, sem
 * separar "moldura da bolha" de "quem manda a mensagem"). `Bubble` é a
 * primitiva de baixo nível que `Message` (irmão deste componente) usa pra
 * montar uma linha de conversa completa — igual à relação `VerticalNav` vs.
 * `Sidebar` já estabelecida nesta mesma varredura.
 *
 * 7 variants mapeadas pros tokens de intent: `default`/`secondary` = mensagem
 * "própria" colorida (patina/kinpaku sólido), `muted`/`tinted` = superfícies
 * mais suaves (graphite / patina-soft), `outline`/`ghost` = sem preenchimento,
 * `destructive` = mensagem de erro (bg-danger).
 *
 * Cantos: o canto do lado da "cauda" (bottom-left quando `align=start`,
 * bottom-right quando `align=end`) fica com radius menor — mesmo detalhe
 * visual de qualquer app de chat real (iMessage/WhatsApp), não é capricho.
 * Largura: até 80% do container (`ghost` ocupa 100%, já que normalmente não
 * tem fundo pra precisar de limite visual).
 */
import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/lib/utils";

import type {
  BubbleAlign,
  BubbleContentProps,
  BubbleGroupProps,
  BubbleProps,
  BubbleReactionsProps,
  BubbleVariant,
} from "./bubble.types";

const VARIANT_CLS: Record<BubbleVariant, string> = {
  default: "bg-patina text-patina-fg",
  secondary: "bg-kinpaku text-kinpaku-fg",
  muted: "bg-graphite text-foreground",
  tinted: "bg-patina-soft text-patina-soft-fg",
  outline: "bg-transparent border border-rule text-foreground",
  ghost: "bg-transparent text-foreground",
  destructive: "bg-danger text-danger-fg",
};

export function Bubble({ variant = "default", align = "start", children, className, style }: BubbleProps) {
  const tailCorner: Record<BubbleAlign, string> = {
    start: "rounded-bl-(--radius-xs)",
    end: "rounded-br-(--radius-xs)",
  };
  return (
    <div
      style={style}
      className={cn(
        "relative rounded-(--radius-lg) px-(--spacing-md) py-(--spacing-sm) text-body-callout leading-normal w-fit",
        variant === "ghost" ? "max-w-full" : "max-w-[80%]",
        tailCorner[align],
        VARIANT_CLS[variant],
        align === "end" && "ms-auto",
        className
      )}
    >
      {children}
    </div>
  );
}

export function BubbleContent({ asChild = false, children, className }: BubbleContentProps) {
  const Comp = asChild ? Slot : "div";
  return <Comp className={cn("[&_p]:m-0 [&_p+p]:mt-(--spacing-xs)", className)}>{children}</Comp>;
}

/** Chips de reação sobrepondo a borda da bolha — `Bubble` já é `relative`, então isto ancora nela. */
export function BubbleReactions({ side = "bottom", align = "end", children, className }: BubbleReactionsProps) {
  return (
    <div
      className={cn(
        "absolute flex items-center gap-(--spacing-3xs) bg-raised border border-rule rounded-(--radius-pill) px-(--spacing-xs) py-(--spacing-3xs) shadow-[0_2px_8px_oklch(0%_0_0/0.25)]",
        side === "top" ? "-top-3" : "-bottom-3",
        align === "start" ? "left-2" : "right-2",
        className
      )}
    >
      {children}
    </div>
  );
}

/** Agrupa bolhas consecutivas do mesmo remetente com espaçamento mais apertado que o padrão entre linhas de `Message`. */
export function BubbleGroup({ children, className }: BubbleGroupProps) {
  return <div className={cn("flex flex-col gap-(--spacing-3xs)", className)}>{children}</div>;
}
