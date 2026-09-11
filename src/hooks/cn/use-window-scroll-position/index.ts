"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Adaptado de cuicui.day (`hooks/use-window-scroll-position`) — MIT. `{ x, y }` do scroll da janela, com throttle. */

export interface ScrollPosition {
  x: number;
  y: number;
}

export interface UseWindowScrollPositionOptions {
  throttleMs?: number;
}

function useThrottle(callback: () => void, delay: number) {
  const lastCall = useRef(0);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  return useCallback(() => {
    const now = Date.now();
    const remaining = delay - (now - lastCall.current);

    if (remaining <= 0) {
      if (timeout.current) {
        clearTimeout(timeout.current);
        timeout.current = null;
      }
      lastCall.current = now;
      callback();
    } else if (!timeout.current) {
      timeout.current = setTimeout(() => {
        lastCall.current = Date.now();
        timeout.current = null;
        callback();
      }, remaining);
    }
  }, [callback, delay]);
}

export function useWindowScrollPosition(options: UseWindowScrollPositionOptions = {}): ScrollPosition {
  const { throttleMs = 100 } = options;

  const [scroll, setScroll] = useState<ScrollPosition>({
    x: typeof window !== "undefined" ? window.scrollX : 0,
    y: typeof window !== "undefined" ? window.scrollY : 0,
  });

  const update = useCallback(() => {
    setScroll({ x: window.scrollX, y: window.scrollY });
  }, []);

  const throttledUpdate = useThrottle(update, throttleMs);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.addEventListener("scroll", throttledUpdate);
    throttledUpdate();
    return () => window.removeEventListener("scroll", throttledUpdate);
  }, [throttledUpdate]);

  return scroll;
}
