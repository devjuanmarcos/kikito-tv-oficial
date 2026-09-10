export interface GlobeMarker {
  lat: number;
  lng: number;
  src: string;
  label?: string;
  size?: number;
}

export interface Globe3DConfig {
  /** Raio do globo. */
  radius?: number;
  /** Cor base do globo (fallback/tint). Cor livre de cena 3D. */
  globeColor?: string;
  /** URL da textura da Terra. */
  textureUrl?: string;
  /** URL do bump/elevation map do terreno. */
  bumpMapUrl?: string;
  /** Mostrar o brilho de atmosfera. */
  showAtmosphere?: boolean;
  /** Cor da atmosfera. Cor livre de cena 3D. */
  atmosphereColor?: string;
  /** Intensidade da atmosfera. */
  atmosphereIntensity?: number;
  /** Suavidade da atmosfera (maior = mais difusa, default 3). */
  atmosphereBlur?: number;
  /** Escala do bump do terreno (0 = plano). */
  bumpScale?: number;
  /** Velocidade do auto-rotate (0 = desligado). */
  autoRotateSpeed?: number;
  /** Habilitar zoom. */
  enableZoom?: boolean;
  /** Habilitar pan. */
  enablePan?: boolean;
  /** Distância mínima de zoom. */
  minDistance?: number;
  /** Distância máxima de zoom. */
  maxDistance?: number;
  /** Rotação inicial. */
  initialRotation?: { x: number; y: number };
  /** Tamanho default do marcador. */
  markerSize?: number;
  /** Overlay de wireframe. */
  showWireframe?: boolean;
  /** Cor do wireframe. Cor livre de cena 3D. */
  wireframeColor?: string;
  /** Intensidade da luz ambiente. */
  ambientIntensity?: number;
  /** Intensidade da luz direcional. */
  pointLightIntensity?: number;
  /** Cor de fundo (null = transparente). */
  backgroundColor?: string | null;
}

export interface Globe3DProps {
  /** Marcadores a exibir no globo. */
  markers?: GlobeMarker[];
  /** Configuração do globo. */
  config?: Globe3DConfig;
  className?: string;
  /** Callback ao clicar num marcador. */
  onMarkerClick?: (marker: GlobeMarker) => void;
  /** Callback ao passar o mouse num marcador. */
  onMarkerHover?: (marker: GlobeMarker | null) => void;
}
