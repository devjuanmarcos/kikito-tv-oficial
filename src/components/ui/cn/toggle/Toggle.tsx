"use client";
/**
 * Toggle — botão isolado de pressed/unpressed (aria-pressed), equivalente ao
 * `Toggle` do shadcn/ui (gap real achado na varredura de 2026-09-03: tínhamos
 * `ToggleGroup` para *grupos* de opções, mas nenhum primitivo pra 1 botão
 * sozinho — ex.: favoritar, bold/italic isolado numa toolbar, mute de áudio).
 *
 * Decisão novo-vs-variant: `ToggleGroup` exige `items[]`/`role="group"` — API
 * de coleção, não serve pra 1 botão solto sem vizinhos. Reaproveita o MESMO
 * vocabulário visual (outline/solid/ghost, mesmos tokens) pra ficar
 * consistente com o grupo, mas é componente novo porque a ergonomia de uso
 * (1 elemento, sem coleção) é genuinamente diferente.
 *
 * Sem `motion`: mudança de pressed é instantânea, cobrida por
 * `transition-[background,color]` CSS puro — mesmo padrão do ToggleGroup
 * (nenhum toggle da família usa `motion/react`, é feedback de clique, não
 * entrada/saída de conteúdo).
 */
import { useState } from "react";

import { cn } from "@/lib/utils";

import type { ToggleIntent, ToggleProps, ToggleSize, ToggleVariant } from "./toggle.types";

const SIZE_CLS: Record<ToggleSize, string> = {
  sm: "h-7 px-2 text-body-caption gap-(--spacing-2xs)",
  md: "h-8 px-(--spacing-sm) text-body-callout gap-(--spacing-xs)",
  lg: "h-9 px-(--spacing-md) text-body-paragraph gap-(--spacing-xs)",
};

const VARIANT_BASE: Record<ToggleVariant, string> = {
  outline: "rounded-(--radius-sm) border-(length:--border-width-hairline) border-rule",
  solid: "rounded-(--radius-sm)",
  ghost: "rounded-(--radius-sm)",
};

const INTENT_SOLID_ON: Record<ToggleIntent, string> = {
  primary: "bg-patina text-patina-fg border-patina",
  secondary: "bg-kinpaku text-kinpaku-fg border-kinpaku",
  success: "bg-success text-success-fg border-success",
  warning: "bg-warning text-warning-fg border-warning",
  danger: "bg-danger text-danger-fg border-danger",
  info: "bg-info text-info-fg border-info",
  neutral: "bg-neutral text-neutral-fg border-neutral",
};

const VARIANT_OFF: Record<ToggleVariant, string> = {
  outline: "bg-transparent text-faint hover:text-foreground hover:bg-graphite-2",
  solid: "bg-raised text-faint hover:text-foreground hover:bg-graphite",
  ghost: "bg-transparent text-faint hover:text-foreground hover:bg-graphite-2",
};

const VARIANT_ON_NEUTRAL: Record<ToggleVariant, string> = {
  // outline/ghost pressionado sem intent forte (uso mais comum: toolbar bold/italic) —
  // fundo neutro, só marca "ligado" via contraste, não via cor de intent
  outline: "bg-raised text-foreground shadow-[0_1px_3px_-1px_oklch(0%_0_0/0.25),0_0_0_1px_var(--ks-rule)]",
  solid: "bg-graphite text-foreground",
  ghost: "bg-graphite text-foreground",
};

export function Toggle({
  pressed,
  defaultPressed = false,
  onPressedChange,
  variant = "outline",
  size = "md",
  intent,
  disabled = false,
  children,
  className,
  style,
  ...rest
}: ToggleProps) {
  const isControlled = pressed !== undefined;
  const [internal, setInternal] = useState(defaultPressed);
  const isOn = isControlled ? pressed : internal;

  function toggle() {
    if (disabled) return;
    const next = !isOn;
    if (!isControlled) setInternal(next);
    onPressedChange?.(next);
  }

  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={isOn}
      onClick={toggle}
      style={style}
      className={cn(
        "inline-flex items-center justify-center font-medium select-none",
        "transition-[background,color,box-shadow,border-color] duration-[120ms]",
        SIZE_CLS[size],
        VARIANT_BASE[variant],
        isOn ? (intent ? INTENT_SOLID_ON[intent] : VARIANT_ON_NEUTRAL[variant]) : VARIANT_OFF[variant],
        disabled && "opacity-40 cursor-not-allowed pointer-events-none",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
