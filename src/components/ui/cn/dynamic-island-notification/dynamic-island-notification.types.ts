export interface DynamicIslandNotificationProps {
  /** Controla se a ilha está visível. */
  open: boolean;
  /** Chamado quando o usuário fecha a notificação (botão "Fechar"). */
  onClose: () => void;
  title: string;
  message: string;
  className?: string;
}
