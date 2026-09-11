"use client";
/**
 * SimpleModernSlider — `<input type="range">` nativo com trilho/thumb
 * restilizados via pseudo-elementos (`::-webkit-slider-*`/`::-moz-range-*`)
 * e um rótulo de valor flutuante que acompanha o thumb. Adaptado de
 * cuicui.day (application-ui/sliders/simple-modern-slider), MIT — funde as
 * duas variantes da origem (`simple-modern-slider` e
 * `simple-modern-slider-with-max`) num único componente com `min`/`max`.
 *
 * Adaptações:
 * - `bg-neutral-200 dark:bg-neutral-800` (trilho) -> `bg-graphite-2`.
 * - `active:bg-neutral-300 dark:active:bg-neutral-700` (trilho ativo) ->
 *   `active:bg-graphite`.
 * - `bg-neutral-600 dark:bg-neutral-200` (thumb) -> `bg-patina`.
 * - `text-neutral-500` (rótulo do valor) -> `text-faint`, `text-xs` ->
 *   `.body-caption` (0.75rem — mesmo tamanho).
 * - `rounded-xl` -> classe direta (o `@theme inline` do projeto já
 *   sobrescreve `rounded-xl` pra 20px — ver CLAUDE.md, seção Radius).
 */
import type React from "react";
import { useId, useState } from "react";

import { cn } from "@/lib/utils";

import type { SimpleModernSliderProps } from "./simple-modern-slider.types";

export function SimpleModernSlider({
  value,
  defaultValue = 0,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label = "Value",
  showValue = true,
  className,
  style,
}: SimpleModernSliderProps) {
  const uid = useId();
  const controlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const current = controlled ? value ?? defaultValue : internal;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const next = Number(e.target.value);
    if (!controlled) setInternal(next);
    onChange?.(next);
  }

  const pct = ((current - min) / (max - min)) * 100;

  return (
    <div style={style} className={cn("px-(--spacing-2xl)", className)}>
      <label className="sr-only" htmlFor={uid}>
        {label}
      </label>
      <input
        id={uid}
        aria-orientation="horizontal"
        className={cn(
          "w-full cursor-col-resize appearance-none bg-transparent outline-hidden transition-all",
          "focus:outline-hidden active:scale-105 disabled:pointer-events-none disabled:opacity-50",
          "[&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-1 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-patina",
          "[&::-moz-range-track]:h-8 [&::-moz-range-track]:w-full [&::-moz-range-track]:rounded-xl [&::-moz-range-track]:border-0 [&::-moz-range-track]:bg-graphite-2 [&::-moz-range-track]:px-(--spacing-sm) [&::-moz-range-track]:transition-all active:[&::-moz-range-track]:bg-graphite",
          "[&::-webkit-slider-runnable-track]:h-8 [&::-webkit-slider-runnable-track]:w-full [&::-webkit-slider-runnable-track]:rounded-xl [&::-webkit-slider-runnable-track]:border-0 [&::-webkit-slider-runnable-track]:bg-graphite-2 [&::-webkit-slider-runnable-track]:px-(--spacing-sm) [&::-webkit-slider-runnable-track]:py-(--spacing-sm) active:[&::-webkit-slider-runnable-track]:bg-graphite",
          "[&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-1 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-(--radius-pill) [&::-webkit-slider-thumb]:border-0 [&::-webkit-slider-thumb]:bg-patina"
        )}
        max={max}
        min={min}
        step={step}
        onChange={handleChange}
        type="range"
        value={current}
      />
      {showValue && (
        <div className="relative">
          <p
            className="absolute top-0 rounded-(--radius-pill) body-caption font-medium text-faint tabular-nums"
            style={{ left: `calc(${pct}% - 0.5rem)` }}
          >
            {current}
          </p>
        </div>
      )}
    </div>
  );
}
