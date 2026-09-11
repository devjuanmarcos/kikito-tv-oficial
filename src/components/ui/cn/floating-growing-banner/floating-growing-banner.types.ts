import type React from "react";

export interface FloatingGrowingBannerProps {
  /** Texto exibido enquanto a pílula está fechada (compacta). */
  label?: string;
  /** Label do campo de e-mail quando expandido. */
  inputLabel?: string;
  placeholder?: string;
  /** Chamado com o e-mail digitado ao enviar (Enter ou clique no botão). */
  onSubmit?: (email: string) => void;
  className?: string;
  style?: React.CSSProperties;
}
