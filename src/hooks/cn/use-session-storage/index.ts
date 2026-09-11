"use client";

/**
 * Adaptado de cuicui.day (`hooks/use-session-storage`) — MIT.
 * Mesma lógica de `useLocalStorage`, mas persistindo em `sessionStorage`.
 * `console.warn`/`console.error` de diagnóstico do original removidos — os `try/catch`
 * já cobrem o caso de falha silenciosamente, igual ao padrão dos outros hooks CN.
 * Imports de `@/cuicui/hooks/*` reescritos pra `@/hooks/cn/*`.
 */

import { useCallback, useEffect, useState, type Dispatch, type SetStateAction } from "react";

import { useEventCallback } from "@/hooks/cn/use-event-callback";
import { useEventListener } from "@/hooks/cn/use-event-listener";

declare global {
  interface WindowEventMap {
    "session-storage": CustomEvent;
  }
}

export interface UseSessionStorageOptions<T> {
  serializer?: (value: T) => string;
  deserializer?: (value: string) => T;
  initializeWithValue?: boolean;
}

const IS_SERVER = typeof window === "undefined";

export function useSessionStorage<T>(
  key: string,
  initialValue: T | (() => T),
  options: UseSessionStorageOptions<T> = {}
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
      if (value === "undefined") return undefined as unknown as T;

      const defaultValue = initialValue instanceof Function ? initialValue() : initialValue;

      let parsed: unknown;
      try {
        parsed = JSON.parse(value);
      } catch {
        return defaultValue;
      }

      return parsed as T;
    },
    [options, initialValue]
  );

  const readValue = useCallback((): T => {
    const initialValueToUse = initialValue instanceof Function ? initialValue() : initialValue;

    if (IS_SERVER) return initialValueToUse;

    try {
      const raw = window.sessionStorage.getItem(key);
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

      window.sessionStorage.setItem(key, serializer(newValue));
      setStoredValue(newValue);
      window.dispatchEvent(new StorageEvent("session-storage", { key }));
    } catch {
      // implementação mais robusta trataria o erro (ex.: quota excedida)
    }
  });

  const removeValue = useEventCallback(() => {
    if (IS_SERVER) return;

    const defaultValue = initialValue instanceof Function ? initialValue() : initialValue;

    window.sessionStorage.removeItem(key);
    setStoredValue(defaultValue);
    window.dispatchEvent(new StorageEvent("session-storage", { key }));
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

  useEventListener("storage", handleStorageChange);
  useEventListener("session-storage", handleStorageChange);

  return [storedValue, setValue, removeValue];
}
