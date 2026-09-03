import type React from "react";

export type BubbleVariant = "default" | "secondary" | "muted" | "tinted" | "outline" | "ghost" | "destructive";
export type BubbleAlign = "start" | "end";
export type BubbleReactionsSide = "top" | "bottom";

export interface BubbleProps {
  variant?: BubbleVariant;
  align?: BubbleAlign;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export interface BubbleContentProps {
  /** Renderiza como o elemento filho (via Slot) — ex.: um <a> quando a bolha inteira é um link. */
  asChild?: boolean;
  children: React.ReactNode;
  className?: string;
}

export interface BubbleReactionsProps {
  side?: BubbleReactionsSide;
  align?: BubbleAlign;
  children: React.ReactNode;
  className?: string;
}

export interface BubbleGroupProps {
  children: React.ReactNode;
  className?: string;
}
