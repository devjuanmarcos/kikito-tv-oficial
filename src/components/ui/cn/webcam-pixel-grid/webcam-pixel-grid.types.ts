export type WebcamPixelGridColorMode = "webcam" | "monochrome";

export interface WebcamPixelGridProps {
  gridCols?: number;
  gridRows?: number;
  /** Elevação máxima (px de deslocamento 3D) para pixels em movimento. */
  maxElevation?: number;
  /** Sensibilidade de detecção de movimento (0-1). */
  motionSensitivity?: number;
  /** Suavização da transição de elevação (0-1). */
  elevationSmoothing?: number;
  colorMode?: WebcamPixelGridColorMode;
  /** Cor base no modo monochrome — literal (canvas 2D fillStyle não aceita CSS var). */
  monochromeColor?: string;
  /** Cor de fundo do canvas — literal, mesmo motivo. */
  backgroundColor?: string;
  mirror?: boolean;
  /** Espaço entre células (0-1, fração do tamanho da célula). */
  gapRatio?: number;
  invertColors?: boolean;
  /** Fator de escurecimento (0-1). */
  darken?: number;
  /** Cor da borda das células — literal, mesmo motivo do fundo. */
  borderColor?: string;
  borderOpacity?: number;
  className?: string;
  onWebcamError?: (error: Error) => void;
  onWebcamReady?: () => void;
}
