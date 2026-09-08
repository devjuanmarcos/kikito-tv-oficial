import type React from "react";

export interface SquigglyTextProps {
  /** Texto (ou nó) embrulhado pelo efeito. */
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Quadros de deslocamento distintos no ciclo. Maior = mais suave. @default 5 */
  steps?: number;
  /** ms entre trocas de filtro. Menor = mais frenético. @default 80 */
  stepDuration?: number;
  /** Deslocamento máximo em px. Número único ou par alternado por passo. @default [6, 8] */
  scale?: number | [number, number];
  /** `baseFrequency` da turbulência. Menor = ondas mais longas. @default 0.02 */
  baseFrequency?: number;
  /** Octaves da turbulência. Maior = ruído mais detalhado. @default 3 */
  numOctaves?: number;
  /** Elemento do wrapper. @default "span" */
  as?: "span" | "div";
}
