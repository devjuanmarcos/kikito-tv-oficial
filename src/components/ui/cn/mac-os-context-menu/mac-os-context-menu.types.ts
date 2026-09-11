import type React from "react";

export interface MacOsContextMenuItem {
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  disabled?: boolean;
  danger?: boolean;
  onClick?: () => void;
}

export interface MacOsContextMenuGroup {
  label?: string;
  items: MacOsContextMenuItem[];
}

export interface MacOsContextMenuProps {
  groups: MacOsContextMenuGroup[];
  /** Elemento alvo do clique direito. */
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
