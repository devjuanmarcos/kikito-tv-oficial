export type QrCodeErrorLevel = "L" | "M" | "Q" | "H";

export interface QrCodeGeneratorProps {
  /** Valor inicial codificado no QR code (não-controlado). */
  defaultValue?: string;
  /** Tamanho do QR code em px. */
  size?: number;
  /** Cor do módulo (o "desenho" do código). */
  fgColor?: string;
  /** Cor de fundo. */
  bgColor?: string;
  /** Nível de correção de erro — maior tolera mais dano/logo central. */
  level?: QrCodeErrorLevel;
  /** Mostra o campo de texto pra editar o valor ao vivo. */
  showInput?: boolean;
  /** Mostra os botões de baixar SVG/PNG e copiar o SVG. */
  showActions?: boolean;
  className?: string;
}
