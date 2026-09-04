export interface LoadingState {
  text: string;
}

export interface MultiStepLoaderProps {
  loadingStates: LoadingState[];
  loading?: boolean;
  /** Tempo em cada etapa (ms) antes de avançar pra próxima. */
  duration?: number;
  /** Ao chegar na última etapa, volta pra primeira em vez de parar. */
  loop?: boolean;
}
