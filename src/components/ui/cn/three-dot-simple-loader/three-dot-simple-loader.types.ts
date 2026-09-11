export type ThreeDotSimpleLoaderIntent = "primary" | "secondary" | "neutral";

export interface ThreeDotSimpleLoaderProps {
  /** Diâmetro de cada dot em px. @default 28 */
  size?: number;
  /** Família de cor semântica. @default "primary" */
  intent?: ThreeDotSimpleLoaderIntent;
  /** Rótulo acessível (texto lido por leitor de tela). @default "Loading..." */
  label?: string;
  className?: string;
}
