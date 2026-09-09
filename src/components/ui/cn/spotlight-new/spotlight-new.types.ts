export interface SpotlightNewProps {
  /** Gradiente da faixa maior de cada lado. */
  gradientFirst?: string;
  /** Gradiente da faixa média. */
  gradientSecond?: string;
  /** Gradiente da faixa menor. */
  gradientThird?: string;
  /** Deslocamento vertical (px) das faixas. @default -350 */
  translateY?: number;
  /** Largura (px) da faixa maior. @default 560 */
  width?: number;
  /** Altura (px) das faixas. @default 1380 */
  height?: number;
  /** Largura (px) das faixas menores. @default 240 */
  smallWidth?: number;
  /** Duração (s) da oscilação. @default 7 */
  duration?: number;
  /** Amplitude (px) da oscilação em X. @default 100 */
  xOffset?: number;
}
