import type { MouseEventHandler, ReactNode } from "react";

export type NotificationCardIntent = "primary" | "secondary" | "success" | "warning" | "danger" | "neutral";

export interface NotificationCardProps {
  /** Título da notificação. */
  title: string;
  /** Mensagem/corpo. */
  children: ReactNode;
  /** Data/hora exibida como timestamp. @default new Date() */
  date?: Date;
  /** Ícone exibido no slot à esquerda. */
  icon?: ReactNode;
  /** Cor semântica do slot de ícone. @default "primary" */
  intent?: NotificationCardIntent;
  /** Mostra o indicador de não-lida (dot). @default false */
  unread?: boolean;
  onClick?: MouseEventHandler<HTMLDivElement>;
  className?: string;
}
