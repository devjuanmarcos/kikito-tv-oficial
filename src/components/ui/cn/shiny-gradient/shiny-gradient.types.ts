import type { HTMLAttributes } from "react";

export interface SkeletonShinyGradientProps extends HTMLAttributes<HTMLDivElement> {
  /** Direção da varredura do brilho. @default "horizontal" */
  orientation?: "horizontal" | "vertical";
}
