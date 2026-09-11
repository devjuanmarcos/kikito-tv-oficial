"use client";

import { useRef, useState, type RefObject } from "react";

import { useIsomorphicLayoutEffect } from "@/hooks/cn/use-isomorphic-layout-effect";

/**
 * Adaptado de cuicui.day (`hooks/use-mouse`) — MIT.
 * Posição do mouse na página e relativa a um container (o próprio ref devolvido,
 * ou um `containerRef` opcional). `useLayoutEffect` → `useIsomorphicLayoutEffect`
 * pra não avisar no SSR.
 */

export interface MouseState {
  x: number | null;
  y: number | null;
  elementX: number | null;
  elementY: number | null;
  elementPositionX: number | null;
  elementPositionY: number | null;
}

export function useMouse(
  containerRef?: RefObject<HTMLElement | SVGElement | null>
): [MouseState, RefObject<HTMLDivElement | null>] {
  const [state, setState] = useState<MouseState>({
    x: null,
    y: null,
    elementX: null,
    elementY: null,
    elementPositionX: null,
    elementPositionY: null,
  });

  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const next: Partial<MouseState> = { x: event.pageX, y: event.pageY };
      const el = containerRef?.current ?? ref.current;

      if (el instanceof Element) {
        const { left, top } = el.getBoundingClientRect();
        const positionX = left + window.scrollX;
        const positionY = top + window.scrollY;
        next.elementX = event.pageX - positionX;
        next.elementY = event.pageY - positionY;
        next.elementPositionX = positionX;
        next.elementPositionY = positionY;
      }

      setState((s) => ({ ...s, ...next }));
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, [containerRef]);

  return [state, ref];
}
