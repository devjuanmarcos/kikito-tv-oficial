export type SpinnerLoaderIntent = "primary" | "secondary" | "neutral";

export interface SpinnerLoaderProps {
  /** Diâmetro em px. @default 40 */
  size?: number;
  /** Família de cor semântica. @default "primary" */
  intent?: SpinnerLoaderIntent;
  /** Rótulo acessível (texto lido por leitor de tela). @default "Loading..." */
  label?: string;
  className?: string;
}
