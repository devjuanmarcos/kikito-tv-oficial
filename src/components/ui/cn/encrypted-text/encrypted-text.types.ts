import type React from "react";

export interface EncryptedTextProps {
  /** Texto final revelado. */
  text: string;
  className?: string;
  style?: React.CSSProperties;
  /** ms entre revelar cada caractere real. Menor = mais rápido. @default 50 */
  revealDelayMs?: number;
  /** Conjunto de caracteres usado no embaralhamento. */
  charset?: string;
  /** ms entre trocas de caractere aleatório nos não-revelados. @default 50 */
  flipDelayMs?: number;
  /** Classe nos caracteres ainda embaralhados. */
  encryptedClassName?: string;
  /** Classe nos caracteres já revelados. */
  revealedClassName?: string;
}
