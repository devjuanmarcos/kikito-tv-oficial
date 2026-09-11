import type React from "react";

export interface ModernGlassyAlertProps {
  /** Pílula de destaque opcional mostrada ao lado da mensagem (ex.: "Novo"). */
  badge?: string;
  /** Conteúdo da mensagem. */
  children: React.ReactNode;
  /** Envolve a mensagem num link quando informado. */
  href?: string;
  /** Exibe o botão de fechar (×). @default true */
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
  style?: React.CSSProperties;
}
