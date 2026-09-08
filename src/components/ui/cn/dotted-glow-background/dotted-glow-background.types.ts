export interface DottedGlowBackgroundProps {
  className?: string;
  /** Distância entre os centros dos pontos, em px. @default 12 */
  gap?: number;
  /** Raio de cada ponto, em px. @default 2 */
  radius?: number;
  /** Cor do ponto (aceita `var(--...)`, resolvida via getComputedStyle). @default "var(--ks-text)" */
  color?: string;
  /** Cor do glow dos pontos mais brilhantes. @default "var(--ks-patina)" */
  glowColor?: string;
  /** Opacidade geral da camada. @default 0.6 */
  opacity?: number;
  /** Fade radial de fundo (0 = transparente). @default 0 */
  backgroundOpacity?: number;
  speedMin?: number;
  speedMax?: number;
  speedScale?: number;
}
