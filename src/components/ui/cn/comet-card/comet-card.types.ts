import type React from "react";

export interface CometCardProps {
  children: React.ReactNode;
  /** Profundidade da rotação 3D em graus. @default 17.5 */
  rotateDepth?: number;
  /** Deslocamento em px acompanhando o cursor. @default 20 */
  translateDepth?: number;
  className?: string;
}
