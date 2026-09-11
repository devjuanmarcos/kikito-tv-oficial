"use client";
/**
 * MacOsContextMenu — menu de clique-direito com skin translúcido estilo
 * macOS (vibrancy blur + destaque azul no hover). Adaptado de cuicui.day
 * (application-ui/context-menu/mac-os-context-menu), MIT. Construído sobre
 * `@radix-ui/react-context-menu` (já é peer dep do projeto — usado pela
 * origem também) para foco/teclado corretos.
 *
 * Adaptações:
 * - `bg-[rgba(30,30,31,0.5)]` (vibrancy hardcoded) -> `bg-raised/90` +
 *   `backdrop-blur-xl` (superfície semântica com o mesmo efeito visual).
 * - `hover:bg-blue-600 text-white/90` -> `data-highlighted:bg-patina
 *   data-highlighted:text-patina-fg` (accent do design system via
 *   data-attribute do próprio Radix, sem JS extra).
 * - API trocada de compound-components para `groups`/`children` prop-driven,
 *   igual ao `ContextMenu`/`DropdownMenu` já existentes no cn/ (consistência
 *   de superfície entre as variantes absorvidas).
 * - `text-sm` cru -> `.body-callout`; `rounded-[6px]` -> `rounded-(--radius-sm)`.
 */
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";

import { cn } from "@/lib/utils";

import type { MacOsContextMenuProps } from "./mac-os-context-menu.types";

export function MacOsContextMenu({ groups, children, className, style }: MacOsContextMenuProps) {
  return (
    <ContextMenuPrimitive.Root>
      <ContextMenuPrimitive.Trigger asChild>
        <div className={cn("contents", className)} style={style}>
          {children}
        </div>
      </ContextMenuPrimitive.Trigger>
      <ContextMenuPrimitive.Portal>
        <ContextMenuPrimitive.Content
          className={cn(
            "z-50 min-w-40 w-fit rounded-(--radius-sm) border-(length:--border-width-hairline) border-rule bg-raised/90 p-(--spacing-3xs) text-body-callout text-foreground shadow-[0px_20px_30px_0px_rgba(0,0,0,0.25),0px_0px_15px_0px_rgba(0,0,0,0.1)] backdrop-blur-xl"
          )}
        >
          {groups.map((group, gi) => (
            <ContextMenuPrimitive.Group key={group.label ?? gi}>
              {gi > 0 && <ContextMenuPrimitive.Separator className="my-(--spacing-3xs) h-px bg-rule/60" />}
              {group.label && (
                <ContextMenuPrimitive.Label className="px-(--spacing-xs) py-(--spacing-3xs) text-body-caption font-semibold text-muted">
                  {group.label}
                </ContextMenuPrimitive.Label>
              )}
              {group.items.map((item, ii) => (
                <ContextMenuPrimitive.Item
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
                </ContextMenuPrimitive.Item>
              ))}
            </ContextMenuPrimitive.Group>
          ))}
        </ContextMenuPrimitive.Content>
      </ContextMenuPrimitive.Portal>
    </ContextMenuPrimitive.Root>
  );
}
