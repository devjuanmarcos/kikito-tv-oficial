export interface SparklesProps {
  id?: string;
  className?: string;
  /** Cor de fundo do campo. @default "transparent" */
  background?: string;
  /** Tamanho mínimo da partícula (px). @default 1 */
  minSize?: number;
  /** Tamanho máximo da partícula (px). @default 3 */
  maxSize?: number;
  /** Velocidade da animação de opacidade (twinkle). @default 4 */
  speed?: number;
  /** Cor da partícula. @default acompanha `--ks-foreground` */
  particleColor?: string;
  /** Quantidade de partículas. @default 120 */
  particleDensity?: number;
}
