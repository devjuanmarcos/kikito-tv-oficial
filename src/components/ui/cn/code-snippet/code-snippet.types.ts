import type React from "react";

export interface CodeSnippetProps {
  /** Comando/código exibido e copiado ao clicar. */
  children: string;
  onCopy?: (code: string) => void;
  className?: string;
  style?: React.CSSProperties;
}
