import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface ShinyRotatingBorderButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
}
