import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface GrowingButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Ícone sempre visível, à esquerda. @default <SparklesIcon /> */
  icon?: ReactNode;
  /** Texto revelado no hover (largura do botão cresce pra caber). */
  label: string;
  /** Exibe o chevron à direita. @default true */
  chevron?: boolean;
  className?: string;
}
