"use client";
/**
 * MacOsDropdown — menu suspenso (clique) com o mesmo skin translúcido estilo
 * macOS do `MacOsContextMenu`. Adaptado de cuicui.day
 * (application-ui/dropdown-menu/mac-os-dropdown), MIT. Construído sobre
 * `@radix-ui/react-dropdown-menu` (já é peer dep do projeto — usado pela
 * origem também).
 *
 * Adaptações: mesmas do `MacOsContextMenu` — vibrancy hardcoded -> `bg-raised/90`
 * + `backdrop-blur-xl`; `hover:bg-blue-600` -> `data-highlighted:bg-patina`;
 * API compound-component -> `groups`/`children` prop-driven.
 */
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";

import { cn } from "@/lib/utils";

import type { MacOsDropdownProps } from "./mac-os-dropdown.types";

export function MacOsDropdown({
  groups,
  children,
  align = "start",
  side = "bottom",
  className,
  style,
}: MacOsDropdownProps) {
  return (
    <DropdownMenuPrimitive.Root>
      <DropdownMenuPrimitive.Trigger asChild className={className} style={style}>
        {children}
      </DropdownMenuPrimitive.Trigger>
      <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content
          align={align}
          side={side}
          sideOffset={6}
          className={cn(
            "z-50 min-w-40 w-fit rounded-(--radius-sm) border-(length:--border-width-hairline) border-rule bg-raised/90 p-(--spacing-3xs) text-body-callout text-foreground shadow-[0px_20px_30px_0px_rgba(0,0,0,0.25),0px_0px_15px_0px_rgba(0,0,0,0.1)] backdrop-blur-xl"
          )}
        >
          {groups.map((group, gi) => (
            <DropdownMenuPrimitive.Group key={group.label ?? gi}>
              {gi > 0 && <DropdownMenuPrimitive.Separator className="my-(--spacing-3xs) h-px bg-rule/60" />}
              {group.label && (
                <DropdownMenuPrimitive.Label className="px-(--spacing-xs) py-(--spacing-3xs) text-body-caption font-semibold text-muted">
                  {group.label}
                </DropdownMenuPrimitive.Label>
              )}
              {group.items.map((item, ii) => (
                <DropdownMenuPrimitive.Item
                  key={`${gi}-${ii}`}
                  disabled={item.disabled}
                  onSelect={item.onClick}
                  className={cn(
                    "flex cursor-pointer select-none items-center gap-(--spacing-sm) truncate whitespace-nowrap rounded-(--radius-xs) px-(--spacing-xs) py-(--spacing-2xs) outline-none",
                    "data-[highlighted]:bg-patina data-[highlighted]:text-patina-fg",
                    item.danger && "text-danger data-[highlighted]:bg-danger data-[highlighted]:text-danger-fg",
                    item.disabled && "opacity-40 cursor-not-allowed"
                  )}
                >
                  {item.icon && (
                    <span aria-hidden="true" className="shrink-0 [&>svg]:size-4">
                      {item.icon}
                    </span>
                  )}
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.shortcut && (
                    <span className="ml-auto text-body-caption tracking-widest text-muted">{item.shortcut}</span>
                  )}
                </DropdownMenuPrimitive.Item>
              ))}
            </DropdownMenuPrimitive.Group>
          ))}
        </DropdownMenuPrimitive.Content>
      </DropdownMenuPrimitive.Portal>
    </DropdownMenuPrimitive.Root>
  );
}
