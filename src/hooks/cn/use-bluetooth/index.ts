"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Adaptado de cuicui.day (`hooks/use-bluetooth`) — MIT.
 * Web Bluetooth API (Chromium, contexto seguro). Tipos vêm de `@types/web-bluetooth`.
 */

interface UseBluetoothRequestDeviceOptions {
  filters?: BluetoothLEScanFilter[];
  optionalServices?: BluetoothServiceUUID[];
}

export interface UseBluetoothOptions extends UseBluetoothRequestDeviceOptions {
  acceptAllDevices?: boolean;
}

export interface UseBluetoothReturn {
  isSupported: boolean;
  isConnected: boolean;
  device: BluetoothDevice | undefined;
  server: BluetoothRemoteGATTServer | undefined;
  error: unknown;
  requestDevice: () => Promise<void>;
}

export function useBluetooth(options: UseBluetoothOptions = {}): UseBluetoothReturn {
  const { acceptAllDevices = false, filters, optionalServices } = options;

  const [device, setDevice] = useState<BluetoothDevice | undefined>();
  const [server, setServer] = useState<BluetoothRemoteGATTServer | undefined>();
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const isSupported = typeof navigator !== "undefined" && "bluetooth" in navigator;

  const reset = useCallback(() => {
    setIsConnected(false);
    setDevice(undefined);
    setServer(undefined);
  }, []);

  const connect = useCallback(async () => {
    setError(null);
    if (!device?.gatt) return;
    try {
      const next = await device.gatt.connect();
      setServer(next);
      setIsConnected(next.connected);
    } catch (err) {
      setError(err);
    }
  }, [device]);

  const requestDevice = useCallback(async () => {
    if (!isSupported) return;
    setError(null);
    try {
      const next = await navigator.bluetooth.requestDevice({
        acceptAllDevices: filters && filters.length > 0 ? false : acceptAllDevices,
        filters,
        optionalServices,
      });
      setDevice(next);
    } catch (err) {
      setError(err);
    }
  }, [isSupported, acceptAllDevices, filters, optionalServices]);

  useEffect(() => {
    if (!device) return;
    connect();
    const onDisconnect = () => reset();
    device.addEventListener("gattserverdisconnected", onDisconnect);
    return () => {
      device.removeEventListener("gattserverdisconnected", onDisconnect);
      device.gatt?.disconnect();
    };
  }, [device, connect, reset]);

  return { isSupported, isConnected, device, server, error, requestDevice };
}
