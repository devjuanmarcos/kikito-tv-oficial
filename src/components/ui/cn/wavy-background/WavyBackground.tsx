"use client";
/**
 * WavyBackground — 5 ondas horizontais desenhadas em canvas, moduladas por
 * ruído simplex 3D, com blur. Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "backgrounds".
 *
 * Adaptações:
 * - `window.innerWidth/Height` + `window.onresize` (sobrescreve o handler
 *   global) → `ResizeObserver` no container, container-relative de verdade
 *   (mesmo bug corrigido em `vortex`/`shooting-stars`).
 * - `h-screen` cravado → sem altura própria; o consumidor define via
 *   `className`/`containerClassName`.
 * - Paleta `#38bdf8…` vira prop `colors`; defaults literais tunados pra
 *   marca. Canvas 2D `strokeStyle` não aceita CSS var — mesma exceção
 *   documentada em `particle-field`/`vortex`.
 * - `backgroundFill` default `"black"` → `"transparent"` (compõe com o
 *   fundo do consumidor em vez de forçar preto).
 * - `let` de escopo de módulo compartilhado entre closures → refs/locais.
 */
import { useEffect, useRef, useState } from "react";
import { createNoise3D } from "simplex-noise";

import { cn } from "@/lib/utils";

import type { WavyBackgroundProps } from "./wavy-background.types";

// literais: canvas strokeStyle não aceita CSS var (exceção particle-field/vortex)
const DEFAULT_COLORS = ["#4a9eff", "#7c6cf0", "#b06ce8", "#e06ca8", "#4ac6e0"];

export function WavyBackground({
  children,
  className,
  containerClassName,
  colors,
  waveWidth = 50,
  backgroundFill = "transparent",
  blur = 10,
  speed = "fast",
  waveOpacity = 0.5,
  ...props
}: WavyBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const [isSafari, setIsSafari] = useState(false);

  useEffect(() => {
    setIsSafari(
      typeof navigator !== "undefined" &&
        navigator.userAgent.includes("Safari") &&
        !navigator.userAgent.includes("Chrome")
    );
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const noise = createNoise3D();
    const waveColors = colors ?? DEFAULT_COLORS;
    const stepSpeed = speed === "slow" ? 0.001 : 0.002;
    let nt = 0;

    const resize = () => {
      canvas.width = wrap.clientWidth;
      canvas.height = wrap.clientHeight;
      ctx.filter = `blur(${blur}px)`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const drawWave = (n: number) => {
      nt += stepSpeed;
      for (let i = 0; i < n; i++) {
        ctx.beginPath();
        ctx.lineWidth = waveWidth;
        ctx.strokeStyle = waveColors[i % waveColors.length];
        for (let x = 0; x < canvas.width; x += 5) {
          const y = noise(x / 800, 0.3 * i, nt) * 100;
          ctx.lineTo(x, y + canvas.height * 0.5);
        }
        ctx.stroke();
        ctx.closePath();
      }
    };

    const render = () => {
      ctx.globalAlpha = 1;
      if (backgroundFill === "transparent") {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      } else {
        ctx.fillStyle = backgroundFill;
        ctx.globalAlpha = waveOpacity;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.globalAlpha = waveOpacity;
      drawWave(5);
      rafRef.current = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [colors, waveWidth, backgroundFill, blur, speed, waveOpacity]);

  return (
    <div
      ref={wrapRef}
      className={cn("relative flex flex-col items-center justify-center overflow-hidden", containerClassName)}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0"
        style={isSafari ? { filter: `blur(${blur}px)` } : undefined}
      />
      <div className={cn("relative z-10", className)} {...props}>
        {children}
      </div>
    </div>
  );
}
