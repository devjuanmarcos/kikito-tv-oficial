import type React from "react";

export interface AppleCarouselCard {
  src: string;
  title: string;
  category: string;
  content: React.ReactNode;
}

export interface CarouselProps {
  /** Cards já renderizados (use `<Card card={...} index={i} />`). */
  items: React.ReactNode[];
  /** Scroll horizontal inicial em px. @default 0 */
  initialScroll?: number;
}

export interface CardProps {
  card: AppleCarouselCard;
  index: number;
  /** Habilita transição de layout compartilhada card ↔ modal. @default false */
  layout?: boolean;
}

export interface BlurImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt?: string;
}
