import type React from "react";

export interface LayoutGridCard {
  id: number;
  /** Conteúdo mostrado quando o card está selecionado/expandido. */
  content: React.ReactNode;
  /** Classes de grid do card (ex.: "col-span-2 row-span-2"). */
  className?: string;
  /** URL da imagem de fundo. */
  thumbnail: string;
  /** Texto alternativo da imagem (acessibilidade). */
  alt?: string;
}

export interface LayoutGridProps {
  cards: LayoutGridCard[];
  className?: string;
}
