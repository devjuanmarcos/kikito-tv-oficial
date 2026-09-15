import type { ReactNode } from "react";

export type BookCoverColor =
  | "patina"
  | "kinpaku"
  | "violet"
  | "rose"
  | "danger"
  | "success"
  | "warning"
  | "info"
  | "neutral";

export type BookCoverSize = "sm" | "md" | "lg";

export interface ModernBookCoverProps {
  /** Tamanho pré-definido da capa (largura + deslocamento da lombada). */
  size?: BookCoverSize;
  /** Raio de canto da capa. */
  radius?: BookCoverSize;
  /** Cor de fundo da capa — um dos 9 tokens de acento do design system. */
  color?: BookCoverColor;
  /** Renderiza sempre em perspectiva 3D (sem esperar hover). */
  isStatic?: boolean;
  className?: string;
  children: ReactNode;
}

export interface BookCoverHeaderProps {
  children: ReactNode;
  className?: string;
}

export interface BookCoverTitleProps {
  children: ReactNode;
  className?: string;
}

export interface BookCoverDescriptionProps {
  children: ReactNode;
  className?: string;
}
