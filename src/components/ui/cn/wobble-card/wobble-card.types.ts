import type React from "react";

export interface WobbleCardProps {
  children: React.ReactNode;
  /** Classe na `<section>` externa (fundo, raio, tamanho). */
  containerClassName?: string;
  /** Classe no conteúdo interno (padding). */
  className?: string;
}
