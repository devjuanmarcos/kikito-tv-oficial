export interface GlowingEffectProps {
  /** Blur (px) do glow. @default 0 */
  blur?: number;
  /** Fração central (0-1) onde o glow fica inativo. @default 0.7 */
  inactiveZone?: number;
  /** Margem (px) além da borda em que o glow ainda ativa. @default 0 */
  proximity?: number;
  /** Abertura angular (graus) do arco de glow. @default 20 */
  spread?: number;
  /** Paleta. @default "default" */
  variant?: "default" | "white";
  /** Força o glow sempre visível. @default false */
  glow?: boolean;
  className?: string;
  /** Desliga o efeito (usa a borda estática). @default false */
  disabled?: boolean;
  /** Duração (s) do movimento do arco até o cursor. @default 2 */
  movementDuration?: number;
  /** Largura (px) da borda de glow. @default 1 */
  borderWidth?: number;
}
