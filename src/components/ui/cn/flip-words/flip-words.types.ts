import type React from "react";

export interface FlipWordsProps {
  /** Palavras que se alternam. */
  words: string[];
  /** ms que cada palavra permanece antes de trocar. @default 3000 */
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}
