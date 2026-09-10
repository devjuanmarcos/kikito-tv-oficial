export interface CanvasRevealEffectProps {
  /**
   * Velocidade da revelação dos dots.
   * 0.1 = mais lento, 1.0 = mais rápido.
   */
  animationSpeed?: number;
  /** Faixa de opacidades sorteadas por dot (10 valores). */
  opacities?: number[];
  /**
   * Cores dos dots em RGB 0–255 (`[[r,g,b], ...]`). 1, 2 ou 3 triplas.
   * Sem token: o shader GLSL lê número cru, não CSS var.
   */
  colors?: number[][];
  containerClassName?: string;
  /** Tamanho do dot em px de shader (default 3). */
  dotSize?: number;
  /** Scrim em gradiente na base, cobrindo o campo até ~84%. */
  showGradient?: boolean;
}

export interface DotMatrixProps {
  colors?: number[][];
  opacities?: number[];
  totalSize?: number;
  dotSize?: number;
  shader?: string;
  center?: ("x" | "y")[];
}

export type ShaderUniforms = {
  [key: string]: {
    value: number[] | number[][] | number;
    type: string;
  };
};

export interface ShaderProps {
  source: string;
  uniforms: ShaderUniforms;
  maxFps?: number;
}
