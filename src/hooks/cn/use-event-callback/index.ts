"use client";

import { useCallback, useRef } from "react";

import { useIsomorphicLayoutEffect } from "@/hooks/cn/use-isomorphic-layout-effect";

/**
 * Adaptado de cuicui.day (`hooks/use-event-callback`) — MIT.
 * Referência estável pra um callback que sempre chama a versão mais recente —
 * sem re-criar a função a cada render.
 */
export function useEventCallback<Args extends unknown[], R>(fn: (...args: Args) => R): (...args: Args) => R;
export function useEventCallback<Args extends unknown[], R>(
  fn: ((...args: Args) => R) | undefined
): ((...args: Args) => R) | undefined;
export function useEventCallback<Args extends unknown[], R>(
  fn: ((...args: Args) => R) | undefined
): ((...args: Args) => R) | undefined {
  const ref = useRef<typeof fn>(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });

  useIsomorphicLayoutEffect(() => {
    ref.current = fn;
  }, [fn]);

  return useCallback((...args: Args) => ref.current?.(...args), []) as (...args: Args) => R;
}
