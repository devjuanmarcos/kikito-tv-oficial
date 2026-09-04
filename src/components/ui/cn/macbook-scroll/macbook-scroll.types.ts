import type React from "react";

export interface MacbookScrollProps {
  /** Imagem/screenshot exibida na "tela" do notebook (abre conforme o scroll avança). */
  src: string;
  /** Faz o rodapé da tela desaparecer suavemente sobre o fundo da página (usa `bg-canvas`). */
  showGradient?: boolean;
  title?: string | React.ReactNode;
  /** Selo mostrado no canto da base (ex.: nome do produto). */
  badge?: React.ReactNode;
  /** Conteúdo mostrado na tela fechada, antes do scroll começar (default: um ponto neutro). */
  closedLidBadge?: React.ReactNode;
  className?: string;
}
