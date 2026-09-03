"use client";
/**
 * NativeSelect — wrapper estilizado do <select> nativo do browser, equivalente
 * ao `NativeSelect` do shadcn/ui (gap real achado na varredura de 2026-09-03).
 *
 * Decisão novo-vs-variant: `Select` (CN) já existe e cobre o caso "dropdown
 * customizado" (listbox próprio, motion, busca, multi-select) — mas ISSO É
 * outro elemento DOM. NativeSelect renderiza um `<select>` de verdade: menos
 * JS, funciona sem hidratação, teclado/acessibilidade 100% do browser, e no
 * mobile abre o picker nativo do SO (melhor que qualquer listbox customizado
 * em touch). Casos de uso diferentes (performance/mobile vs. controle visual
 * total do menu aberto) — mesmo raciocínio de não forçar Select a cobrir os
 * dois, documentado na skill de importação.
 *
 * Reaproveita o MESMO vocabulário visual de tamanho/variant do `Select`
 * (SIZE_H/SIZE_PX/VARIANT_CLS idênticos) pra não ter 2 "estilos de trigger"
 * diferentes convivendo na lib — só o miolo (select nativo + appearance-none
 * + chevron sobreposto) muda.
 *
 * Sem `motion`: não há menu que abre/fecha sob nosso controle (é o SO que
 * desenha o dropdown), não há nada pra animar.
 */
import type React from "react";
import { useId } from "react";

import { cn } from "@/lib/utils";

import type {
  NativeSelectGroupData,
  NativeSelectOptGroupProps,
  NativeSelectOptionData,
  NativeSelectOptionProps,
  NativeSelectProps,
  NativeSelectSize,
  NativeSelectState,
  NativeSelectVariant,
} from "./native-select.types";

const SIZE_H: Record<NativeSelectSize, string> = {
  sm: "h-8 text-body-caption",
  md: "h-9 text-body-callout",
  lg: "h-11 text-body-paragraph",
};
const SIZE_PX: Record<NativeSelectSize, string> = {
  sm: "pl-2.5 pr-7",
  md: "pl-3 pr-8",
  lg: "pl-4 pr-9",
};
const VARIANT_CLS: Record<NativeSelectVariant, string> = {
  outline: "bg-raised border border-rule hover:border-foreground/40",
  filled: "bg-graphite border border-transparent hover:bg-graphite-2",
  ghost: "bg-transparent border-b border-rule rounded-none hover:border-foreground/40",
};
const STATE_BORDER: Record<NativeSelectState, string> = {
  default: "",
  error: "border-danger focus:border-danger",
  success: "border-success focus:border-success",
  warning: "border-warning focus:border-warning",
};

function isGroup(item: NativeSelectOptionData | NativeSelectGroupData): item is NativeSelectGroupData {
  return "options" in item;
}

const ChevronDown = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3.5 h-3.5"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export function NativeSelect({
  options,
  children,
  value,
  defaultValue,
  onChange,
  placeholder,
  size = "md",
  variant = "outline",
  state = "default",
  disabled = false,
  className,
  style,
  id: idProp,
  ...rest
}: NativeSelectProps) {
  const uid = useId();
  const id = idProp ?? uid;

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    onChange?.(e.target.value);
  }

  return (
    <div
      className={cn("relative inline-block", variant !== "ghost" && "rounded-(--radius-sm)", className)}
      style={style}
    >
      <select
        id={id}
        disabled={disabled}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        aria-invalid={state === "error" || undefined}
        className={cn(
          "w-full appearance-none cursor-pointer text-foreground outline-none transition-colors duration-150",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-patina",
          variant !== "ghost" && "rounded-(--radius-sm)",
          SIZE_H[size],
          SIZE_PX[size],
          VARIANT_CLS[variant],
          STATE_BORDER[state],
          disabled && "opacity-50 cursor-not-allowed"
        )}
        {...rest}
      >
        {placeholder && (
          <option value="" disabled hidden>
            {placeholder}
          </option>
        )}
        {options
          ? options.map((item) =>
              isGroup(item) ? (
                <optgroup key={item.label} label={item.label}>
                  {item.options.map((opt) => (
                    <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                      {opt.label}
                    </option>
                  ))}
                </optgroup>
              ) : (
                <option key={item.value} value={item.value} disabled={item.disabled}>
                  {item.label}
                </option>
              )
            )
          : children}
      </select>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1/2 -translate-y-1/2 text-faint",
          size === "sm" ? "right-2.5" : size === "lg" ? "right-4" : "right-3"
        )}
      >
        <ChevronDown />
      </span>
    </div>
  );
}

/** Wrapper fino de `<option>` — existe pra composição declarativa (`children`), API paritária com o `NativeSelectOption` de origem. */
export function NativeSelectOption({ value, children, ...rest }: NativeSelectOptionProps) {
  return (
    <option value={value} {...rest}>
      {children}
    </option>
  );
}

/** Wrapper fino de `<optgroup>` — mesma razão do `NativeSelectOption`. */
export function NativeSelectOptGroup({ label, children, ...rest }: NativeSelectOptGroupProps) {
  return (
    <optgroup label={label} {...rest}>
      {children}
    </optgroup>
  );
}
