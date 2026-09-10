// Shim de tipo pro programa principal (tsc). Runtime = ./canvas-reveal-effect.js
// Ver src/components/r3f/README.md.
import type { FC } from "react";

export interface CanvasRevealEffectProps {
  animationSpeed?: number;
  opacities?: number[];
  colors?: number[][];
  containerClassName?: string;
  dotSize?: number;
  showGradient?: boolean;
}

export declare const CanvasRevealEffect: FC<CanvasRevealEffectProps>;
