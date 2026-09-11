import type { HTMLAttributes, ReactNode } from "react";

export interface ClerkBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Texto do badge. @default "Beta" */
  children?: ReactNode;
  className?: string;
}
