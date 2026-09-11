import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface ModernAnimatedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Texto principal do botão. @default "Advanced button" */
  children?: ReactNode;
  /** Texto secundário depois do divisor — omitido/undefined esconde o divisor. @default "Hover me" */
  hint?: ReactNode;
  className?: string;
}
