import type React from "react";

export interface Modern3dKbdProps {
  /** Símbolo grande exibido no topo (ex.: "⌘"). */
  symbol?: string;
  /** Rótulo abaixo do símbolo (ex.: "command"). */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
