import type React from "react";

export interface TextGenerateProps {
  /** Texto revelado (dividido por espaços em palavras). */
  words: string;
  className?: string;
  style?: React.CSSProperties;
  /** Aplica blur-in além do fade. @default true */
  filter?: boolean;
  /** Duração (s) do fade/deblur de cada palavra. @default 0.5 */
  duration?: number;
}
