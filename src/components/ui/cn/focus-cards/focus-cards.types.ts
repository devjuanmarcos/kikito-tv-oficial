export interface FocusCardItem {
  title: string;
  src: string;
}

export interface FocusCardsProps {
  cards: FocusCardItem[];
  className?: string;
}
