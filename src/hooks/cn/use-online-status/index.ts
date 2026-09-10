"use client";

import { useEffect, useState } from "react";

/** Adaptado de cuicui.day (`hooks/use-online-status`) — MIT. */

function getOnlineStatus(): boolean {
  return typeof navigator !== "undefined" && typeof navigator.onLine === "boolean" ? navigator.onLine : true;
}

/** `true`/`false` reativo pro estado de conexão (eventos `online`/`offline`). */
export function useOnlineStatus(): boolean {
  const [online, setOnline] = useState<boolean>(getOnlineStatus());

  useEffect(() => {
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  return online;
}
