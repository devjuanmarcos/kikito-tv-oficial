import type React from "react";

export type VariableFontCursorFalloff = "linear" | "exponential" | "gaussian";

export interface VariableFontCursorProps {
  /** Texto renderizado letra a letra. */
  children: string;
  className?: string;
  style?: React.CSSProperties;
  /** `font-variation-settings` longe do cursor. @default "'wght' 400" */
  fromFontVariationSettings?: string;
  /** `font-variation-settings` no centro da zona de proximidade. @default "'wght' 900" */
  toFontVariationSettings?: string;
  /** Raio (px) da zona de proximidade ao redor de cada letra. @default 50 */
  radiusPx?: number;
  /** Curva de interpolação entre `from` e `to` conforme a distância. @default "linear" */
  falloff?: VariableFontCursorFalloff;
  /**
   * Container cuja área conta pra proximidade do mouse. Por padrão é o
   * próprio wrapper do texto — passe um ref maior (ex. a seção inteira) pra
   * reagir ao cursor antes dele tocar as letras.
   */
  containerRef?: React.RefObject<HTMLElement | null>;
}
