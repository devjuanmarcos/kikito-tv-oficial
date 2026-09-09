import type React from "react";

export interface LensProps {
  children: React.ReactNode;
  /** Fator de ampliação sob a lupa. @default 1.5 */
  zoomFactor?: number;
  /** Diâmetro (px) da lupa. @default 170 */
  lensSize?: number;
  /** Posição fixa da lupa (só com `isStatic`). @default { x: 200, y: 150 } */
  position?: { x: number; y: number };
  /** Lupa fixa na `position` em vez de seguir o cursor. @default false */
  isStatic?: boolean;
  /** Estado de hover controlado. */
  hovering?: boolean;
  setHovering?: (hovering: boolean) => void;
}
