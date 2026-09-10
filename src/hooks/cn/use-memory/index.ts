"use client";

import { useCallback, useEffect, useState } from "react";

/** Adaptado de cuicui.day (`hooks/use-memory`) — MIT. `performance.memory` só existe no Chromium. */

export interface MemoryInfo {
  readonly jsHeapSizeLimit: number;
  readonly totalJSHeapSize: number;
  readonly usedJSHeapSize: number;
}

export interface UseMemoryOptions {
  /** Intervalo de amostragem em ms (default 1000). */
  interval?: number;
  /** Amostra uma vez logo no mount. */
  immediate?: boolean;
}

type PerformanceWithMemory = Performance & { memory: MemoryInfo };

export function useMemory(options: UseMemoryOptions = {}): {
  isSupported: boolean;
  memory: MemoryInfo | undefined;
} {
  const { interval = 1000, immediate = false } = options;
  const [memory, setMemory] = useState<MemoryInfo>();
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    setIsSupported(typeof performance !== "undefined" && "memory" in performance);
  }, []);

  const update = useCallback(() => {
    if (isSupported) setMemory((performance as PerformanceWithMemory).memory);
  }, [isSupported]);

  useEffect(() => {
    if (!isSupported) return;
    if (immediate) update();
    const id = setInterval(update, interval);
    return () => clearInterval(id);
  }, [isSupported, immediate, interval, update]);

  return { isSupported, memory };
}
