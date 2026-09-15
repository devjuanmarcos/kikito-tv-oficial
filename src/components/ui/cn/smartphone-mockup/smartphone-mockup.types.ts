import type { ReactNode } from "react";

export type SmartphoneMockupVariant = "iphone" | "pixel";

export interface SmartphoneMockupProps {
  /** "iphone" = notch dinâmico estilo iPhone 14 Pro; "pixel" = câmera central estilo Google Pixel. */
  variant?: SmartphoneMockupVariant;
  /** URL de imagem pra tela. Ignorado se `children` for passado. */
  src?: string;
  /** Texto alternativo da imagem padrão. */
  alt?: string;
  /** Conteúdo customizado da tela — sobrepõe `src`. */
  children?: ReactNode;
  className?: string;
}
