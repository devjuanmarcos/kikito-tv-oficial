import type React from "react";

export interface RecursiveTreeProps {
  /** Conteúdo do rótulo da linha (texto, ícone, badge — composição livre). */
  contentTree: React.ReactNode;
  /** Nós filhos — outros `<RecursiveTree>` aninhados. */
  children?: React.ReactNode;
  defaultCollapsed?: boolean;
  /** Uso interno: profundidade recalculada automaticamente ao clonar os filhos. */
  depth?: number;
  className?: string;
  style?: React.CSSProperties;
}
