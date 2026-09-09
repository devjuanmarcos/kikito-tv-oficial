export interface InfiniteMovingCardItem {
  quote: string;
  name: string;
  title: string;
}

export interface InfiniteMovingCardsProps {
  items: InfiniteMovingCardItem[];
  /** Sentido do movimento. @default "left" */
  direction?: "left" | "right";
  /** Velocidade. @default "fast" */
  speed?: "fast" | "normal" | "slow";
  /** Pausa ao passar o mouse. @default true */
  pauseOnHover?: boolean;
  className?: string;
}
