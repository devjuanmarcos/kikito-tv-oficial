import type React from "react";

export interface MovingBorderButtonProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  /** Raio da borda (qualquer unidade CSS). @default "1.75rem" */
  borderRadius?: string;
  /** Elemento externo. @default "button" */
  as?: React.ElementType;
  /** Duração (ms) de uma volta completa do ponto de luz. @default 3000 */
  duration?: number;
  containerClassName?: string;
  borderClassName?: string;
  className?: string;
}

export interface MovingBorderProps {
  children: React.ReactNode;
  duration?: number;
  rx?: string;
  ry?: string;
}
