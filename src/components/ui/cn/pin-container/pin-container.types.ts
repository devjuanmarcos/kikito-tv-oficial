import type React from "react";

export interface PinContainerProps {
  children: React.ReactNode;
  /** Texto da etiqueta que aparece no hover. */
  title?: string;
  /** URL de destino do link. */
  href?: string;
  /** Classe no conteúdo do card. */
  className?: string;
  /** Classe no `<a>` externo. */
  containerClassName?: string;
}

export interface PinPerspectiveProps {
  title?: string;
}
