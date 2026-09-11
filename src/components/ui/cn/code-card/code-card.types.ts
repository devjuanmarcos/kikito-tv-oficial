import type React from "react";

export interface CodeCardProps {
  code: string;
  language: string;
  className?: string;
  style?: React.CSSProperties;
}
