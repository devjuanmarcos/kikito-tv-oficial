import type React from "react";

export interface SideMenuSmoothHoverItem {
  id: string;
  label: string;
  href?: string;
  onSelect?: () => void;
}

export interface SideMenuSmoothHoverProps {
  items: SideMenuSmoothHoverItem[];
  /** Delay (ms) somado à saída do hover — a entrada é sempre instantânea */
  transitionDelayMs?: number;
  className?: string;
  style?: React.CSSProperties;
}
