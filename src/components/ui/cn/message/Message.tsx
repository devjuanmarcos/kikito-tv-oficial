"use client";
/**
 * Message — layout de UMA linha de conversa (avatar + header + bolha +
 * footer), parte do kit de chat (gap real achado na varredura de
 * 2026-09-03). Equivalente ao `Message` do shadcn/ui. Compõe com `cn/bubble`
 * — a bolha em si (cor, cauda, largura) mora lá; `Message` só cuida de
 * quem manda a mensagem e onde as coisas ficam (avatar, nome, timestamp).
 *
 * Mesma decisão novo-vs-variant do `Bubble`: `cn/chat-bubble` já existente
 * é um componente FECHADO (bolha+avatar+status, sem composição). `Message`
 * é a primitiva de layout que orquestra `MessageAvatar`/`MessageContent`
 * (header/bolha/footer)/`MessageGroup` — permite montar qualquer bolha
 * (a própria `cn/bubble`, ou qualquer outra coisa) dentro da linha.
 *
 * `align` propaga via Context pros filhos (`MessageContent`/`MessageHeader`/
 * `MessageFooter`) — evita repetir a prop em cada um (API mais limpa,
 * consumidor só declara o alinhamento 1 vez no `<Message align="end">` raiz).
 *
 * `MessageAvatar` reaproveita o `Avatar` CN inteiro (src/name/icon/size/
 * status) — só reposiciona no rodapé da linha (`self-end`), que é onde o
 * avatar de chat fica ancorado (alinhado com a base da última linha de
 * texto, não com o topo).
 */
import * as React from "react";

import { Avatar } from "@/components/ui/cn/avatar";
import { cn } from "@/lib/utils";

import type {
  MessageAlign,
  MessageAvatarProps,
  MessageContentProps,
  MessageFooterProps,
  MessageGroupProps,
  MessageHeaderProps,
  MessageProps,
} from "./message.types";

const MessageAlignContext = React.createContext<MessageAlign>("start");
function useMessageAlign() {
  return React.useContext(MessageAlignContext);
}

export function Message({ align = "start", children, className, style }: MessageProps) {
  return (
    <MessageAlignContext.Provider value={align}>
      <div
        style={style}
        className={cn("flex w-full items-end gap-(--spacing-sm)", align === "end" && "flex-row-reverse", className)}
      >
        {children}
      </div>
    </MessageAlignContext.Provider>
  );
}

export function MessageAvatar({ size = "sm", className, ...avatarProps }: MessageAvatarProps) {
  return <Avatar size={size} className={cn("shrink-0", className)} {...avatarProps} />;
}

export function MessageContent({ children, className }: MessageContentProps) {
  const align = useMessageAlign();
  return (
    <div
      className={cn(
        "flex flex-col gap-(--spacing-3xs) min-w-0",
        align === "end" ? "items-end" : "items-start",
        className
      )}
    >
      {children}
    </div>
  );
}

export function MessageHeader({ children, className }: MessageHeaderProps) {
  const align = useMessageAlign();
  return (
    <div
      className={cn(
        "text-body-caption text-faint font-medium px-(--spacing-2xs)",
        align === "end" && "text-end",
        className
      )}
    >
      {children}
    </div>
  );
}

export function MessageFooter({ children, className }: MessageFooterProps) {
  const align = useMessageAlign();
  return (
    <div
      className={cn(
        "flex items-center gap-(--spacing-xs) text-body-caption text-faint px-(--spacing-2xs)",
        align === "end" && "flex-row-reverse",
        className
      )}
    >
      {children}
    </div>
  );
}

/** Empilha mensagens consecutivas do mesmo remetente com espaçamento mais apertado. */
export function MessageGroup({ children, className }: MessageGroupProps) {
  return <div className={cn("flex flex-col gap-(--spacing-2xs)", className)}>{children}</div>;
}
