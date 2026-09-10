"use client";

import { useEffect, useState } from "react";

/** Adaptado de cuicui.day (`hooks/use-battery`) — MIT. */

export interface BatteryState {
  isSupported: boolean;
  isLoading: boolean;
  level: number | null;
  isCharging: boolean | null;
  chargingTime: number | null;
  dischargingTime: number | null;
}

interface BatteryManager extends EventTarget {
  level: number;
  charging: boolean;
  chargingTime: number;
  dischargingTime: number;
}

type NavigatorWithBattery = Navigator & {
  getBattery?: () => Promise<BatteryManager>;
};

const BATTERY_EVENTS = ["levelchange", "chargingchange", "chargingtimechange", "dischargingtimechange"] as const;

export function useBattery(): BatteryState {
  const [state, setState] = useState<BatteryState>({
    isSupported: true,
    isLoading: true,
    level: null,
    isCharging: null,
    chargingTime: null,
    dischargingTime: null,
  });

  useEffect(() => {
    const nav = typeof navigator !== "undefined" ? (navigator as NavigatorWithBattery) : undefined;
    if (!nav?.getBattery) {
      setState((s) => ({ ...s, isSupported: false, isLoading: false }));
      return;
    }

    let battery: BatteryManager | null = null;
    let cancelled = false;

    const sync = () => {
      if (!battery) return;
      setState({
        isSupported: true,
        isLoading: false,
        level: battery.level,
        isCharging: battery.charging,
        chargingTime: battery.chargingTime,
        dischargingTime: battery.dischargingTime,
      });
    };

    nav.getBattery().then((b) => {
      if (cancelled) return;
      battery = b;
      sync();
      for (const evt of BATTERY_EVENTS) b.addEventListener(evt, sync);
    });

    return () => {
      cancelled = true;
      if (battery) {
        for (const evt of BATTERY_EVENTS) battery.removeEventListener(evt, sync);
      }
    };
  }, []);

  return state;
}
