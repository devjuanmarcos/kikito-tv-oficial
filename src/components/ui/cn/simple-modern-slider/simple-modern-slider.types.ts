import type React from "react";

export interface SimpleModernSliderProps {
  /** Valor selecionado (controlado). */
  value?: number;
  /** Valor inicial (não-controlado). @default 0 */
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  /** @default 100 */
  max?: number;
  step?: number;
  /** Rótulo acessível (não visível — leitor de tela). */
  label?: string;
  /** Exibe o valor atual acima do thumb. @default true */
  showValue?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
