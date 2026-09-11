"use client";

import type { RefObject } from "react";

import { useEventListener } from "@/hooks/cn/use-event-listener";

/** Adaptado de cuicui.day (`hooks/use-click-outside`) — MIT. */

type EventType = "mousedown" | "mouseup" | "touchstart" | "touchend" | "focusin" | "focusout";

/**
 * Chama `handler` quando um clique/toque acontece FORA do(s) elemento(s) `ref`.
 * Aceita uma ref ou um array de refs.
 */
export function useOnClickOutside<T extends HTMLElement = HTMLElement>(
  ref: RefObject<T | null> | RefObject<T | null>[],
  handler: (event: MouseEvent | TouchEvent | FocusEvent) => void,
  eventType: EventType = "mousedown",
  eventListenerOptions: AddEventListenerOptions = {}
): void {
  useEventListener(
    eventType,
    (event) => {
      const target = event.target as Node;
      if (!target?.isConnected) return;

      const isOutside = Array.isArray(ref)
        ? ref.filter((r) => Boolean(r.current)).every((r) => r.current && !r.current.contains(target))
        : ref.current && !ref.current.contains(target);

      if (isOutside) handler(event as MouseEvent | TouchEvent | FocusEvent);
    },
    undefined,
    eventListenerOptions
  );
}
