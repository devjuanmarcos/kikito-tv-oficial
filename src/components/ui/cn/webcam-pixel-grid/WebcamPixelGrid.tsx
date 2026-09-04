"use client";
/**
 * WebcamPixelGrid — fundo interativo que transforma a câmera do usuário
 * numa grade de pixels 3D reagindo a movimento (detecção de movimento
 * frame-a-frame, elevação suavizada por célula). Adaptado do componente
 * `Webcam Pixel Grid` da Aceternity UI (ver `docs/component-import/
 * aceternity/PLAN.md`). Componente novo — nenhum efeito de `cn/` usa
 * webcam, grupo "backgrounds" (mesma categoria de `shooting-stars`/
 * `stars-background`, backdrop ambiente full-bleed).
 *
 * Adaptações:
 * - Cores do canvas 2D (`backgroundColor`/`monochromeColor`/`borderColor`,
 *   todo o `fillStyle`/`strokeStyle` calculado por pixel) MANTIDAS
 *   literais — `ctx.fillStyle` não aceita CSS custom property, mesma
 *   exceção documentada em `ParticleField`/`Button` (`ConfettiButton`) e
 *   `BalloonBackground`.
 * - Popup de erro (permissão negada): trocado de `position:fixed` (cantinho
 *   fixo da JANELA inteira) pra `absolute` dentro do próprio container —
 *   um componente de biblioteca não deveria injetar overlay fixo na página
 *   do consumidor por conta própria. Cores trocadas pros tokens Kikito
 *   (`bg-base`/`border-rule`/`text-foreground`/`text-faint`/`bg-graphite`).
 * - Ícones já eram inline SVG, mantidos.
 * - Pedido de câmera acontece ao montar (igual à origem) — é a MESMA UX de
 *   qualquer app que usa `getUserMedia`: o browser mostra um prompt nativo
 *   de permissão, nada acontece sem consentimento explícito do usuário
 *   final, e o vídeo nunca sai do client (processado localmente no canvas).
 *
 * Achado real (não é bug deste componente): no showcase do próprio
 * kikito.tv, `getUserMedia` nunca vai funcionar — `next.config.ts` envia
 * `Permissions-Policy: camera=()` pra TODAS as rotas do site (hardening de
 * segurança deliberado do app principal). Um projeto consumidor via
 * `npx kikitocn add` que não tenha essa restrição sitewide funciona
 * normalmente; aqui o popup de erro (`onWebcamError`) é o comportamento
 * esperado, não uma falha do componente.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { WebcamPixelGridProps } from "./webcam-pixel-grid.types";

interface PixelData {
  r: number;
  g: number;
  b: number;
  motion: number;
  targetElevation: number;
  currentElevation: number;
}

const CameraIcon = () => (
  <svg className="h-5 w-5 text-faint" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
    />
  </svg>
);
const CameraOffIcon = () => (
  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 3l18 18"
      className="text-danger"
      stroke="currentColor"
    />
  </svg>
);
const XIcon = () => (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export function WebcamPixelGrid({
  gridCols = 64,
  gridRows = 48,
  maxElevation = 15,
  motionSensitivity = 0.4,
  elevationSmoothing = 0.1,
  colorMode = "webcam",
  monochromeColor = "#00ff88",
  backgroundColor = "#0a0a0a",
  mirror = true,
  gapRatio = 0.1,
  invertColors = false,
  darken = 0,
  borderColor = "#ffffff",
  borderOpacity = 0.08,
  className,
  onWebcamError,
  onWebcamReady,
}: WebcamPixelGridProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const processingCanvasRef = useRef<HTMLCanvasElement>(null);
  const displayCanvasRef = useRef<HTMLCanvasElement>(null);
  const previousFrameRef = useRef<Uint8ClampedArray | null>(null);
  const pixelDataRef = useRef<PixelData[][]>([]);
  const animationRef = useRef<number>(0);
  const streamRef = useRef<MediaStream | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showErrorPopup, setShowErrorPopup] = useState(true);

  const monoRGB = useMemo(() => {
    const hex = monochromeColor.replace("#", "");
    return { r: parseInt(hex.slice(0, 2), 16), g: parseInt(hex.slice(2, 4), 16), b: parseInt(hex.slice(4, 6), 16) };
  }, [monochromeColor]);
  const borderRGB = useMemo(() => {
    const hex = borderColor.replace("#", "");
    return { r: parseInt(hex.slice(0, 2), 16), g: parseInt(hex.slice(2, 4), 16), b: parseInt(hex.slice(4, 6), 16) };
  }, [borderColor]);

  useEffect(() => {
    pixelDataRef.current = Array.from({ length: gridRows }, () =>
      Array.from({ length: gridCols }, () => ({
        r: 30,
        g: 30,
        b: 30,
        motion: 0,
        targetElevation: 0,
        currentElevation: 0,
      }))
    );
  }, [gridCols, gridRows]);

  const requestCameraAccess = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: "user" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setIsReady(true);
        setError(null);
        setShowErrorPopup(false);
        onWebcamReady?.();
      }
    } catch (err) {
      const e = err instanceof Error ? err : new Error("Acesso à câmera negado");
      setError(e.message);
      onWebcamError?.(e);
    }
  }, [onWebcamError, onWebcamReady]);

  useEffect(() => {
    requestCameraAccess();
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const render = useCallback(() => {
    const video = videoRef.current;
    const processingCanvas = processingCanvasRef.current;
    const displayCanvas = displayCanvasRef.current;

    if (!video || !processingCanvas || !displayCanvas || video.readyState < 2) {
      animationRef.current = requestAnimationFrame(render);
      return;
    }

    const procCtx = processingCanvas.getContext("2d", { willReadFrequently: true });
    const dispCtx = displayCanvas.getContext("2d");
    if (!procCtx || !dispCtx) {
      animationRef.current = requestAnimationFrame(render);
      return;
    }

    processingCanvas.width = gridCols;
    processingCanvas.height = gridRows;

    procCtx.save();
    if (mirror) {
      procCtx.scale(-1, 1);
      procCtx.drawImage(video, -gridCols, 0, gridCols, gridRows);
    } else {
      procCtx.drawImage(video, 0, 0, gridCols, gridRows);
    }
    procCtx.restore();

    const imageData = procCtx.getImageData(0, 0, gridCols, gridRows);
    const currentData = imageData.data;
    const previousData = previousFrameRef.current;
    const pixels = pixelDataRef.current;

    for (let row = 0; row < gridRows; row++) {
      for (let col = 0; col < gridCols; col++) {
        const idx = (row * gridCols + col) * 4;
        const r = currentData[idx];
        const g = currentData[idx + 1];
        const b = currentData[idx + 2];
        const pixel = pixels[row]?.[col];
        if (!pixel) continue;

        let motion = 0;
        if (previousData) {
          const diff =
            Math.abs(r - previousData[idx]) + Math.abs(g - previousData[idx + 1]) + Math.abs(b - previousData[idx + 2]);
          motion = Math.min(1, diff / 255 / motionSensitivity);
        }
        pixel.motion = pixel.motion * 0.7 + motion * 0.3;

        let finalR = r;
        let finalG = g;
        let finalB = b;
        if (colorMode === "monochrome") {
          const brightness = (r + g + b) / 3 / 255;
          finalR = Math.round(monoRGB.r * brightness);
          finalG = Math.round(monoRGB.g * brightness);
          finalB = Math.round(monoRGB.b * brightness);
        }
        if (invertColors) {
          finalR = 255 - finalR;
          finalG = 255 - finalG;
          finalB = 255 - finalB;
        }
        if (darken > 0) {
          const darkenFactor = 1 - darken;
          finalR = Math.round(finalR * darkenFactor);
          finalG = Math.round(finalG * darkenFactor);
          finalB = Math.round(finalB * darkenFactor);
        }
        pixel.r = finalR;
        pixel.g = finalG;
        pixel.b = finalB;
        pixel.targetElevation = pixel.motion * maxElevation;
        pixel.currentElevation += (pixel.targetElevation - pixel.currentElevation) * elevationSmoothing;
      }
    }

    previousFrameRef.current = new Uint8ClampedArray(currentData);

    const dpr = window.devicePixelRatio || 1;
    const displayWidth = displayCanvas.clientWidth;
    const displayHeight = displayCanvas.clientHeight;
    displayCanvas.width = displayWidth * dpr;
    displayCanvas.height = displayHeight * dpr;
    dispCtx.scale(dpr, dpr);

    dispCtx.fillStyle = backgroundColor;
    dispCtx.fillRect(0, 0, displayWidth, displayHeight);

    const cellSize = Math.max(displayWidth / gridCols, displayHeight / gridRows);
    const gap = cellSize * gapRatio;
    const gridWidth = cellSize * gridCols;
    const gridHeight = cellSize * gridRows;
    const offsetXGrid = (displayWidth - gridWidth) / 2;
    const offsetYGrid = (displayHeight - gridHeight) / 2;

    for (let row = 0; row < gridRows; row++) {
      for (let col = 0; col < gridCols; col++) {
        const pixel = pixels[row]?.[col];
        if (!pixel) continue;

        const x = offsetXGrid + col * cellSize;
        const y = offsetYGrid + row * cellSize;
        const elevation = pixel.currentElevation;
        const offsetX = -elevation * 1.2;
        const offsetY = -elevation * 1.8;

        if (elevation > 0.5) {
          dispCtx.fillStyle = `rgba(0, 0, 0, ${Math.min(0.6, elevation * 0.04)})`;
          dispCtx.fillRect(
            x + gap / 2 + elevation * 1.5,
            y + gap / 2 + elevation * 2.0,
            cellSize - gap,
            cellSize - gap
          );

          dispCtx.fillStyle = `rgb(${Math.max(0, pixel.r - 80)}, ${Math.max(0, pixel.g - 80)}, ${Math.max(0, pixel.b - 80)})`;
          dispCtx.beginPath();
          dispCtx.moveTo(x + cellSize - gap / 2 + offsetX, y + gap / 2 + offsetY);
          dispCtx.lineTo(x + cellSize - gap / 2, y + gap / 2);
          dispCtx.lineTo(x + cellSize - gap / 2, y + cellSize - gap / 2);
          dispCtx.lineTo(x + cellSize - gap / 2 + offsetX, y + cellSize - gap / 2 + offsetY);
          dispCtx.closePath();
          dispCtx.fill();

          dispCtx.fillStyle = `rgb(${Math.max(0, pixel.r - 50)}, ${Math.max(0, pixel.g - 50)}, ${Math.max(0, pixel.b - 50)})`;
          dispCtx.beginPath();
          dispCtx.moveTo(x + gap / 2 + offsetX, y + cellSize - gap / 2 + offsetY);
          dispCtx.lineTo(x + gap / 2, y + cellSize - gap / 2);
          dispCtx.lineTo(x + cellSize - gap / 2, y + cellSize - gap / 2);
          dispCtx.lineTo(x + cellSize - gap / 2 + offsetX, y + cellSize - gap / 2 + offsetY);
          dispCtx.closePath();
          dispCtx.fill();
        }

        const brightness = 1 + elevation * 0.05;
        dispCtx.fillStyle = `rgb(${Math.min(255, Math.round(pixel.r * brightness))}, ${Math.min(255, Math.round(pixel.g * brightness))}, ${Math.min(255, Math.round(pixel.b * brightness))})`;
        dispCtx.fillRect(x + gap / 2 + offsetX, y + gap / 2 + offsetY, cellSize - gap, cellSize - gap);

        dispCtx.strokeStyle = `rgba(${borderRGB.r}, ${borderRGB.g}, ${borderRGB.b}, ${borderOpacity + elevation * 0.008})`;
        dispCtx.lineWidth = 0.5;
        dispCtx.strokeRect(x + gap / 2 + offsetX, y + gap / 2 + offsetY, cellSize - gap, cellSize - gap);
      }
    }

    animationRef.current = requestAnimationFrame(render);
  }, [
    gridCols,
    gridRows,
    mirror,
    motionSensitivity,
    colorMode,
    monoRGB,
    maxElevation,
    elevationSmoothing,
    backgroundColor,
    gapRatio,
    invertColors,
    darken,
    borderRGB,
    borderOpacity,
  ]);

  useEffect(() => {
    if (!isReady) return;
    animationRef.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationRef.current);
  }, [isReady, render]);

  return (
    <div className={cn("relative h-full w-full overflow-hidden rounded-(--radius-lg)", className)}>
      <video ref={videoRef} className="pointer-events-none absolute h-0 w-0 opacity-0" playsInline muted />
      <canvas ref={processingCanvasRef} className="pointer-events-none absolute h-0 w-0 opacity-0" />
      <canvas
        ref={displayCanvasRef}
        className={cn("h-full w-full transition-opacity duration-1000", isReady ? "opacity-100" : "opacity-0")}
        style={{ backgroundColor }}
      />

      {error && showErrorPopup && (
        <div className="absolute top-(--spacing-md) right-(--spacing-md) z-50 max-w-sm">
          <div className="relative flex items-start gap-(--spacing-sm) rounded-(--radius-lg) border-(length:--border-width-hairline) border-rule bg-base p-(--spacing-md) shadow-[0_8px_32px_-8px_oklch(0%_0_0/0.4)] backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setShowErrorPopup(false)}
              aria-label="Fechar aviso"
              className="absolute top-2 right-2 rounded-(--radius-sm) p-1 text-faint transition-colors hover:bg-graphite hover:text-foreground"
            >
              <XIcon />
            </button>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-graphite">
              <CameraIcon />
            </div>
            <div className="flex-1 pr-4">
              <p className="text-body-callout font-medium text-foreground">Acesso à câmera necessário</p>
              <p className="mt-(--spacing-3xs) text-body-caption text-faint">
                Ative a câmera pro efeito de fundo interativo
              </p>
              <button
                type="button"
                onClick={requestCameraAccess}
                className="mt-(--spacing-sm) inline-flex items-center gap-(--spacing-2xs) rounded-(--radius-sm) bg-graphite px-(--spacing-sm) py-(--spacing-2xs) text-body-caption font-medium text-foreground transition-colors hover:bg-graphite-2"
              >
                <CameraIcon />
                Ativar câmera
              </button>
            </div>
          </div>
        </div>
      )}

      {error && !showErrorPopup && (
        <button
          type="button"
          onClick={() => setShowErrorPopup(true)}
          title="Acesso à câmera necessário"
          className="absolute top-(--spacing-md) right-(--spacing-md) z-50 flex h-10 w-10 items-center justify-center rounded-full border-(length:--border-width-hairline) border-rule bg-base text-faint shadow-[0_4px_16px_oklch(0%_0_0/0.3)] backdrop-blur-xl transition-all hover:scale-105 hover:text-foreground"
        >
          <CameraOffIcon />
        </button>
      )}
    </div>
  );
}
