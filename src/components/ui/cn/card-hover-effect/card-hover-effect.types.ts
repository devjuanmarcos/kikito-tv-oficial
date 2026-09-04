export interface CardHoverEffectItem {
  title: string;
  description: string;
  link: string;
}

export interface CardHoverEffectProps {
  items: CardHoverEffectItem[];
  className?: string;
}
