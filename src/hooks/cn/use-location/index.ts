"use client";

/**
 * Adaptado de cuicui.day (`hooks/use-location`) — MIT.
 * Estado reativo de `window.location`/`history` — reage a `popstate` e também a
 * `pushState`/`replaceState` (que o browser não dispara evento nativo nenhum pra eles,
 * por isso o hook faz monkey-patch de `history.pushState`/`replaceState` uma única vez
 * no módulo, pra disparar um `CustomEvent` próprio).
 */

import { useEffect, useState } from "react";

const isClient = typeof window !== "undefined";

type HistoryMethod = "pushState" | "replaceState";

declare global {
  interface WindowEventMap {
    pushstate: CustomEvent<{ state: unknown }>;
    replacestate: CustomEvent<{ state: unknown }>;
  }
}

function on(obj: Window, type: keyof WindowEventMap, listener: (event: Event) => void) {
  obj.addEventListener(type, listener);
}

function off(obj: Window, type: keyof WindowEventMap, listener: (event: Event) => void) {
  obj.removeEventListener(type, listener);
}

function patchHistoryMethod(method: HistoryMethod) {
  const original = window.history[method];

  window.history[method] = function (this: History, data: unknown, title: string, url?: string | null) {
    const result = original.apply(this, [data, title, url]);
    const event = new CustomEvent<{ state: unknown }>(method.toLowerCase(), {
      detail: { state: data },
    });
    window.dispatchEvent(event);
    return result;
  };
}

if (isClient) {
  patchHistoryMethod("pushState");
  patchHistoryMethod("replaceState");
}

export interface LocationState {
  trigger: string;
  state: unknown;
  length: number;
  hash: string;
  host: string;
  hostname: string;
  href: string;
  origin: string;
  pathname: string;
  port: string;
  protocol: string;
  search: string;
}

const defaultLocationState: LocationState = {
  trigger: "load",
  state: null,
  length: 1,
  hash: "",
  host: "",
  hostname: "",
  href: "",
  origin: "",
  pathname: "",
  port: "",
  protocol: "",
  search: "",
};

function buildState(trigger: string): LocationState {
  if (!isClient) {
    return defaultLocationState;
  }

  const { state, length } = window.history;
  const { hash, host, hostname, href, origin, pathname, port, protocol, search } = window.location;

  return {
    trigger,
    state,
    length,
    hash,
    host,
    hostname,
    href,
    origin,
    pathname,
    port,
    protocol,
    search,
  };
}

export function useLocation(): LocationState {
  const [locationState, setLocationState] = useState<LocationState>(() => buildState("load"));

  useEffect(() => {
    if (!isClient) {
      return;
    }
    const onChange = (trigger: string) => {
      setLocationState(buildState(trigger));
    };

    const handlePopState = () => onChange("popstate");
    const handlePushState = () => onChange("pushstate");
    const handleReplaceState = () => onChange("replacestate");

    on(window, "popstate", handlePopState);
    on(window, "pushstate", handlePushState);
    on(window, "replacestate", handleReplaceState);

    return () => {
      off(window, "popstate", handlePopState);
      off(window, "pushstate", handlePushState);
      off(window, "replacestate", handleReplaceState);
    };
  }, []);

  return locationState;
}
