import type React from "react";

export interface HoverBorderGradientProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  /** Elemento externo. @default "button" */
  as?: React.ElementType;
  containerClassName?: string;
  className?: string;
  /** Duração (s) de cada salto da luz entre as bordas. @default 1 */
  duration?: number;
  /** Sentido horário do ciclo. @default true */
  clockwise?: boolean;
}
