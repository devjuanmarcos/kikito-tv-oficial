export type SpinnerSize = "xs" | "sm" | "md" | "lg" | "xl";
export type SpinnerIntent = "primary" | "secondary" | "neutral" | "current";
export type SpinnerVariant =
  | "ring"
  | "orbital"
  | "bounce-dots"
  | "slide-dots"
  | "morph-arrow"
  | "shimmer-text"
  | "pulse-text";

export interface SpinnerProps {
  size?: SpinnerSize;
  intent?: SpinnerIntent;
  /**
   * Visual style. `orbital` é núcleo pulsante + satélite orbitando.
   * `bounce-dots`/`slide-dots` são trios de pontos (pulo vertical / deslize
   * horizontal). `morph-arrow` desenha uma seta que se preenche em loop.
   * `shimmer-text`/`pulse-text` animam o próprio texto de `text` (glitch
   * cromático / escala+glow letra a letra) em vez de um ícone separado.
   * @default 'ring'
   */
  variant?: SpinnerVariant;
  /** Legenda exibida abaixo do indicador (todas as variantes exceto shimmer-text/pulse-text, que usam `text`). */
  label?: string;
  /** Texto animado — usado somente por `variant="shimmer-text"` e `variant="pulse-text"`. @default "Carregando..." */
  text?: string;
  className?: string;
  style?: React.CSSProperties;
}
