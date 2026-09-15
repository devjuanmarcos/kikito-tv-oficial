export type BarCodeFormat =
  | "CODE128"
  | "CODE39"
  | "EAN13"
  | "EAN8"
  | "UPC"
  | "ITF14"
  | "MSI"
  | "pharmacode"
  | "codabar";

export interface BarCodeGeneratorProps {
  /** Valor inicial codificado no código de barras (não-controlado). */
  defaultValue?: string;
  /** Simbologia usada pra codificar o valor. */
  format?: BarCodeFormat;
  /** Cor das barras. */
  lineColor?: string;
  /** Cor de fundo. */
  background?: string;
  /** Largura de cada módulo (barra mais fina), em px. */
  width?: number;
  /** Altura das barras, em px. */
  height?: number;
  /** Mostra o valor por extenso abaixo das barras. */
  displayValue?: boolean;
  /** Mostra o campo de texto pra editar o valor ao vivo. */
  showInput?: boolean;
  /** Mostra os botões de baixar SVG/PNG e copiar o SVG. */
  showActions?: boolean;
  className?: string;
}
