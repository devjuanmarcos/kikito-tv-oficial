import type React from "react";

export interface ColourfulTextProps {
  /** Texto renderizado caractere a caractere. */
  text: string;
  className?: string;
  style?: React.CSSProperties;
  /**
   * Cores percorridas pelos caracteres (embaralhadas a cada `interval`).
   * @default accent tokens da marca
   */
  colors?: string[];
  /** ms entre embaralhamentos da paleta. @default 5000 */
  interval?: number;
}
