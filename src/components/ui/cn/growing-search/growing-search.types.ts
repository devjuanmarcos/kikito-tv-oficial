import type React from "react";

export interface GrowingSearchProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Chamado ao pressionar Enter (dispara também o feedback visual de "buscado"). */
  onSearch?: (value: string) => void;
  placeholder?: string;
  /** Exibe um toast (via `sonner`) ao buscar. @default true */
  showToast?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
