import type React from "react";

export type MarkerVariant = "default" | "border" | "separator";

export interface MarkerProps {
  variant?: MarkerVariant;
  /** Renderiza como o elemento filho (via Slot) em vez de <div> — ex.: um <a> clicável. */
  asChild?: boolean;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export interface MarkerIconProps {
  children: React.ReactNode;
  className?: string;
}

export interface MarkerContentProps {
  children: React.ReactNode;
  className?: string;
}
