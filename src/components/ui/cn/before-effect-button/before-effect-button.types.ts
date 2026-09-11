import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface BeforeEffectButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
  /** Pseudo-elemento ::before só aparece no hover (true) ou fica sempre visível (false). @default true */
  hoverOnly?: boolean;
}
