"use client";
/**
 * SimpleAlert — cartão de alerta compacto: ícone em caixa + título +
 * descrição + botão de fechar. Adaptado de cuicui.day
 * (application-ui/alert/simple-alert), MIT.
 *
 * Adaptações:
 * - `bg-white dark:bg-neutral-800` -> `bg-raised`; `border-neutral-500/10`
 *   -> `border-rule`; textos `neutral-*` -> `text-foreground`/`text-faint`.
 * - Ícone `text-rose-500` fixo (origem só cobria o caso de erro) -> mapa por
 *   `intent`, mesmas 5 intenções semânticas do `Alert` principal.
 * - `AlertCircleIcon`/`XIcon` (lucide-react) -> SVG inline `currentColor`.
 */
import { useState } from "react";

import { cn } from "@/lib/utils";

import type { SimpleAlertIntent, SimpleAlertProps } from "./simple-alert.types";

const InfoIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);
const SuccessIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);
const WarningIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);
const DangerIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="15" y1="9" x2="9" y2="15" />
    <line x1="9" y1="9" x2="15" y2="15" />
  </svg>
);
const NeutralIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
);
const XIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const DEFAULT_ICON: Record<SimpleAlertIntent, React.ReactNode> = {
  info: <InfoIcon />,
  success: <SuccessIcon />,
  warning: <WarningIcon />,
  danger: <DangerIcon />,
  neutral: <NeutralIcon />,
};

const INTENT_TEXT: Record<SimpleAlertIntent, string> = {
  info: "text-info",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
  neutral: "text-faint",
};

export function SimpleAlert({
  title,
  description,
  intent = "danger",
  icon,
  dismissible = true,
  onDismiss,
  className,
  style,
}: SimpleAlertProps) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  const resolvedIcon = icon ?? DEFAULT_ICON[intent];

  return (
    <div
      role="alert"
      style={style}
      className={cn(
        "flex items-center justify-between gap-(--spacing-sm) rounded-(--radius-md) border border-rule bg-raised px-(--spacing-md) py-(--spacing-xs)",
        className
      )}
    >
      <div className="flex min-w-0 items-center gap-(--spacing-sm)">
        <span
          className={cn(
            "flex h-7 w-7 shrink-0 items-center justify-center rounded-(--radius-sm) border border-rule bg-base [&>svg]:h-[1.125rem] [&>svg]:w-[1.125rem]",
            INTENT_TEXT[intent]
          )}
        >
          {resolvedIcon}
        </span>
        <div className="min-w-0">
          <p className="truncate text-body-callout font-medium text-foreground">{title}</p>
          {description && <p className="truncate text-body-caption text-faint">{description}</p>}
        </div>
      </div>
      {dismissible && (
        <button
          type="button"
          onClick={() => {
            setVisible(false);
            onDismiss?.();
          }}
          aria-label="Dismiss"
          className="shrink-0 cursor-pointer rounded-(--radius-xs) border-none bg-transparent p-(--spacing-3xs) text-faint transition-colors hover:bg-sunken hover:text-foreground [&>svg]:h-4 [&>svg]:w-4"
        >
          <XIcon />
        </button>
      )}
    </div>
  );
}
