import type { CSSProperties } from "react";

export interface ModernSimpleQuoteProps {
  /** Texto da citação. */
  quote: string;
  /** Nome do autor, alinhado à direita abaixo da citação. */
  author?: string;
  className?: string;
  style?: CSSProperties;
}
