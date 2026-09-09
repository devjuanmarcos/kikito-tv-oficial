import type React from "react";

export interface DirectionAwareHoverProps {
  /** URL da imagem de fundo. */
  imageUrl: string;
  /** Texto alternativo da imagem (acessibilidade). */
  imageAlt?: string;
  /** Conteúdo que desliza a partir da borda de entrada do cursor. */
  children: React.ReactNode | string;
  childrenClassName?: string;
  imageClassName?: string;
  className?: string;
}
