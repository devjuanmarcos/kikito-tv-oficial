import type React from "react";

export interface ImagesSliderProps {
  images: string[];
  children: React.ReactNode;
  /** Renderiza um scrim escuro sobre a imagem. @default true */
  overlay?: boolean;
  overlayClassName?: string;
  className?: string;
  /** Troca automática a cada 5s. @default true */
  autoplay?: boolean;
  /** Direção da saída do slide. @default "up" */
  direction?: "up" | "down";
}
