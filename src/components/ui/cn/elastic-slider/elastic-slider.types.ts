import type React from "react";

export interface ElasticSliderProps {
  /** Valor selecionado (controlado). */
  value?: number;
  /** Valor inicial (não-controlado). @default 50 */
  defaultValue?: number;
  /** Callback ao arrastar. */
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Rótulo acessível do slider (não visível — só leitores de tela). */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
