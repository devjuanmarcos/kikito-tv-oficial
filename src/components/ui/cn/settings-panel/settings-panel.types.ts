import type { ReactNode } from "react";

export interface SettingsCategory {
  /** Identificador único da categoria (usado como valor da aba). */
  id: string;
  /** Rótulo exibido na navegação por abas. */
  label: string;
  /** Conteúdo exibido quando a categoria está selecionada. */
  content: ReactNode;
}

export interface SettingsPanelProps {
  /** Categorias exibidas como abas dentro do painel expandido. */
  categories: SettingsCategory[];
  /** Texto exibido na pílula fechada. */
  triggerLabel?: string;
  /** Estado inicial (aberto/fechado). */
  defaultOpen?: boolean;
  /** Texto do botão de aplicar mudanças. */
  applyLabel?: string;
  /** Chamado ao clicar em "Aplicar mudanças", com o id da categoria ativa. */
  onApply?: (categoryId: string) => void;
  className?: string;
}
