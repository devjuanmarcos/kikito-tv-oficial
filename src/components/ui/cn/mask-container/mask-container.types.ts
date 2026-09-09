import type React from "react";

export interface MaskContainerProps {
  /** Conteúdo mostrado através do "buraco" da máscara. */
  children?: React.ReactNode;
  /** Conteúdo do fundo, revelado por baixo. */
  revealText?: React.ReactNode;
  /** Diâmetro (px) da máscara em repouso. @default 40 */
  size?: number;
  /** Diâmetro (px) da máscara no hover. @default 600 */
  revealSize?: number;
  className?: string;
}
