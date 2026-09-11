"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

/**
 * Adaptado de cuicui.day (`hooks/use-konami-code`) — MIT.
 * Dispara `callback` quando a sequência de teclas `sequence` é digitada.
 * Retorna a sequência parcial atual.
 */

type MatchMode = "code" | "key" | "codeOrKey";

export interface UseKonamiCodeOptions {
  /** "code" usa `KeyboardEvent.code`; "key" usa `KeyboardEvent.key`; "codeOrKey" aceita qualquer um. */
  matchMode?: MatchMode;
  /** Ignora maiúsculas/minúsculas (só com matchMode "key"/"codeOrKey"). */
  caseInsensitive?: boolean;
}

export function useKonamiCode(sequence: string[], callback: () => void, options?: UseKonamiCodeOptions): string[] {
  const { matchMode = "code", caseInsensitive = false } = options || {};
  const [currentSequence, setCurrentSequence] = useState<string[]>([]);

  const targetSequence = useMemo(() => {
    if ((matchMode === "key" || matchMode === "codeOrKey") && caseInsensitive) {
      return sequence.map((k) => k.toLowerCase());
    }
    return sequence;
  }, [sequence, matchMode, caseInsensitive]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      let identifiers: string[] = [];
      if (matchMode === "code") {
        identifiers = [event.code];
      } else if (matchMode === "key") {
        identifiers = [caseInsensitive ? event.key.toLowerCase() : event.key];
      } else {
        identifiers = [event.code, caseInsensitive ? event.key.toLowerCase() : event.key];
      }

      setCurrentSequence((prev) => {
        let updated = [...prev];
        for (const id of identifiers) {
          updated = [...updated, id];
          if (updated.length > targetSequence.length) updated.shift();

          const isMatch = updated.length === targetSequence.length && targetSequence.every((t, i) => t === updated[i]);
          if (isMatch) {
            callback();
            updated = [];
          }
        }
        return updated;
      });
    },
    [matchMode, caseInsensitive, targetSequence, callback]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return currentSequence;
}
