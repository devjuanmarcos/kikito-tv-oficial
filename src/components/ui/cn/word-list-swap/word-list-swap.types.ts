export type WordListSwapSplitBy = "words" | "characters" | "lines";
export type WordListSwapStaggerFrom = "first" | "last" | "center" | "random" | number;

export interface WordListSwapProps {
  /** Palavras/frases que se alternam. */
  words: string[];
  /** ms que cada palavra permanece antes de trocar. @default 2000 */
  rotationIntervalMs?: number;
  /** Volta pra primeira palavra ao chegar na última. @default true */
  loop?: boolean;
  /** Troca automaticamente por intervalo (desliga pra controlar só via ref). @default true */
  auto?: boolean;
  /** Granularidade da animação de troca. @default "characters" */
  splitBy?: WordListSwapSplitBy;
  /** Atraso (segundos) entre a entrada de um caractere/palavra e o próximo. @default 0 */
  staggerDuration?: number;
  /** De onde o stagger se propaga. @default "first" */
  staggerFrom?: WordListSwapStaggerFrom;
  /** Disparado após cada troca, com o novo índice. */
  onNext?: (index: number) => void;
  className?: string;
  /** Classe em cada palavra (nível acima dos caracteres). */
  splitLevelClassName?: string;
  /** Classe em cada caractere/palavra individual animado. */
  elementLevelClassName?: string;
}

export interface WordListSwapRef {
  next: () => void;
  previous: () => void;
  jumpTo: (index: number) => void;
  reset: () => void;
}
