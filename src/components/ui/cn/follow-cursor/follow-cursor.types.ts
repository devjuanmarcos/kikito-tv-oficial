import type { ReactNode } from "react";

export interface FollowCursorProps {
  children?: ReactNode;
  /** Esconde o cursor real do sistema dentro da área (`cursor: none`). @default false */
  hideCursor?: boolean;
  /** Diâmetro do anel (px). @default 24 */
  size?: number;
  className?: string;
}
