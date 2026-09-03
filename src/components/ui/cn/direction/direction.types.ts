import type React from "react";

export type Direction = "ltr" | "rtl";

export interface DirectionProviderProps {
  /** "ltr" (padrão) ou "rtl" — aplicado como contexto E como atributo `dir` no wrapper. */
  dir: Direction;
  children: React.ReactNode;
}
