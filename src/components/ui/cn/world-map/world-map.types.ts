export interface WorldMapDot {
  start: { lat: number; lng: number; label?: string };
  end: { lat: number; lng: number; label?: string };
}

export interface WorldMapProps {
  /** Pares origem→destino; cada par vira um arco animado + pontos pulsantes. */
  dots?: WorldMapDot[];
  /** Cor do arco e dos pontos. @default "var(--ks-info)" */
  lineColor?: string;
  className?: string;
}
