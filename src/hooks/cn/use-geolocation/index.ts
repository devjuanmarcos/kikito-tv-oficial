"use client";

import { useEffect, useRef, useState } from "react";

/** Adaptado de cuicui.day (`hooks/use-geolocation`) — MIT. */

export interface GeolocationData {
  accuracy: number;
  altitude: number | null;
  altitudeAccuracy: number | null;
  heading: number | null;
  latitude: number;
  longitude: number;
  speed: number | null;
  timestamp: number;
}

export interface GeolocationError {
  code: number;
  message: string;
}

export interface UseGeolocationReturn {
  data: GeolocationData | null;
  error: GeolocationError | null;
  isLoading: boolean;
}

/** Posição atual + watch contínuo. `error.code === 0` = API indisponível. */
export function useGeolocation(): UseGeolocationReturn {
  const [data, setData] = useState<GeolocationData | null>(null);
  const [error, setError] = useState<GeolocationError | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const watchIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setError({ code: 0, message: "Geolocation is not supported by your browser." });
      setIsLoading(false);
      return;
    }

    const handleSuccess = (position: GeolocationPosition) => {
      const { accuracy, altitude, altitudeAccuracy, heading, latitude, longitude, speed } = position.coords;
      setData({
        accuracy,
        altitude,
        altitudeAccuracy,
        heading,
        latitude,
        longitude,
        speed,
        timestamp: position.timestamp,
      });
      setIsLoading(false);
    };

    const handleError = (geolocationError: GeolocationPositionError) => {
      setError({ code: geolocationError.code, message: geolocationError.message });
      setIsLoading(false);
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError);
    watchIdRef.current = navigator.geolocation.watchPosition(handleSuccess, handleError);

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  return { data, error, isLoading };
}
