import type React from "react";
import type { BundledLanguage, BundledTheme } from "shiki";

export interface AdvancedCodeBlockProps {
  code: string;
  filename?: string;
  language?: BundledLanguage;
  /** Tema do Shiki. @default "github-dark" */
  theme?: BundledTheme;
  className?: string;
  style?: React.CSSProperties;
}
