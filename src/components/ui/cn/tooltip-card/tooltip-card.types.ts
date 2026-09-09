import type React from "react";

export interface TooltipCardProps {
  /** Conteúdo do tooltip. */
  content: React.ReactNode;
  /** Alvo que dispara o tooltip. */
  children: React.ReactNode;
  containerClassName?: string;
}
