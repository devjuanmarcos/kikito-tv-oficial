import type React from "react";

export interface TextRevealCardProps {
  /** Texto visível "coberto" (fica em cinza escuro sobre o card). */
  text: string;
  /** Texto revelado sob o cursor conforme ele varre o card. */
  revealText: string;
  /** Conteúdo acima da área de reveal (título/descrição). */
  children?: React.ReactNode;
  className?: string;
}

export interface TextRevealCardTitleProps {
  children: React.ReactNode;
  className?: string;
}

export interface TextRevealCardDescriptionProps {
  children: React.ReactNode;
  className?: string;
}
