"use client";

/**
 * Adaptado de cuicui.day (`hooks/use-first-visit`) — MIT.
 * `true` na primeira vez que o usuário visita (marcado via `localStorage`), `false` depois disso.
 * Adicionado `"use client"` (faltava no original) e guarda `typeof window` — o acesso já
 * só rodava dentro de `useEffect`, mas o guard deixa explícito o contrato SSR-safe.
 */

import { useEffect, useState } from "react";

export function useFirstVisit(): boolean {
  const [isFirstVisit, setIsFirstVisit] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const firstVisit = window.localStorage.getItem("firstVisit");

    if (firstVisit === null) {
      window.localStorage.setItem("firstVisit", "false");
      setIsFirstVisit(true);
    }
  }, []);

  return isFirstVisit;
}
