export interface EqualizerBand {
  /** Frequência da banda, em Hz. */
  freq: number;
  /** Ganho atual, em dB — sempre dentro de [minDb, maxDb]. */
  gain: number;
}

export interface EqualizerProps {
  /** Bandas iniciais (frequência + ganho de partida). */
  defaultBands?: EqualizerBand[];
  /** Ganho máximo arrastável, em dB. */
  maxDb?: number;
  /** Ganho mínimo arrastável, em dB. */
  minDb?: number;
  /** Disparado a cada arraste, com o array de bandas atualizado. */
  onChange?: (bands: EqualizerBand[]) => void;
  /** Mostra o botão "Reset" que zera todos os ganhos. */
  showReset?: boolean;
  className?: string;
}
