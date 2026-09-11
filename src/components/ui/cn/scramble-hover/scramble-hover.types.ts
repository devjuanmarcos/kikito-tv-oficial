import type React from "react";

export type ScrambleRevealDirection = "start" | "end" | "center";

export interface ScrambleHoverProps {
  /** Texto exibido/embaralhado. */
  text: string;
  className?: string;
  style?: React.CSSProperties;
  /** Classe nos caracteres ainda embaralhados durante o hover. */
  scrambledClassName?: string;
  /** ms entre cada troca de glifo enquanto embaralha. @default 50 */
  scrambleSpeedMs?: number;
  /** Iterações de embaralhamento antes de estabilizar (modo não-sequencial). @default 10 */
  maxIterations?: number;
  /** Revela caractere a caractere (em vez de embaralhar tudo de uma vez). @default false */
  sequential?: boolean;
  /** Ordem de revelação no modo sequencial. @default "start" */
  revealDirection?: ScrambleRevealDirection;
  /** Embaralha só com os caracteres já presentes no texto (sem símbolos aleatórios). @default false */
  useOriginalCharsOnly?: boolean;
  /** Conjunto de caracteres usado no embaralhamento (ignorado se `useOriginalCharsOnly`). */
  characters?: string;
}
