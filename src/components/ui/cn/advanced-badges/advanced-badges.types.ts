import type { HTMLAttributes, ReactNode } from "react";

export type AdvancedBadgesColor =
  | "primary"
  | "secondary"
  | "violet"
  | "rose"
  | "danger"
  | "success"
  | "warning"
  | "info"
  | "neutral";
export type AdvancedBadgesSize = "sm" | "md" | "lg" | "icon";
export type AdvancedBadgesRounded = "sm" | "md" | "lg" | "full";

export interface AdvancedBadgesProps extends HTMLAttributes<HTMLDivElement> {
  /** Família de cor semântica. @default "neutral" */
  color?: AdvancedBadgesColor;
  /** Tamanho do badge ("icon" = quadrado, pra badge só com ícone). @default "md" */
  size?: AdvancedBadgesSize;
  /** Raio da borda. @default "md" */
  rounded?: AdvancedBadgesRounded;
  /** Exibe contorno colorido. @default false */
  border?: boolean;
  children: ReactNode;
  className?: string;
}
