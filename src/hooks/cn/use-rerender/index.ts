"use client";

/** Adaptado de cuicui.day (`hooks/use-rerender`) — MIT. Devolve uma função que força o componente a re-renderizar. */

import { useReducer } from "react";

function updateReducer(num: number): number {
  return (num + 1) % 1_000_000;
}

export function useRerender(): () => void {
  const [, update] = useReducer(updateReducer, 0);

  return update;
}
