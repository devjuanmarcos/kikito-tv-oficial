import type { ReactNode } from "react";

export interface LaptopMockupProps {
  /** URL de imagem pra tela. Ignorado se `children` for passado. */
  src?: string;
  /** Texto alternativo da imagem padrão. */
  alt?: string;
  /** Conteúdo customizado da tela — sobrepõe `src`. */
  children?: ReactNode;
  className?: string;
}
