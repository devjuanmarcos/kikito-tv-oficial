"use client";
/**
 * SideMenuSmoothHover — lista de navegação lateral com hover assimétrico: a
 * borda e o fundo aplicam instantaneamente ao entrar o mouse, mas saem com um
 * delay perceptível ao sair — sensação "elástica" que o `vertical-nav` padrão
 * (transições simétricas de 80ms) não tem. Adaptado de cuicui.day
 * (`common-ui/navigation/side-menu-smooth-hover`) — MIT.
 *
 * Absorvido por `vertical-nav` (grupo layout): `VerticalNav.tsx` cobre
 * navegação hierárquica com estado ativo/expandido/badge; este componente
 * cobre o caso mais simples de lista plana com esse feedback de hover
 * deliberadamente assimétrico.
 *
 * Adaptações:
 * - `border-neutral-400/30` / `border-neutral-400/0` -> `border-rule` /
 *   `border-transparent`.
 * - `bg-neutral-400/20` -> `bg-graphite`.
 * - `text-sm font-medium` -> `.body-callout font-medium`.
 * - `rounded-lg` -> `rounded-(--radius-md)`.
 * - `transitionDuration` inline calculada a partir de uma prop numérica em ms
 *   já era assim na origem — é CSS `transition-duration` inline dependente de
 *   uma prop do consumidor (`transitionDelayMs`), não um preset fixo do
 *   pacote `motion`; mantido como estava.
 */
import { useState } from "react";

import { cn } from "@/lib/utils";

import type { SideMenuSmoothHoverItem, SideMenuSmoothHoverProps } from "./side-menu-smooth-hover.types";

const DEFAULT_TRANSITION_DELAY_MS = 300;

function SmoothHoverItem({ item, transitionDelayMs }: { item: SideMenuSmoothHoverItem; transitionDelayMs: number }) {
  const [isHovered, setIsHovered] = useState(false);

  const containerClassName = cn(
    "block w-full cursor-pointer overflow-hidden rounded-(--radius-md) border text-left",
    isHovered ? "scale-[1.02] border-rule" : "scale-100 border-transparent"
  );
  const containerStyle = {
    transitionProperty: "border-color, transform",
    transitionDuration: isHovered ? "0ms" : `${transitionDelayMs + 300}ms`,
  };
  const labelClassName = cn("block px-(--spacing-md) py-(--spacing-xs)", isHovered && "bg-graphite");
  const labelStyle = {
    transitionProperty: "background-color",
    transitionDuration: isHovered ? "0ms" : `${transitionDelayMs + 300}ms`,
  };

  const inner = (
    <span className={labelClassName} style={labelStyle}>
      <span className="text-body-callout font-medium text-foreground">{item.label}</span>
    </span>
  );

  const handlers = {
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
    onClick: item.onSelect,
  };

  if (item.href) {
    return (
      <a href={item.href} className={containerClassName} style={containerStyle} {...handlers}>
        {inner}
      </a>
    );
  }

  return (
    <button type="button" className={containerClassName} style={containerStyle} {...handlers}>
      {inner}
    </button>
  );
}

export function SideMenuSmoothHover({
  items,
  transitionDelayMs = DEFAULT_TRANSITION_DELAY_MS,
  className,
  style,
}: SideMenuSmoothHoverProps) {
  return (
    <nav
      aria-label="Sidebar navigation"
      style={style}
      className={cn("flex w-64 flex-col gap-(--spacing-3xs) text-foreground", className)}
    >
      {items.map((item) => (
        <SmoothHoverItem key={item.id} item={item} transitionDelayMs={transitionDelayMs} />
      ))}
    </nav>
  );
}
