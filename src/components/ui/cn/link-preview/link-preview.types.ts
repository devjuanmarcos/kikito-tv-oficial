import type React from "react";

export interface LinkPreviewProps {
  /** Texto/elemento do link (o que fica sublinhado no fluxo de texto). */
  children: React.ReactNode;
  /** URL de destino do link e (quando não-estático) alvo do screenshot. */
  url: string;
  /** className aplicado no `<a>` (trigger). */
  className?: string;
  /** Largura do preview em px. @default 200 */
  width?: number;
  /** Altura do preview em px. @default 125 */
  height?: number;
  /**
   * Pula a chamada à API de screenshot (microlink.io) e usa `imageSrc` como
   * preview fixo. Recomendado sempre que a imagem já é conhecida — evita
   * depender de um serviço de terceiros em runtime.
   */
  isStatic?: boolean;
  /** Obrigatório quando `isStatic`; ignorado caso contrário. */
  imageSrc?: string;
}
