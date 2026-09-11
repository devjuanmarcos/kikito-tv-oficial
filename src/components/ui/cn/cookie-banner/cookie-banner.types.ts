import type { ReactNode } from "react";

export interface CookieBannerProps {
  /** Nome do cookie usado para persistir o consentimento. */
  cookieName?: string;
  /** Texto/descrição do banner. Mensagem padrão em pt-BR se omitido. */
  children?: ReactNode;
  /** Chamado ao aceitar; `marketingAccepted` indica se cookies de marketing foram incluídos. */
  onAccept?: (marketingAccepted: boolean) => void;
  /** Chamado ao recusar (mantém apenas cookies essenciais). */
  onDecline?: () => void;
  className?: string;
}
