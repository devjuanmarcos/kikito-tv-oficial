import type React from "react";

export interface VercelNavigationItem {
  label: string;
  href?: string;
}

export type VercelNavigationTrigger = "hover" | "click";

export interface VercelNavigationProps {
  items: VercelNavigationItem[];
  /** hover = pílula segue o mouse (não persiste); click = pílula fica no item selecionado */
  trigger?: VercelNavigationTrigger;
  /** Índice ativo inicial quando trigger="click" */
  defaultActiveIndex?: number;
  className?: string;
  style?: React.CSSProperties;
}
