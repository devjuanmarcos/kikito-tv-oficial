import type React from "react";

export interface FloatingNavItem {
  name: string;
  link: string;
  icon?: React.ReactNode;
}

export interface FloatingNavProps {
  navItems: FloatingNavItem[];
  /** Rótulo do botão CTA à direita. @default "Entrar" */
  ctaLabel?: string;
  /** Callback do CTA. */
  onCtaClick?: () => void;
  className?: string;
}
