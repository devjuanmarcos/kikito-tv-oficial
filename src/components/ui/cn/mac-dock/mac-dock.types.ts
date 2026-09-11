import type React from "react";

export interface MacDockApp {
  id: string;
  label: string;
  /** Conteúdo do ícone — qualquer ReactNode (svg, emoji, texto). */
  icon: React.ReactNode;
  href?: string;
}

export interface MacDockProps {
  apps: MacDockApp[];
  className?: string;
  style?: React.CSSProperties;
}
