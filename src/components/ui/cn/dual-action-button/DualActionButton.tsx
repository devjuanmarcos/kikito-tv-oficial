"use client";
/**
 * DualActionButton — par de ações unidas num pill: ação primária com
 * estado assíncrono (idle → saving → saved) e ação secundária sempre
 * visível (link real, não dropdown) — por isso absorvido por
 * `button-group` (par de ações lado a lado, "attached"), não por
 * `split-button` (ação principal + menu dropdown de opções). Adaptado de
 * cuicui.day (common-ui/buttons/dual-action-button), MIT.
 *
 * Adaptações:
 * - `bg-neutral-100 dark:bg-neutral-900` / `border-neutral-400/40` /
 *   `text-neutral-600 dark:text-neutral-400` → `bg-raised`, `border-rule`,
 *   `text-muted`/`text-foreground` (tokens de superfície/texto).
 * - `setTimeout(2000)` simulado do exemplo original → `onSave` assíncrono
 *   real, controlado pelo consumidor (resolve → "saved"; clicar de novo
 *   quando "saved" volta pra "idle", igual ao comportamento original).
 * - Larguras fixas em `w-20`/`w-12`/`w-24` (three breakpoints hardcoded) →
 *   sem largura fixa; o layout flex com ícone+texto já estabiliza o
 *   tamanho sem números mágicos de px.
 * - `text-sm` cru + `size-4` nos ícones → `.body-callout` + `w-4 h-4`
 *   (mesma escala usada por `Button`/`Badge`).
 * - `rounded-full` / divisor `border-r/border-l` → pill único com
 *   `border-rule` + divisor central `bg-rule` (mesma técnica de
 *   `SplitButton.tsx`).
 */
import { useState } from "react";

import { cn } from "@/lib/utils";

import type { DualActionButtonProps, DualActionButtonSaveState } from "./dual-action-button.types";

const BookmarkIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="w-4 h-4 shrink-0"
  >
    <path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
  </svg>
);

const CheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="w-4 h-4 shrink-0"
  >
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

const SpinnerIcon = () => (
  <span
    aria-hidden="true"
    className="w-4 h-4 shrink-0 rounded-full border-(length:--border-width-thin) border-current border-t-transparent animate-spin motion-reduce:animate-none"
  />
);

const ExternalLinkIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="w-4 h-4 shrink-0"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <path d="M15 3h6v6" />
    <path d="M10 14L21 3" />
  </svg>
);

export function DualActionButton({
  saveLabel = "Save",
  savingLabel = "Saving",
  savedLabel = "Saved",
  onSave,
  secondaryLabel = "Explore site",
  secondaryHref = "#",
  onSecondaryClick,
  "aria-label": ariaLabel = "Save and explore",
  className,
  style,
}: DualActionButtonProps) {
  const [state, setState] = useState<DualActionButtonSaveState>("idle");

  const handleSave = async () => {
    if (state === "saving") return;
    if (state === "saved") {
      setState("idle");
      return;
    }
    setState("saving");
    try {
      await onSave?.();
    } finally {
      setState("saved");
    }
  };

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      style={style}
      className={cn(
        "inline-flex items-stretch rounded-full border-(length:--border-width-hairline) border-rule bg-raised text-muted",
        className
      )}
    >
      <button
        type="button"
        onClick={handleSave}
        disabled={state === "saving"}
        className="inline-flex items-center justify-center gap-1.5 rounded-l-full px-(--spacing-lg) py-(--spacing-xs) body-callout transition-colors hover:bg-graphite hover:text-foreground disabled:pointer-events-none"
      >
        {state === "idle" && (
          <>
            <BookmarkIcon />
            {saveLabel}
          </>
        )}
        {state === "saving" && (
          <>
            <SpinnerIcon />
            {savingLabel}
          </>
        )}
        {state === "saved" && (
          <>
            <CheckIcon />
            {savedLabel}
          </>
        )}
      </button>

      <span aria-hidden="true" className="w-(--border-width-hairline) bg-rule" />

      <a
        href={secondaryHref}
        onClick={onSecondaryClick}
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-1.5 rounded-r-full px-(--spacing-lg) py-(--spacing-xs) body-callout transition-colors hover:bg-graphite hover:text-foreground"
      >
        {secondaryLabel}
        <ExternalLinkIcon />
      </a>
    </div>
  );
}
