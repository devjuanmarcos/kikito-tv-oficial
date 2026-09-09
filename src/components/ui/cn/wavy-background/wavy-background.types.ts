import type React from "react";

export interface WavyBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  /** Classe no conteúdo (z-10, acima das ondas). */
  className?: string;
  /** Classe no container externo. */
  containerClassName?: string;
  /**
   * Cores das 5 ondas. Valores literais — canvas 2D `strokeStyle` não
   * aceita CSS var (mesma limitação de `particle-field`/`vortex`).
   * @default tons próximos de info/patina/violet/rose
   */
  colors?: string[];
  /** Largura do traço de cada onda. @default 50 */
  waveWidth?: number;
  /** Cor de preenchimento do fundo a cada frame. @default "transparent" */
  backgroundFill?: string;
  /** Blur (px) aplicado ao canvas. @default 10 */
  blur?: number;
  /** Velocidade da animação. @default "fast" */
  speed?: "slow" | "fast";
  /** Opacidade global das ondas. @default 0.5 */
  waveOpacity?: number;
}
