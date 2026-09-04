import type React from "react";

export interface PointerHighlightProps {
  children: React.ReactNode;
  /** className do retângulo animado que envolve `children`. */
  rectangleClassName?: string;
  /** className do ícone de ponteiro no canto do retângulo. */
  pointerClassName?: string;
  /** className do container relativo externo. */
  containerClassName?: string;
}
