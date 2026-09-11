"use client";

/**
 * Adaptado de cuicui.day (`hooks/use-local-storage`) — MIT.
 * Estado sincronizado com `localStorage`, com serialização JSON e sincronia entre
 * abas/hooks via evento custom `local-storage`. Original não tinha `"use client"`
 * apesar de tocar `window.localStorage` diretamente — adicionado aqui.
 * Imports de `@/cuicui/hooks/*` reescritos pra `@/hooks/cn/*`.
 */

import { useCallback, useEffect, useState, type Dispatch, type SetStateAction } from "react";

import { useEventCallback } from "@/hooks/cn/use-event-callback";
import { useEventListener } from "@/hooks/cn/use-event-listener";

declare global {
  interface WindowEventMap {
    "local-storage": CustomEvent;
  }
}

export interface UseLocalStorageOptions<T> {
  serializer?: (value: T) => string;
  deserializer?: (value: string) => T;
  initializeWithValue?: boolean;
}

const IS_SERVER = typeof window === "undefined";

export function useLocalStorage<T>(
  key: string,
  initialValue: T | (() => T),
  options: UseLocalStorageOptions<T> = {}
): [T, Dispatch<SetStateAction<T>>, () => void] {
  const { initializeWithValue = true } = options;

  const serializer = useCallback<(value: T) => string>(
    (value) => {
      if (options.serializer) return options.serializer(value);
      return JSON.stringify(value);
    },
    [options]
  );

  const deserializer = useCallback<(value: string) => T>(
    (value) => {
      if (options.deserializer) return options.deserializer(value);
      // Suporta "undefined" como valor
      if (value === "undefined") return undefined as unknown as T;

      const defaultValue = initialValue instanceof Function ? initialValue() : initialValue;

      let parsed: unknown;
      try {
        parsed = JSON.parse(value);
      } catch {
        return defaultValue; // valor não é JSON válido — devolve o initialValue
      }

      return parsed as T;
    },
    [options, initialValue]
  );

  const readValue = useCallback((): T => {
    const initialValueToUse = initialValue instanceof Function ? initialValue() : initialValue;

    if (IS_SERVER) return initialValueToUse;

    try {
      const raw = window.localStorage.getItem(key);
      return raw ? deserializer(raw) : initialValueToUse;
    } catch {
      return initialValueToUse;
    }
  }, [initialValue, key, deserializer]);

  const [storedValue, setStoredValue] = useState(() => {
    if (initializeWithValue) return readValue();
    return initialValue instanceof Function ? initialValue() : initialValue;
  });

  const setValue: Dispatch<SetStateAction<T>> = useEventCallback((value) => {
    if (IS_SERVER) return;

    try {
      const newValue = value instanceof Function ? value(readValue()) : value;

      window.localStorage.setItem(key, serializer(newValue));
      setStoredValue(newValue);

      // Notifica outros hooks `useLocalStorage` na mesma aba (o evento nativo `storage`
      // só dispara em outros documentos).
      window.dispatchEvent(new StorageEvent("local-storage", { key }));
    } catch {
      // implementação mais robusta trataria o erro (ex.: quota excedida)
    }
  });

  const removeValue = useEventCallback(() => {
    if (IS_SERVER) return;

    const defaultValue = initialValue instanceof Function ? initialValue() : initialValue;

    window.localStorage.removeItem(key);
    setStoredValue(defaultValue);
    window.dispatchEvent(new StorageEvent("local-storage", { key }));
  });

  useEffect(() => {
    setStoredValue(readValue());
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só reagir a troca de `key`, igual ao original
  }, [key]);

  const handleStorageChange = useCallback(
    (event: StorageEvent | CustomEvent) => {
      if ((event as StorageEvent).key && (event as StorageEvent).key !== key) return;
      setStoredValue(readValue());
    },
    [key, readValue]
  );

  // Evento nativo `storage`: só dispara em outros documentos/abas.
  useEventListener("storage", handleStorageChange);
  // Evento custom `local-storage`: dispara também no documento atual (ver setValue/removeValue acima).
  useEventListener("local-storage", handleStorageChange);

  return [storedValue, setValue, removeValue];
}
