import type React from "react";

export interface BackgroundLinesProps {
  children: React.ReactNode;
  className?: string;
  svgOptions?: {
    /** Duração de cada ciclo de traço, em segundos. @default 10 */
    duration?: number;
  };
}
