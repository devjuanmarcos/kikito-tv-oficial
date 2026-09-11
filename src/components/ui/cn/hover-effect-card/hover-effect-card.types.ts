import type { ReactNode } from "react";

export interface HoverEffectCardProps {
  /** Colunas da grade de rastreamento do hover. @default 5 */
  columns?: number;
  /** Linhas da grade de rastreamento do hover. @default 5 */
  rows?: number;
  /** Rotação X máxima em graus. @default 10 */
  maxXRotation?: number;
  /** Rotação Y máxima em graus. @default 10 */
  maxYRotation?: number;
  children?: ReactNode;
  /** Classes do wrapper interno que efetivamente gira (o card em si). */
  className?: string;
  /** Classes do container externo (fora da grade de rastreamento). */
  containerClassName?: string;
}
