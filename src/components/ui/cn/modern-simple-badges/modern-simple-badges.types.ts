import type { HTMLAttributes, ReactNode } from "react";

export type ModernSimpleBadgeColor =
  | "primary"
  | "secondary"
  | "violet"
  | "rose"
  | "danger"
  | "success"
  | "warning"
  | "info"
  | "neutral";

export interface ModernSimpleBadgesProps extends HTMLAttributes<HTMLSpanElement> {
  /** Família de cor semântica. @default "primary" */
  color?: ModernSimpleBadgeColor;
  children: ReactNode;
  className?: string;
}
