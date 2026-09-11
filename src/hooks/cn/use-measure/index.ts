"use client";

import { useCallback, useRef, useState } from "react";

/**
 * Adaptado de cuicui.day (`hooks/use-measure`) — MIT.
 * Callback-ref + dimensões do border-box, mantidas em dia por um ResizeObserver.
 * Uso: `const [ref, { width, height }] = useMeasure()`.
 */

export interface Dimensions {
  width: number | null;
  height: number | null;
}

export function useMeasure(): [(node: Element | null) => void, Dimensions] {
  const [dimensions, setDimensions] = useState<Dimensions>({ width: null, height: null });
  const observerRef = useRef<ResizeObserver | null>(null);

  const customRef = useCallback((node: Element | null) => {
    observerRef.current?.disconnect();
    observerRef.current = null;

    if (node) {
      const observer = new ResizeObserver(([entry]) => {
        if (entry?.borderBoxSize && entry.borderBoxSize.length > 0) {
          const { inlineSize: width, blockSize: height } = entry.borderBoxSize[0];
          setDimensions({ width, height });
        } else if (entry?.contentRect) {
          setDimensions({ width: entry.contentRect.width, height: entry.contentRect.height });
        }
      });
      observer.observe(node);
      observerRef.current = observer;
    }
  }, []);

  return [customRef, dimensions];
}
