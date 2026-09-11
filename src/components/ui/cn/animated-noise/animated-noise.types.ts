export interface AnimatedNoiseProps {
  /** Opacidade da textura de ruído. @default 0.15 */
  opacity?: number;
  /** `background-size` do tile SVG (controla o "grão" percebido). @default "400px" */
  backgroundSize?: string;
  /** Liga o deslocamento em steps do ruído; `false` = ruído estático (parado). @default true */
  animated?: boolean;
  className?: string;
}
