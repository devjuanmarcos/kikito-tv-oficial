import type React from "react";

export interface ArcColorPickerSwatch {
  /** Valor CSS (hex ou `linear-gradient(...)`) — é a própria paleta selecionável, não decoração. */
  value: string;
  /** Marca o swatch como gradiente (afeta só semântica/acessibilidade, não o render). */
  gradient?: boolean;
}

export interface ArcColorPickerProps {
  /** Cor selecionada (controlado) — string CSS (`hsla(...)`, hex, gradiente). */
  value?: string;
  /** Cor inicial (não-controlado). */
  defaultValue?: string;
  /** Callback ao selecionar uma cor (swatch ou pelo slider 2-eixos). */
  onChange?: (color: string) => void;
  /** Paleta de swatches exibida acima do slider. */
  swatches?: ArcColorPickerSwatch[];
  /** Intensidade do grão/noise no preview (controlado), 0-100. */
  grain?: number;
  /** Intensidade inicial do grão (não-controlado). @default 30 */
  defaultGrain?: number;
  /** Callback ao arrastar o slider de grão. */
  onGrainChange?: (grain: number) => void;
  className?: string;
  style?: React.CSSProperties;
}
