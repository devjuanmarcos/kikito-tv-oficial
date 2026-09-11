import type { CSSProperties, MouseEventHandler } from "react";

export type DualActionButtonSaveState = "idle" | "saving" | "saved";

export interface DualActionButtonProps {
  /** Texto do botão de ação primária em estado idle. @default "Save" */
  saveLabel?: string;
  /** Texto exibido enquanto `onSave` está pendente. @default "Saving" */
  savingLabel?: string;
  /** Texto exibido após `onSave` resolver. @default "Saved" */
  savedLabel?: string;
  /** Ação assíncrona da primeira parte do par; resolve → estado "saved" (clicar de novo volta pra idle). */
  onSave?: () => Promise<void> | void;
  /** Texto da ação secundária (link real, sempre visível). @default "Explore site" */
  secondaryLabel?: string;
  /** Destino da ação secundária. @default "#" */
  secondaryHref?: string;
  /** Handler extra ao clicar na ação secundária (além da navegação). */
  onSecondaryClick?: MouseEventHandler<HTMLAnchorElement>;
  /** Nome acessível do par (role=group implícito no wrapper). */
  "aria-label"?: string;
  className?: string;
  style?: CSSProperties;
}
