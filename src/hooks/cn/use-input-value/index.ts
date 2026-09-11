"use client";

/** Adaptado de cuicui.day (`hooks/use-input-value`) — MIT. `{ value, onChange }` prontos pra espalhar num `<input>` controlado. */

import { useState, type ChangeEvent } from "react";

export interface UseInputValueReturn {
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export function useInputValue(initialValue: string): UseInputValueReturn {
  const [value, setValue] = useState(initialValue);

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    setValue(event.currentTarget.value);
  }

  return { value, onChange };
}
