import type { ReactNode } from "react";

export type DynamicCardVariant = "gradient" | "spotlight";

export interface DynamicCardsProps {
  /** "gradient" = mancha de gradiente revelada sob máscara circular; "spotlight" = anel de luz na borda. @default "gradient" */
  variant?: DynamicCardVariant;
  title: string;
  description?: string;
  /** Ícone de seta no canto, aparece no hover (só variante "gradient"). @default false */
  withArrow?: boolean;
  /** Diâmetro (px) da mancha de gradiente (variante "gradient"). @default 400 */
  circleSize?: number;
  /** Diâmetro (px) do spotlight na borda (variante "spotlight"). @default 350 */
  spotlightSize?: number;
  className?: string;
  children?: ReactNode;
}
