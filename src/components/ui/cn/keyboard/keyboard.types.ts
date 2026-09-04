export interface KeyboardProps {
  className?: string;
  /** Toca um "thock" mecânico ao pressionar/soltar cada tecla — precisa de `/sounds/sound.ogg`
   *  no projeto consumidor (não incluído aqui); sem o arquivo, degrada silenciosamente (sem som). */
  enableSound?: boolean;
  /** Mostra a última tecla pressionada num overlay grande acima do teclado. */
  showPreview?: boolean;
}
