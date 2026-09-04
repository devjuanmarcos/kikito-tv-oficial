export interface TerminalTypewriterProps {
  commands: string[];
  outputs?: Record<number, string[]>;
  username?: string;
  className?: string;
  typingSpeed?: number;
  delayBetweenCommands?: number;
  initialDelay?: number;
  /** Precisa de `/sounds/sound.ogg` no projeto consumidor (não incluído aqui); sem o arquivo, degrada silenciosamente. */
  enableSound?: boolean;
}
