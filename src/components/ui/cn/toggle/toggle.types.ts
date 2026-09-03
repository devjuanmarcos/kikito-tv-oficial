import type React from "react";

export type ToggleVariant = "outline" | "solid" | "ghost";
export type ToggleSize = "sm" | "md" | "lg";
export type ToggleIntent = "primary" | "secondary" | "success" | "warning" | "danger" | "info" | "neutral";

export interface ToggleProps {
  /** Controlled pressed state. Omitir pra uncontrolled (usa defaultPressed). */
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  variant?: ToggleVariant;
  size?: ToggleSize;
  /** Cor quando pressionado. Só se aplica ao variant "solid" (outline/ghost usam bg-graphite neutro). */
  intent?: ToggleIntent;
  disabled?: boolean;
  /** Obrigatório quando o toggle só tem ícone (sem texto visível) — a11y. */
  "aria-label"?: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
