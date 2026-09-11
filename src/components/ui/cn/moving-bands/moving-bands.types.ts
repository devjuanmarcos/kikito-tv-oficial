import type React from "react";

export interface MovingBandsProps {
  /** Tamanho do bloco do padrão diagonal (px), controla a escala das faixas */
  size?: number;
  /** Cor-base das faixas — aceita token (`var(--ks-patina)`) ou qualquer cor CSS válida */
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}
