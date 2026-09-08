import type React from "react";

export interface CardContainerProps {
  children?: React.ReactNode;
  /** Classe no wrapper interno (o que rotaciona). */
  className?: string;
  /** Classe no container externo (perspective). */
  containerClassName?: string;
}

export interface CardBodyProps {
  children: React.ReactNode;
  className?: string;
}

export interface CardItemProps {
  /** Elemento a renderizar. @default "div" */
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
  translateX?: number | string;
  translateY?: number | string;
  translateZ?: number | string;
  rotateX?: number | string;
  rotateY?: number | string;
  rotateZ?: number | string;
  [key: string]: unknown;
}
