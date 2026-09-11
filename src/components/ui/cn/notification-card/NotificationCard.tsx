/**
 * NotificationCard — card persistente estilo notificação (ícone + título +
 * timestamp + mensagem), pensado pra um feed/lista de notificações
 * renderizado inline no layout. Distinto do `Toast` (efêmero, empilhado no
 * canto da tela e auto-dispensado) e do `NotificationBell` (badge de
 * contagem sobre um ícone de sino) — este é um item de conteúdo, não um
 * mecanismo de exibição temporária. Componente novo (grupo `display`).
 * Adaptado de cuicui.day (common-ui/cards/notification-card), MIT.
 *
 * Adaptações:
 * - `bg-neutral-100 dark:bg-neutral-800` → `bg-raised`; `border-transparent
 *   hover:border-neutral-500/20` → `border-rule hover:border-patina`.
 * - `rounded-2xl` → `rounded-(--radius-lg)`; ícone `rounded-[10px]` →
 *   `rounded-(--radius-md)` (10px, match exato).
 * - Ícone: `bg-linear-to-br from-neutral-500/20 to-neutral-500/10` (gradiente
 *   cinza fixo) → slot com intent configurável (`bg-patina-soft
 *   text-patina-soft-fg` etc.), reaproveitando a família soft já usada em
 *   `Badge`/`UserCard`.
 * - `text-neutral-700 dark:text-neutral-300` → `text-foreground`;
 *   `text-neutral-400 dark:text-neutral-500` → `text-faint`.
 * - Título `text-[16px]` → `.body-paragraph` (1rem, mais próximo de 16px na
 *   escala); mensagem `text-xs` → `.body-caption`. Timestamp `text-[10px]`
 *   mantido abaixo da escala — micro-label de suporte, nunca conteúdo
 *   primário (exceção documentada no ponto de uso).
 */
import { cn } from "@/lib/utils";

import type { NotificationCardIntent, NotificationCardProps } from "./notification-card.types";

const INTENT_ICON_CLS: Record<NotificationCardIntent, string> = {
  primary: "bg-patina-soft text-patina-soft-fg",
  secondary: "bg-kinpaku-soft text-kinpaku-soft-fg",
  success: "bg-success-soft text-success-soft-fg",
  warning: "bg-warning-soft text-warning-soft-fg",
  danger: "bg-danger-soft text-danger-soft-fg",
  neutral: "bg-graphite text-faint",
};

function formatTime(date: Date) {
  return date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

export function NotificationCard({
  date = new Date(),
  title,
  icon,
  intent = "primary",
  unread = false,
  onClick,
  className,
  children,
}: NotificationCardProps) {
  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (!onClick) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick(e as unknown as React.MouseEvent<HTMLDivElement>);
    }
  }

  return (
    <div
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={cn(
        "relative flex h-20 w-full max-w-72 items-center gap-(--spacing-md) rounded-(--radius-lg) border border-rule bg-raised px-(--spacing-md) transition-[transform,border-color] duration-150 ease-in-out",
        onClick && "cursor-pointer hover:scale-[1.02] hover:border-patina",
        className
      )}
    >
      {unread && <span aria-hidden="true" className="absolute right-3 top-3 h-2 w-2 rounded-full bg-patina" />}
      <div
        className={cn(
          "grid h-[50px] w-[50px] shrink-0 place-items-center rounded-(--radius-md)",
          INTENT_ICON_CLS[intent]
        )}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1 text-foreground">
        <div className="flex items-center justify-between gap-(--spacing-sm)">
          <p className="truncate text-body-paragraph font-bold">{title}</p>
          {/* below scale minimum: micro-label de suporte (timestamp), nunca conteúdo primário */}
          <span className="shrink-0 text-[0.625rem] text-faint">{formatTime(date)}</span>
        </div>
        <p className="line-clamp-2 text-body-caption font-light text-muted">{children}</p>
      </div>
    </div>
  );
}
