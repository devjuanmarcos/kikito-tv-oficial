import type React from "react";

export interface ScrollProgressProps {
  target?: "page" | React.RefObject<HTMLElement | null>;
  height?: number;
  color?: string;
  position?: "top" | "bottom";
  zIndex?: number;
  className?: string;
  style?: React.CSSProperties;
}
