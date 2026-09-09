export interface GooeyInputClassNames {
  root?: string;
  filterWrap?: string;
  buttonRow?: string;
  trigger?: string;
  input?: string;
  bubble?: string;
  bubbleSurface?: string;
}

export interface GooeyInputProps {
  placeholder?: string;
  className?: string;
  classNames?: GooeyInputClassNames;
  /** Largura (px) do controle recolhido. @default 115 */
  collapsedWidth?: number;
  /** Largura (px) do controle expandido. @default 200 */
  expandedWidth?: number;
  /** Deslocamento horizontal (px) ao expandir — alinha a bolha destacada. @default 50 */
  expandedOffset?: number;
  /** Blur do filtro "goo". @default 5 */
  gooeyBlur?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
}
