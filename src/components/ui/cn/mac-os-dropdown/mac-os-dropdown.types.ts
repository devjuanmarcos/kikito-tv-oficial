import type React from "react";

export interface MacOsDropdownItem {
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  disabled?: boolean;
  danger?: boolean;
  onClick?: () => void;
}

export interface MacOsDropdownGroup {
  label?: string;
  items: MacOsDropdownItem[];
}

export interface MacOsDropdownProps {
  groups: MacOsDropdownGroup[];
  /** Elemento que dispara o menu ao clicar. */
  children: React.ReactElement;
  align?: "start" | "center" | "end";
  side?: "top" | "bottom" | "left" | "right";
  className?: string;
  style?: React.CSSProperties;
}
