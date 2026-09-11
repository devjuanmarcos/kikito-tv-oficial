"use client";

import { useEffect, useState, type RefObject } from "react";

/** Adaptado de cuicui.day (`hooks/use-in-view`) — MIT. `true` quando o elemento entra no viewport (IntersectionObserver). */

export interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useInView(ref: RefObject<HTMLElement | null>, options: UseInViewOptions = {}): boolean {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {
      threshold: options.threshold ?? 0,
      rootMargin: options.rootMargin ?? "0px",
    });
    observer.observe(node);
    return () => observer.unobserve(node);
  }, [ref, options.threshold, options.rootMargin]);

  return isInView;
}
