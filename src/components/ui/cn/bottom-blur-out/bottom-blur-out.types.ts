export interface BottomBlurOutProps {
  /** Altura do scrim (qualquer unidade CSS). @default "7%" */
  height?: string;
  /** Quantas camadas de blur progressivo empilhar (mais = transição mais suave). @default 5 */
  layers?: number;
  /** Blur máximo (px) da camada mais forte (dobra a cada camada, começando em 1px). @default 32 */
  maxBlurPx?: number;
  className?: string;
}
