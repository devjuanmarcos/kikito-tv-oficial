import type React from "react";

export interface SimpleWithCtaItem {
  label: string;
  href: string;
  /** Destaca o item como ação principal (pílula sólida) */
  cta?: boolean;
}

export interface SimpleWithCtaProps {
  items: SimpleWithCtaItem[];
  className?: string;
  style?: React.CSSProperties;
}
