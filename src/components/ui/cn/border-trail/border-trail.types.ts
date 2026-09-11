import type { Transition } from "motion/react";
import type { CSSProperties } from "react";

export interface BorderTrailProps {
  /** Classes do "cometa" que percorre a borda (cor/tamanho/blur). */
  className?: string;
  /** Tamanho do cometa em px. @default 60 */
  size?: number;
  /** Sobrescreve a transição padrão (loop infinito linear de 5s). */
  transition?: Transition;
  /** Delay (s) antes do primeiro ciclo. */
  delay?: number;
  onAnimationComplete?: () => void;
  style?: CSSProperties;
}
