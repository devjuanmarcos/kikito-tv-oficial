import type React from "react";

export interface ExpandableCardItem {
  title: string;
  description: string;
  /** URL da imagem de capa (thumbnail e cabeçalho do card expandido). */
  src: string;
  ctaText?: string;
  ctaLink?: string;
  /** Corpo do card expandido — nó React ou função que retorna um. */
  content: React.ReactNode | (() => React.ReactNode);
}

export interface ExpandableCardListProps {
  items: ExpandableCardItem[];
  className?: string;
}
