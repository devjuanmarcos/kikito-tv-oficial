import type React from "react";

export interface NoiseBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  /** 3 cores livres pro gradiente que flutua atrás do ruído. */
  gradientColors?: string[];
  /** Opacidade da textura de ruído (0-1). @default 0.2 */
  noiseIntensity?: number;
  /** Velocidade do gradiente flutuando. @default 0.1 */
  speed?: number;
  backdropBlur?: boolean;
  /** @default true */
  animating?: boolean;
}
