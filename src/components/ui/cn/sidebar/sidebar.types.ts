import type React from "react";

export type SidebarSide = "left" | "right";
export type SidebarVariant = "sidebar" | "floating" | "inset";
export type SidebarCollapsible = "offcanvas" | "icon" | "none";
export type SidebarMenuButtonVariant = "default" | "outline";
export type SidebarMenuButtonSize = "sm" | "default" | "lg";
export type SidebarMenuSubButtonSize = "sm" | "md";

export interface SidebarContextValue {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean | ((open: boolean) => boolean)) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
}

export interface SidebarProviderProps extends React.ComponentProps<"div"> {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** CSS `height` do shell inteiro (var `--sidebar-height`). Default `100svh` — sobrescrever
   *  quando o Sidebar for embutido num container com altura própria (não a página inteira). */
  height?: string;
}

export interface SidebarProps extends React.ComponentProps<"div"> {
  side?: SidebarSide;
  variant?: SidebarVariant;
  collapsible?: SidebarCollapsible;
}

export interface SidebarMenuButtonOwnProps {
  asChild?: boolean;
  isActive?: boolean;
  variant?: SidebarMenuButtonVariant;
  size?: SidebarMenuButtonSize;
  /** Texto (ou props completas do Tooltip) mostrado quando a sidebar está colapsada em ícone. */
  tooltip?: string;
}
export type SidebarMenuButtonProps = React.ComponentPropsWithoutRef<"button"> & SidebarMenuButtonOwnProps;

export interface SidebarMenuActionProps extends React.ComponentPropsWithoutRef<"button"> {
  asChild?: boolean;
  /** Só aparece no hover do item pai (em vez de sempre visível). */
  showOnHover?: boolean;
}

export interface SidebarMenuSubButtonProps extends React.ComponentPropsWithoutRef<"a"> {
  asChild?: boolean;
  size?: SidebarMenuSubButtonSize;
  isActive?: boolean;
}

export interface SidebarGroupLabelProps extends React.ComponentPropsWithoutRef<"div"> {
  asChild?: boolean;
}
export interface SidebarGroupActionProps extends React.ComponentPropsWithoutRef<"button"> {
  asChild?: boolean;
}
export interface SidebarMenuSkeletonProps extends React.ComponentProps<"div"> {
  showIcon?: boolean;
}
