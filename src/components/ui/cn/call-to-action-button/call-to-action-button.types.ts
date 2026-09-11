import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface CallToActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Texto do badge pill à esquerda. @default "New version" */
  badgeLabel?: string;
  /** Texto de apoio depois do badge. @default "Check out the new features" */
  children?: ReactNode;
  className?: string;
}
