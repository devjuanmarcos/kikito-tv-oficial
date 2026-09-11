import type React from "react";

export interface DroppableFileProps {
  /** Tipos de arquivo aceitos (ex: 'image/*,.pdf') */
  accept?: string;
  /** Permite seleção/drop de múltiplos arquivos */
  multiple?: boolean;
  /** Callback com a lista atual de arquivos (adicionar ou remover) */
  onFilesChange?: (files: File[]) => void;
  className?: string;
  style?: React.CSSProperties;
}
