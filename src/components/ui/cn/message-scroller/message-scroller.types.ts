import type React from "react";

export type MessageScrollerDefaultPosition = "start" | "end" | "last-anchor";
export type MessageScrollerButtonSide = "start" | "end";

export interface MessageScrollerProviderProps {
  /** Segue o conteúdo novo automaticamente enquanto o leitor estiver na borda ao vivo (fim). @default true */
  autoScroll?: boolean;
  /** Posição inicial ao montar. "last-anchor" é tratado como "end" (simplificação — ver comentário no topo do arquivo). @default "end" */
  defaultScrollPosition?: MessageScrollerDefaultPosition;
  children: React.ReactNode;
}

export interface MessageScrollerProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export interface MessageScrollerViewportProps {
  children: React.ReactNode;
  className?: string;
}

export interface MessageScrollerContentProps {
  children: React.ReactNode;
  className?: string;
}

export interface MessageScrollerItemProps {
  /** Marca a linha como início de uma nova virada de conversa (ex.: 1ª mensagem de uma resposta). */
  scrollAnchor?: boolean;
  children: React.ReactNode;
  className?: string;
}

export interface MessageScrollerButtonProps {
  /** "end" (padrão) pula pro fim da transcrição; "start" pro início. */
  side?: MessageScrollerButtonSide;
  children?: React.ReactNode;
  className?: string;
}
