import type React from "react";

export interface FollowingPointerProps {
  children: React.ReactNode;
  className?: string;
  /** Texto/elemento exibido na bolha ao lado do cursor. @default "Kikito" */
  title?: React.ReactNode;
}
