import type React from "react";

export interface HeroHighlightProps {
  children: React.ReactNode;
  /** Classe no conteúdo (z-20). */
  className?: string;
  /** Classe no container (fundo, altura). */
  containerClassName?: string;
}

export interface HighlightProps {
  children: React.ReactNode;
  className?: string;
}
