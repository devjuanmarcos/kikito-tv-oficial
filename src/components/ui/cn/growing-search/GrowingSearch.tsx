"use client";
/**
 * GrowingSearch — campo de busca compacto (ícone-only) que se expande ao
 * focar e pulsa um glow ao confirmar com Enter. Adaptado de cuicui.day
 * (application-ui/search-bars/growing-search), MIT.
 *
 * Adaptações:
 * - `bg-white/70 dark:bg-neutral-800/70` -> `bg-raised/70` (superfície
 *   semântica única, já correta nos dois temas).
 * - `outline-neutral-200/0 hover:outline-neutral-200/100 dark:outline-neutral-800/*`
 *   -> `outline-rule/0 hover:outline-rule` (borda semântica).
 * - `outline-blue-500` (feedback de submit) -> `outline-patina`; glow
 *   `shadow-[...5px_blue]` -> `shadow-[0_0_0_5px_var(--ks-patina)]`.
 * - `text-neutral-300 dark:text-neutral-700` (ícone) -> `text-faint`.
 * - `toast(...)` da origem já usa `sonner`, dependência existente no projeto
 *   (montada em `src/app/[locale]/layout.tsx`) — mantido, atrás de `showToast`.
 * - `rounded-full` mantido puro — é a forma pill, não um raio numérico da
 *   escala (equivalente a `--radius-pill`).
 */
import { useEffect, useId, useState } from "react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";

import type { GrowingSearchProps } from "./growing-search.types";

const SearchIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
    className="pointer-events-none absolute top-1/2 left-(--spacing-md) size-5 -translate-y-1/2 text-faint transition-colors peer-focus:text-foreground"
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

export function GrowingSearch({
  value,
  defaultValue = "",
  onChange,
  onSearch,
  placeholder = "Search",
  showToast = true,
  className,
  style,
}: GrowingSearchProps) {
  const controlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const query = controlled ? value ?? "" : internal;
  const [submittedOutline, setSubmittedOutline] = useState(false);
  const [submittedGlow, setSubmittedGlow] = useState(false);
  const inputId = useId();

  function handleSearch() {
    setSubmittedOutline(true);
    setSubmittedGlow(true);
    onSearch?.(query);
    if (showToast) toast(`Searching for ${query}`);
  }

  useEffect(() => {
    if (!submittedOutline) return;
    const t = setTimeout(() => setSubmittedOutline(false), 150);
    return () => clearTimeout(t);
  }, [submittedOutline]);

  useEffect(() => {
    if (!submittedGlow) return;
    const t = setTimeout(() => setSubmittedGlow(false), 1000);
    return () => clearTimeout(t);
  }, [submittedGlow]);

  return (
    <label
      htmlFor={inputId}
      style={style}
      className={cn(
        "group relative inline-flex origin-center transform-gpu rounded-(--radius-pill) text-muted transition-all duration-300 ease-in-out",
        "before:absolute before:inset-0 before:rounded-(--radius-pill) before:transition-all before:duration-700 before:ease-in-out before:content-['']",
        submittedGlow
          ? "before:blur-2xl before:shadow-[0_0_0_5px_var(--ks-patina)]"
          : "before:blur-0 before:shadow-[0px_0px_1px_0px_transparent]",
        submittedOutline ? "scale-90 duration-75" : "duration-300 hover:scale-105",
        className
      )}
    >
      <input
        id={inputId}
        type="search"
        className={cn(
          "peer max-w-10 transform-gpu rounded-(--radius-pill) bg-raised/70 p-(--spacing-sm) pl-(--spacing-2xl) outline outline-(length:--border-width-hairline) -outline-offset-1 transition-all ease-in-out",
          "hover:bg-raised/80 focus:max-w-40",
          "placeholder:text-faint/0 focus:placeholder:text-faint",
          submittedOutline ? "outline-patina duration-150" : "outline-rule/0 duration-300 hover:outline-rule"
        )}
        value={query}
        onChange={(e) => {
          if (!controlled) setInternal(e.target.value);
          onChange?.(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSearch();
        }}
        onBlur={() => {
          setSubmittedOutline(false);
          setSubmittedGlow(false);
        }}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      <SearchIcon />
    </label>
  );
}
