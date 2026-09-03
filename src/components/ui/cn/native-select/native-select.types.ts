import type React from "react";

export type NativeSelectSize = "sm" | "md" | "lg";
export type NativeSelectVariant = "outline" | "filled" | "ghost";
export type NativeSelectState = "default" | "error" | "success" | "warning";

export interface NativeSelectOptionData {
  value: string;
  label: string;
  disabled?: boolean;
}
export interface NativeSelectGroupData {
  label: string;
  options: NativeSelectOptionData[];
}

export interface NativeSelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size" | "onChange" | "children"> {
  /** Lista declarativa (mistura com <NativeSelectOptGroup> se precisar de mais controle). */
  options?: (NativeSelectOptionData | NativeSelectGroupData)[];
  /** Composição crua via <NativeSelectOption>/<NativeSelectOptGroup> — alternativa a `options`. */
  children?: React.ReactNode;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  size?: NativeSelectSize;
  variant?: NativeSelectVariant;
  state?: NativeSelectState;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export interface NativeSelectOptionProps extends React.OptionHTMLAttributes<HTMLOptionElement> {
  value: string;
}

export interface NativeSelectOptGroupProps extends React.OptgroupHTMLAttributes<HTMLOptGroupElement> {
  label: string;
}
