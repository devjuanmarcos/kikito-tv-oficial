import type React from "react";

export interface ModulInspiredTocProps {
  /** `id` do container cujos headings (h1-h6) serão escaneados via DOM. */
  idOfParentContainer: string;
  /** Profundidade máxima de heading considerada. @default 3 */
  maxDepth?: number;
  className?: string;
  style?: React.CSSProperties;
}
