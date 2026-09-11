"use client";

import { useEffect, useRef } from "react";

/**
 * Adaptado de cuicui.day (`hooks/use-auto-scroll`) — MIT.
 * Mantém uma `<ul>` grudada no fim enquanto chega conteúdo novo; solta quando
 * o usuário rola pra cima e re-gruda quando volta pra perto do fim.
 */
export function useAutoScroll(enabled: boolean, deps: unknown[]) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (enabled && listRef.current) {
      return attachAutoScroll(listRef.current);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps é a lista de gatilhos passada pelo consumidor
  }, [enabled, ...deps]);

  return listRef;
}

export function attachAutoScroll(list: HTMLUListElement): () => void {
  let shouldAutoScroll = true;
  let touchStartY = 0;
  let lastScrollTop = 0;

  const checkScrollPosition = () => {
    const { scrollHeight, clientHeight, scrollTop } = list;
    const maxScroll = scrollHeight - clientHeight;
    const threshold = maxScroll / 2;

    if (scrollTop < lastScrollTop) {
      shouldAutoScroll = false;
    } else if (maxScroll - scrollTop <= threshold) {
      shouldAutoScroll = true;
    }
    lastScrollTop = scrollTop;
  };

  const handleWheel = (e: WheelEvent) => {
    if (e.deltaY < 0) shouldAutoScroll = false;
    else checkScrollPosition();
  };

  const handleTouchStart = (e: TouchEvent) => {
    touchStartY = e.touches[0].clientY;
  };

  const handleTouchMove = (e: TouchEvent) => {
    const touchEndY = e.touches[0].clientY;
    if (touchStartY - touchEndY < 0) shouldAutoScroll = false;
    else checkScrollPosition();
    touchStartY = touchEndY;
  };

  list.addEventListener("wheel", handleWheel);
  list.addEventListener("touchstart", handleTouchStart);
  list.addEventListener("touchmove", handleTouchMove);

  const observer = new MutationObserver(() => {
    if (shouldAutoScroll) list.scrollTo({ top: list.scrollHeight });
  });
  observer.observe(list, { childList: true, subtree: true, characterData: true });

  return () => {
    observer.disconnect();
    list.removeEventListener("wheel", handleWheel);
    list.removeEventListener("touchstart", handleTouchStart);
    list.removeEventListener("touchmove", handleTouchMove);
  };
}
