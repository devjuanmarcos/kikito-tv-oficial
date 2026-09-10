"use client";

import { useRef, useSyncExternalStore } from "react";

/** Adaptado de cuicui.day (`hooks/use-network-status`) — MIT. Client-only. */

interface NetworkInformation extends EventTarget {
  readonly type?: string;
  readonly effectiveType?: string;
  readonly downlink?: number;
  readonly downlinkMax?: number;
  readonly rtt?: number;
  readonly saveData?: boolean;
}

type NavigatorWithConnection = Navigator & {
  connection?: NetworkInformation;
  mozConnection?: NetworkInformation;
  webkitConnection?: NetworkInformation;
};

export interface NetworkState {
  online: boolean;
  downlink?: number;
  downlinkMax?: number;
  effectiveType?: string;
  rtt?: number;
  saveData?: boolean;
  type?: string;
}

function isShallowEqual(a: NetworkState, b: NetworkState): boolean {
  const keys = Object.keys(a) as Array<keyof NetworkState>;
  if (keys.length !== Object.keys(b).length) return false;
  return keys.every((k) => a[k] === b[k]);
}

function getConnection(): NetworkInformation | undefined {
  const nav = navigator as NavigatorWithConnection;
  return nav.connection || nav.mozConnection || nav.webkitConnection;
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("online", callback, { passive: true });
  window.addEventListener("offline", callback, { passive: true });
  const connection = getConnection();
  connection?.addEventListener("change", callback, { passive: true });
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
    connection?.removeEventListener("change", callback);
  };
}

function getServerSnapshot(): never {
  throw new Error("useNetworkStatus is a client-only hook");
}

/**
 * Estado de rede via `useSyncExternalStore`: online + (quando o browser
 * expõe `navigator.connection`) effectiveType, downlink, rtt, saveData…
 */
export function useNetworkStatus(): NetworkState {
  const cache = useRef<NetworkState>({ online: true });

  const getSnapshot = (): NetworkState => {
    const connection = getConnection();
    const next: NetworkState = {
      online: navigator.onLine,
      downlink: connection?.downlink,
      downlinkMax: connection?.downlinkMax,
      effectiveType: connection?.effectiveType,
      rtt: connection?.rtt,
      saveData: connection?.saveData,
      type: connection?.type,
    };
    if (isShallowEqual(cache.current, next)) return cache.current;
    cache.current = next;
    return next;
  };

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
