import type { CSSProperties, ReactNode } from "react";

export interface ModernInnerShadowCardProps {
  /** Título abaixo da área de conteúdo. @default "Damn good card" */
  title?: string;
  /** Descrição abaixo do título. */
  description?: string;
  /** Conteúdo/placeholder na área superior do card. */
  placeholder?: ReactNode;
  className?: string;
  style?: CSSProperties;
}
