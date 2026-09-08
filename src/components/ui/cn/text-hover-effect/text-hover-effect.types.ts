export interface TextHoverEffectProps {
  /** Texto renderizado dentro do SVG. */
  text: string;
  /** Duração (s) da transição da máscara radial atrás do cursor. @default 0 */
  duration?: number;
  /**
   * Tamanho da fonte no espaço de coordenadas do SVG (viewBox 300×100).
   * Não é tipografia de página — é calibração ao espaço vetorial. @default 56
   */
  fontSize?: number;
  className?: string;
}
