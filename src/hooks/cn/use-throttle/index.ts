"use client";

/** Adaptado de cuicui.day (`hooks/use-throttle`) — MIT. Devolve `value` throttled — atualiza no máximo 1x a cada `limit` ms. */

import { useEffect, useRef, useState } from "react";

export function useThrottle<T>(value: T, limit: number): T {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastRan = useRef<number>(Date.now());

  useEffect(() => {
    const handler = setTimeout(
      () => {
        const now = Date.now();
        if (now - lastRan.current >= limit) {
          setThrottledValue(value);
          lastRan.current = now;
        }
      },
      limit - (Date.now() - lastRan.current)
    );

    return () => {
      clearTimeout(handler);
    };
  }, [value, limit]);

  return throttledValue;
}
