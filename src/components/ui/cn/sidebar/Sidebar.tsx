"use client";
/**
 * Sidebar — app-shell composable: `SidebarProvider` (contexto + cookie +
 * atalho de teclado + breakpoint mobile) + `Sidebar` (colapsa pra ícone ou
 * off-canvas, variants sidebar/floating/inset) + `SidebarInset` (área de
 * conteúdo principal) + família `SidebarHeader/Content/Group/Menu/...`.
 * Equivalente ao `Sidebar` do shadcn/ui (gap real achado na varredura de
 * 2026-09-03).
 *
 * Decisão novo-vs-variant vs. `cn/vertical-nav` (já existente): VerticalNav
 * é um componente monolítico orientado a dado (`items: NavItem[]`, estado de
 * expand/collapse interno, badges) — resolve "me dá um array, renderiza a
 * nav". Sidebar é uma primitiva de composição pra SHELL DE APP inteiro:
 * contexto compartilhado entre trigger/rail/menu, colapsar pra rail de
 * ícones com tooltip, layout floating/inset, sheet mobile off-canvas,
 * cookie de persistência, atalho ⌘/Ctrl+B — resolve "me dá o esqueleto
 * inteiro (sidebar + área principal) e eu componho o que quiser dentro".
 * Ferramentas diferentes pro mesmo espaço visual, não dá pra virar variant.
 *
 * Adaptado de `src/components/ui/sidebar.tsx` (dashboard, mesmo componente
 * que o shadcn distribui). Adaptações:
 *
 * - `bg-sidebar`/`text-sidebar-foreground`/`bg-sidebar-accent`/
 *   `text-sidebar-accent-foreground`/`border-sidebar-border`/
 *   `ring-sidebar-ring` (variáveis do dashboard, não existem em `cn/`) ->
 *   `bg-base`/`text-foreground`/`bg-graphite` (hover) ou `bg-patina-soft
 *   text-patina-soft-fg` (ativo, mesmo par usado pelo `VerticalNav`)/
 *   `border-rule`/`focus-visible:outline-2 focus-visible:outline-patina`
 *   (convenção de foco já usada em Select/NativeSelect).
 * - `text-sidebar-foreground/70` (label de grupo) -> `text-faint`.
 * - `bg-background` (inset/input) -> `bg-canvas`. `bg-card` (gap div) ->
 *   `bg-base`.
 * - `text-xs`/`text-sm` -> `text-body-caption`/`text-body-callout`.
 * - `rounded-md`/`rounded-lg`/`rounded-xl`: SEM MUDANÇA — o `@theme inline`
 *   deste projeto já sobrescreve esses nomes pros tokens de radius
 *   corretos (confirmado no CLAUDE.md), mesma classe já é o token certo.
 * - `border`/`border-r`/`border-l` soltos (sem número): largura default do
 *   Tailwind (1px) == nosso `--border-width-hairline`, mantido como está —
 *   só a COR virou `border-rule`.
 * - `class-variance-authority` (variants do `SidebarMenuButton`) removido —
 *   nenhum componente de `cn/` usa `cva`, todos usam `Record<Variant,
 *   string>` + `cn()` (Button, Select, ToggleGroup...). 1 dependência a
 *   menos, mesmo resultado.
 * - `lucide-react` (ícone `PanelLeft`) -> SVG inline (`PanelLeftIcon` local)
 *   — nenhum componente de `cn/` depende de lucide-react, todo ícone é
 *   inline (auditoria 2026-08-26).
 * - Sheet mobile: NÃO reaproveita `cn/drawer` (que é `Modal` variant=drawer)
 *   de propósito — Drawer sempre embrulha o conteúdo em `p-(--spacing-xl)`
 *   e larguras de preset (sm/md/lg/xl), enquanto o Sidebar mobile precisa
 *   de painel 100% edge-to-edge (o próprio Header/Content/Footer controlam
 *   o padding interno) numa largura própria (`--sidebar-width-mobile`).
 *   Implementa um sheet mínimo local reaproveitando a MESMA transição do
 *   Modal/Drawer (`duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]`,
 *   overlay `bg-black/55` literal) pra ficar consistente, mas sem o
 *   focus-trap completo do Modal (simplificação documentada: fecha em
 *   Escape/clique no overlay, foca o painel ao abrir).
 * - `useIsMobile` do dashboard (`@/hooks/use-mobile`) NÃO é importado —
 *   `cn/` precisa ser autocontido pro `npx kikitocn add`, então o hook de
 *   media query vira uma função privada local (`useIsMobileBreakpoint`).
 * - Capacidade nova (não existe na origem): `h-svh`/`min-h-svh` (fixos,
 *   sempre viewport inteira) viraram uma CSS var `--sidebar-height`
 *   (default `100svh`, mesmo padrão de `--sidebar-width`), configurável via
 *   prop `height` do `SidebarProvider`. Sem isso não dava pra mostrar o
 *   componente dentro de um card do showcase (ficaria preso à altura real
 *   da viewport do browser, não do container da demo).
 */
import { Slot } from "@radix-ui/react-slot";
import * as React from "react";

import { Button } from "@/components/ui/cn/button";
import { Input, type InputDefaultProps } from "@/components/ui/cn/input";
import { Skeleton } from "@/components/ui/cn/skeleton";
import { Tooltip } from "@/components/ui/cn/tooltip";
import { cn } from "@/lib/utils";

import type {
  SidebarContextValue,
  SidebarGroupActionProps,
  SidebarGroupLabelProps,
  SidebarMenuActionProps,
  SidebarMenuButtonProps,
  SidebarMenuSkeletonProps,
  SidebarMenuSubButtonProps,
  SidebarProps,
  SidebarProviderProps,
} from "./sidebar.types";

const SIDEBAR_COOKIE_NAME = "sidebar:state";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_MOBILE = "18rem";
const SIDEBAR_WIDTH_ICON = "3rem";
// 100svh por padrão (shell de app real, ocupa a viewport inteira) -- exposto como CSS var
// (igual --sidebar-width) pra poder ser sobrescrito quando o Sidebar é embutido num container
// com altura própria (ex.: demo do showcase) em vez de forçar sempre a viewport inteira.
const SIDEBAR_HEIGHT = "100svh";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";
const SIDEBAR_MOBILE_BREAKPOINT = 1240;

/** Media query privada — cn/ não depende do hook `useIsMobile` do dashboard. */
function useIsMobileBreakpoint(breakpoint: number) {
  const [isMobile, setIsMobile] = React.useState(false);
  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const onChange = () => setIsMobile(window.innerWidth < breakpoint);
    mql.addEventListener("change", onChange);
    onChange();
    return () => mql.removeEventListener("change", onChange);
  }, [breakpoint]);
  return isMobile;
}

const PanelLeftIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-4"
  >
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M9 3v18" />
  </svg>
);

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

export function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) throw new Error("useSidebar deve ser usado dentro de <SidebarProvider>");
  return context;
}

export const SidebarProvider = React.forwardRef<HTMLDivElement, SidebarProviderProps>(function SidebarProvider(
  {
    defaultOpen = true,
    open: openProp,
    onOpenChange: setOpenProp,
    height = SIDEBAR_HEIGHT,
    className,
    style,
    children,
    ...props
  },
  ref
) {
  const isMobile = useIsMobileBreakpoint(SIDEBAR_MOBILE_BREAKPOINT);
  const [openMobile, setOpenMobile] = React.useState(false);

  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp ?? _open;
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value;
      if (setOpenProp) setOpenProp(openState);
      else _setOpen(openState);
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
    },
    [setOpenProp, open]
  );

  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((v) => !v) : setOpen((v) => !v);
  }, [isMobile, setOpen]);

  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggleSidebar();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar]);

  const state = open ? "expanded" : "collapsed";

  const contextValue = React.useMemo<SidebarContextValue>(
    () => ({ state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar }),
    [state, open, setOpen, isMobile, openMobile, toggleSidebar]
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        ref={ref}
        style={
          {
            "--sidebar-width": SIDEBAR_WIDTH,
            "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
            "--sidebar-height": height,
            ...style,
          } as React.CSSProperties
        }
        className={cn(
          "group/sidebar-wrapper flex min-h-[var(--sidebar-height)] w-full overflow-x-hidden text-foreground",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  );
});

/** Sheet mobile mínimo — ver decisão no topo do arquivo (não reaproveita cn/drawer). */
function MobileSidebarSheet({ side, children }: { side: "left" | "right"; children: React.ReactNode }) {
  const { openMobile, setOpenMobile } = useSidebar();
  const panelRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!openMobile) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMobile(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [openMobile, setOpenMobile]);

  if (typeof document === "undefined") return null;

  return (
    <>
      {/* bg-black literal: scrim de overlay, deliberadamente independente de tema — mesmo padrão do Modal/Drawer */}
      <div
        className={cn(
          "fixed inset-0 bg-black/55 z-[1100] transition-opacity duration-[180ms]",
          openMobile ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setOpenMobile(false)}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        data-sidebar="sidebar"
        data-mobile="true"
        style={{ width: SIDEBAR_WIDTH_MOBILE } as React.CSSProperties}
        className={cn(
          "fixed inset-y-0 z-[1101] flex flex-col bg-base outline-none",
          "transition-transform duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]",
          side === "left" ? "left-0" : "right-0",
          openMobile ? "translate-x-0" : side === "left" ? "-translate-x-full" : "translate-x-full"
        )}
      >
        {children}
      </div>
    </>
  );
}

export const Sidebar = React.forwardRef<HTMLDivElement, SidebarProps>(function Sidebar(
  { side = "left", variant = "sidebar", collapsible = "offcanvas", className, children, ...props },
  ref
) {
  const { isMobile, state } = useSidebar();

  if (collapsible === "none") {
    return (
      <div
        ref={ref}
        className={cn("flex h-full w-[var(--sidebar-width)] shrink-0 flex-col bg-base text-foreground", className)}
        {...props}
      >
        {children}
      </div>
    );
  }

  if (isMobile) {
    return (
      <MobileSidebarSheet side={side}>
        <div className="flex h-full w-full flex-col bg-base">{children}</div>
      </MobileSidebarSheet>
    );
  }

  return (
    <div
      ref={ref}
      className="group peer hidden shrink-0 min-[1240px]:block print:hidden"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
    >
      {/* espaçador que abre o vão no layout desktop */}
      <div
        className={cn(
          "relative h-[var(--sidebar-height)] w-[var(--sidebar-width)] shrink-0 bg-base transition-[width] duration-200 ease-linear",
          "group-data-[collapsible=offcanvas]:w-0",
          "group-data-[side=right]:rotate-180",
          variant === "floating" || variant === "inset"
            ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4))]"
            : "group-data-[collapsible=icon]:w-[var(--sidebar-width-icon)]"
        )}
      />
      <div
        className={cn(
          "fixed inset-y-0 z-10 hidden h-[var(--sidebar-height)] w-[var(--sidebar-width)] transition-[left,right,width] duration-200 ease-linear min-[1240px]:flex",
          side === "left"
            ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]"
            : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
          variant === "floating" || variant === "inset"
            ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4)_+2px)]"
            : "group-data-[collapsible=icon]:w-[var(--sidebar-width-icon)] group-data-[side=left]:border-r group-data-[side=right]:border-l border-rule",
          className
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          className="flex h-full w-full flex-col bg-base group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-rule group-data-[variant=floating]:shadow-[0_8px_32px_-8px_oklch(0%_0_0/0.4),0_0_0_1px_var(--ks-rule)]"
        >
          {children}
        </div>
      </div>
    </div>
  );
});

export function SidebarTrigger({ className, onClick, ...props }: React.ComponentProps<typeof Button>) {
  const { toggleSidebar } = useSidebar();
  return (
    <Button
      data-sidebar="trigger"
      variant="ghost"
      intent="neutral"
      size="sm"
      iconOnly
      iconLeft={<PanelLeftIcon />}
      className={cn("h-7 w-7", className)}
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      aria-label="Alternar sidebar"
      {...props}
    />
  );
}

export const SidebarRail = React.forwardRef<HTMLButtonElement, React.ComponentProps<"button">>(function SidebarRail(
  { className, ...props },
  ref
) {
  const { toggleSidebar } = useSidebar();
  return (
    <button
      ref={ref}
      data-sidebar="rail"
      aria-label="Alternar sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Alternar sidebar"
      className={cn(
        "absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-rule group-data-[side=left]:-right-4 group-data-[side=right]:left-0 sm:flex",
        "[[data-side=left]_&]:cursor-w-resize [[data-side=right]_&]:cursor-e-resize",
        "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full group-data-[collapsible=offcanvas]:hover:bg-base",
        "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
        "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
        className
      )}
      {...props}
    />
  );
});

export const SidebarInset = React.forwardRef<HTMLDivElement, React.ComponentProps<"main">>(function SidebarInset(
  { className, ...props },
  ref
) {
  return (
    <main
      ref={ref}
      className={cn(
        "relative flex min-h-[var(--sidebar-height)] min-w-0 flex-1 flex-col bg-canvas",
        "peer-data-[variant=inset]:min-h-[calc(var(--sidebar-height)-theme(spacing.4))] min-[1240px]:peer-data-[variant=inset]:m-2 min-[1240px]:peer-data-[state=collapsed]:peer-data-[variant=inset]:ml-2 min-[1240px]:peer-data-[variant=inset]:ml-0 min-[1240px]:peer-data-[variant=inset]:rounded-xl min-[1240px]:peer-data-[variant=inset]:shadow-[0_8px_32px_-8px_oklch(0%_0_0/0.4)]",
        className
      )}
      {...props}
    />
  );
});

export function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-sidebar="header"
      className={cn("flex flex-col gap-(--spacing-sm) p-(--spacing-sm)", className)}
      {...props}
    />
  );
}

export function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-sidebar="footer"
      className={cn("flex flex-col gap-(--spacing-sm) p-(--spacing-sm)", className)}
      {...props}
    />
  );
}

export function SidebarSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="separator"
      data-sidebar="separator"
      className={cn("mx-(--spacing-sm) h-px bg-rule", className)}
      {...props}
    />
  );
}

export function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-sidebar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-(--spacing-sm) overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        className
      )}
      {...props}
    />
  );
}

export function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-(--spacing-sm)", className)}
      {...props}
    />
  );
}

export const SidebarGroupLabel = React.forwardRef<HTMLDivElement, SidebarGroupLabelProps>(function SidebarGroupLabel(
  { className, asChild = false, ...props },
  ref
) {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      ref={ref}
      data-sidebar="group-label"
      className={cn(
        "flex h-8 shrink-0 items-center rounded-md px-(--spacing-sm) text-body-caption font-medium text-faint outline-none transition-[margin,opacity] duration-200 ease-linear",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-patina",
        "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
        "[&>svg]:size-4 [&>svg]:shrink-0",
        className
      )}
      {...props}
    />
  );
});

export const SidebarGroupAction = React.forwardRef<HTMLButtonElement, SidebarGroupActionProps>(
  function SidebarGroupAction({ className, asChild = false, ...props }, ref) {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        data-sidebar="group-action"
        className={cn(
          "absolute right-3 top-3.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-foreground outline-none transition-transform hover:bg-graphite",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-patina",
          "after:absolute after:-inset-2 after:min-[1240px]:hidden",
          "group-data-[collapsible=icon]:hidden",
          "[&>svg]:size-4 [&>svg]:shrink-0",
          className
        )}
        {...props}
      />
    );
  }
);

export function SidebarGroupContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-sidebar="group-content" className={cn("w-full text-body-callout", className)} {...props} />;
}

export function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul data-sidebar="menu" className={cn("flex w-full min-w-0 flex-col gap-(--spacing-3xs)", className)} {...props} />
  );
}

export function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-sidebar="menu-item" className={cn("group/menu-item relative", className)} {...props} />;
}

const MENU_BUTTON_SIZE: Record<"sm" | "default" | "lg", string> = {
  sm: "h-7 text-body-caption",
  default: "h-8 text-body-callout",
  lg: "h-12 text-body-callout group-data-[collapsible=icon]:!p-0",
};
const MENU_BUTTON_VARIANT: Record<"default" | "outline", string> = {
  default: "hover:bg-graphite",
  outline:
    "bg-base border border-rule shadow-[0_0_0_1px_var(--ks-rule)] hover:bg-graphite hover:shadow-[0_0_0_1px_var(--ks-rule)]",
};

export const SidebarMenuButton = React.forwardRef<HTMLButtonElement, SidebarMenuButtonProps>(function SidebarMenuButton(
  { asChild = false, isActive = false, variant = "default", size = "default", tooltip, className, children, ...props },
  ref
) {
  const { isMobile, state } = useSidebar();
  const Comp = asChild ? Slot : "button";

  const button = (
    <Comp
      ref={ref}
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      className={cn(
        "peer/menu-button flex w-full items-center gap-(--spacing-sm) overflow-hidden rounded-md p-(--spacing-sm) text-left outline-none transition-[width,height,padding]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-patina",
        "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
        "group-has-[[data-sidebar=menu-action]]/menu-item:pr-8",
        "group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-2",
        "[&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
        MENU_BUTTON_SIZE[size],
        MENU_BUTTON_VARIANT[variant],
        isActive ? "bg-patina-soft text-patina-soft-fg font-medium hover:bg-patina-soft" : "text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  );

  if (!tooltip) return button;

  return (
    <Tooltip content={tooltip} placement="right" disabled={state !== "collapsed" || isMobile}>
      {button}
    </Tooltip>
  );
});

export const SidebarMenuAction = React.forwardRef<HTMLButtonElement, SidebarMenuActionProps>(function SidebarMenuAction(
  { className, asChild = false, showOnHover = false, ...props },
  ref
) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      ref={ref}
      data-sidebar="menu-action"
      className={cn(
        "absolute right-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-foreground outline-none transition-transform hover:bg-graphite",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-patina",
        "after:absolute after:-inset-2 after:min-[1240px]:hidden",
        "peer-data-[size=sm]/menu-button:top-1 peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        "[&>svg]:size-4 [&>svg]:shrink-0",
        showOnHover &&
          "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 min-[1240px]:opacity-0",
        className
      )}
      {...props}
    />
  );
});

export function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-sidebar="menu-badge"
      className={cn(
        "pointer-events-none absolute right-1 flex h-5 min-w-5 select-none items-center justify-center rounded-md px-1 text-body-caption font-medium tabular-nums text-faint",
        "peer-data-[size=sm]/menu-button:top-1 peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  );
}

export function SidebarMenuSkeleton({ className, showIcon = false, ...props }: SidebarMenuSkeletonProps) {
  // largura aleatória fixa por instância (nao remonta) — puramente decorativo, sem risco de
  // mismatch de hidratação porque o skeleton nunca é renderizado com valor real no SSR-first-paint
  // sensível (é um placeholder de loading, o valor exato da largura não importa pra correção).
  const width = React.useMemo(() => `${Math.floor(Math.random() * 40) + 50}%`, []);
  return (
    <div
      data-sidebar="menu-skeleton"
      className={cn("flex h-8 items-center gap-(--spacing-sm) rounded-md px-(--spacing-sm)", className)}
      {...props}
    >
      {showIcon && <Skeleton className="size-4 rounded-md" />}
      <Skeleton className="h-4 flex-1" style={{ maxWidth: width }} />
    </div>
  );
}

export function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-sidebar="menu-sub"
      className={cn(
        "mx-3.5 flex min-w-0 translate-x-px flex-col gap-(--spacing-3xs) border-l border-rule px-(--spacing-md) py-(--spacing-3xs)",
        "group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  );
}

export function SidebarMenuSubItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li className={className} {...props} />;
}

export const SidebarMenuSubButton = React.forwardRef<HTMLAnchorElement, SidebarMenuSubButtonProps>(
  function SidebarMenuSubButton({ asChild = false, size = "md", isActive, className, ...props }, ref) {
    const Comp = asChild ? Slot : "a";
    return (
      <Comp
        ref={ref}
        data-sidebar="menu-sub-button"
        data-size={size}
        data-active={isActive}
        className={cn(
          "flex h-7 min-w-0 -translate-x-px items-center gap-(--spacing-sm) overflow-hidden rounded-md px-(--spacing-sm) text-faint outline-none hover:bg-graphite hover:text-foreground",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-patina",
          "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
          "[&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
          "data-[active=true]:bg-patina-soft data-[active=true]:text-patina-soft-fg data-[active=true]:font-medium",
          size === "sm" ? "text-body-caption" : "text-body-callout",
          "group-data-[collapsible=icon]:hidden",
          className
        )}
        {...props}
      />
    );
  }
);

export function SidebarInput({ className, ...props }: InputDefaultProps) {
  return <Input size="sm" variant="outline" className={cn("w-full", className)} {...props} />;
}
