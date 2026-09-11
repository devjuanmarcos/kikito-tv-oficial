"use client";
/**
 * ModernGlassyAlert — barra de alerta com efeito de vidro (glassmorphism),
 * pílula de destaque opcional e botão de fechar. Adaptado de cuicui.day
 * (application-ui/alert/modern-glassy-alert), MIT.
 *
 * Adaptações:
 * - Posicionamento `fixed inset-x-0 bottom-0` da origem removido — vira um
 *   bloco inline autocontido; quem quiser fixar no viewport (toast-like)
 *   controla isso via `className` do consumidor, mesmo padrão já usado no
 *   `StickyBanner` (fundo/posição não são forçados pelo componente).
 * - `bg-black/25` + `backdrop-blur-md` (hardcoded) -> `bg-raised/85` +
 *   `backdrop-blur-md` (superfície semântica com opacidade, mesmo efeito
 *   visual em qualquer tema, sem cor fixa).
 * - `XIcon` (lucide-react) -> SVG inline `currentColor`, sem nova dependência.
 */
import { useState } from "react";

import { cn } from "@/lib/utils";

import type { ModernGlassyAlertProps } from "./modern-glassy-alert.types";

const XIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export function ModernGlassyAlert({
  badge,
  children,
  href,
  dismissible = true,
  onDismiss,
  className,
  style,
}: ModernGlassyAlertProps) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  const message = (
    <span className="text-body-callout text-foreground">
      {children}
      {badge && (
        <span className="ml-(--spacing-xs) rounded-(--radius-pill) bg-kinpaku px-(--spacing-sm) py-(--spacing-3xs) text-body-caption font-medium text-kinpaku-fg">
          {badge}
        </span>
      )}
    </span>
  );

  return (
    <div
      role="alert"
      style={style}
      className={cn(
        "flex items-center justify-between gap-(--spacing-xl) rounded-(--radius-xl) border border-rule/60 bg-raised/85 px-(--spacing-xl) py-(--spacing-md) backdrop-blur-md",
        className
      )}
    >
      {href ? (
        <a href={href} className="min-w-0 transition-opacity hover:opacity-80">
          {message}
        </a>
      ) : (
        <div className="min-w-0">{message}</div>
      )}
      {dismissible && (
        <button
          type="button"
          onClick={() => {
            setVisible(false);
            onDismiss?.();
          }}
          aria-label="Dismiss"
          className="shrink-0 cursor-pointer rounded-(--radius-xs) border-none bg-transparent p-(--spacing-3xs) text-faint opacity-70 transition-opacity hover:text-foreground hover:opacity-100 [&>svg]:h-4 [&>svg]:w-4"
        >
          <XIcon />
        </button>
      )}
    </div>
  );
}
