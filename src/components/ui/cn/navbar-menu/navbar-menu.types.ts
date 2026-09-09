import type React from "react";

export interface MenuProps {
  /** Recebe o item ativo (ou null quando o mouse sai da nav). */
  setActive: (item: string | null) => void;
  children: React.ReactNode;
  className?: string;
}

export interface MenuItemProps {
  setActive: (item: string) => void;
  active: string | null;
  /** Rótulo do item (também é a chave). */
  item: string;
  children?: React.ReactNode;
}

export interface ProductItemProps {
  title: string;
  description: string;
  href: string;
  src: string;
}

export interface HoveredLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
}
