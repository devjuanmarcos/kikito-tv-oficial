import type { LucideIcon } from "lucide-react";

export interface ActionMenuItem {
  /** Rótulo exibido no item. */
  label: string;
  /** Ícone opcional (lucide-react). */
  icon?: LucideIcon;
  /** Chamado ao selecionar o item. */
  onSelect?: () => void;
}

export interface ActionMenuGroup {
  /** Título do grupo, exibido acima dos itens. */
  label: string;
  items: ActionMenuItem[];
}

export interface ActionMenuProps {
  /** Grupos de ações exibidos no painel expandido. */
  groups: ActionMenuGroup[];
  /** Texto exibido na pílula fechada. */
  triggerLabel?: string;
  /** Estado aberto/fechado controlado. Omitir para uso não-controlado. */
  open?: boolean;
  /** Estado inicial (não-controlado). */
  defaultOpen?: boolean;
  /** Chamado sempre que o estado aberto/fechado muda. */
  onOpenChange?: (open: boolean) => void;
  /** Fecha o menu automaticamente ao selecionar um item. */
  closeOnSelect?: boolean;
  className?: string;
}
