import type React from "react";

export interface StickyBannerProps {
  children: React.ReactNode;
  /** Esconde ao rolar a página além de 40px. @default false */
  hideOnScroll?: boolean;
  className?: string;
}
