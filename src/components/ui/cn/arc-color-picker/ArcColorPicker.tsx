"use client";
/**
 * ArcColorPicker — seletor de cor com slider 2-eixos (matiz × opacidade),
 * preview com textura de grão e paleta de swatches. Adaptado de cuicui.day
 * (application-ui/color-picker/arc-color-picker), MIT.
 *
 * Adaptações:
 * - `StaticNoise`/`DotsPattern` (componentes da origem, não portados ainda —
 *   ver docs/component-import/cuicui/PLAN.md, seção "other/patterns") ->
 *   substituídos por um filtro SVG `feTurbulence` inline e um `background-image`
 *   radial-gradient de pontos, ambos autocontidos, sem nova dependência.
 * - `bg-white/80 dark:bg-neutral-900` -> `bg-raised/90` (superfície semântica).
 * - `rounded-3xl` (24px, entre os tokens de 20px e 28px) -> `rounded-(--radius-2xl)`.
 * - Paleta de swatches mantém valores CSS literais (hex/gradiente) — são a
 *   própria seleção de cores oferecida, não decoração; mesmo padrão já usado
 *   no `ColorPicker` base (`DEFAULT_SWATCHES`).
 * - Ruído do preview é textura branca/preta fixa, independente do tema
 *   (glare-like) — sem token de cor equivalente.
 */
import { useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { ArcColorPickerProps, ArcColorPickerSwatch } from "./arc-color-picker.types";

const DEFAULT_SWATCHES: ArcColorPickerSwatch[] = [
  { value: "linear-gradient(45deg, #ff9a9e, #fad0c4)", gradient: true },
  { value: "#6B6E8D" },
  { value: "linear-gradient(45deg, #ff9a9e, #fad0c4, #ffd1ff)", gradient: true },
  { value: "linear-gradient(45deg, #f6d365, #fda085)", gradient: true },
  { value: "linear-gradient(45deg, #84fab0, #8fd3f4)", gradient: true },
  { value: "#79E7D0" },
  { value: "#7AA2F7" },
];

function vibrate() {
  if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(100);
}

export function ArcColorPicker({
  value,
  defaultValue = "hsla(220, 100%, 50%, 1)",
  onChange,
  swatches = DEFAULT_SWATCHES,
  grain,
  defaultGrain = 30,
  onGrainChange,
  className,
  style,
}: ArcColorPickerProps) {
  const controlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const current = controlled ? value ?? defaultValue : internal;

  const grainControlled = grain !== undefined;
  const [internalGrain, setInternalGrain] = useState(defaultGrain);
  const intensity = grainControlled ? grain ?? defaultGrain : internalGrain;

  const [hue, setHue] = useState(220);
  const [opacity, setOpacity] = useState(100);
  const sliderRef = useRef<HTMLDivElement>(null);
  const noiseId = useId();

  function update(color: string) {
    if (!controlled) setInternal(color);
    onChange?.(color);
  }

  function updateGrain(next: number) {
    if (!grainControlled) setInternalGrain(next);
    onGrainChange?.(next);
    vibrate();
  }

  function moveSlider(clientX: number, clientY: number) {
    const rect = sliderRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    setHue(Math.round(x * 360));
    setOpacity(Math.round((1 - y) * 100));
    vibrate();
  }

  useEffect(() => {
    update(`hsla(${hue}, 100%, 50%, ${opacity / 100})`);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só a mudança de hue/opacity deve recalcular a cor
  }, [hue, opacity]);

  return (
    <div
      style={style}
      className={cn(
        "w-[22rem] space-y-(--spacing-xl) rounded-(--radius-2xl) border border-rule bg-raised/90 p-(--spacing-2xl) backdrop-blur-xl",
        className
      )}
    >
      {/* preview */}
      <div className="flex justify-center">
        <div className="relative size-16 overflow-hidden rounded-(--radius-pill) border-(length:--border-width-thin) border-rule shadow-xl">
          <div className="size-full opacity-50" style={{ background: current }} />
          {/* textura de grão literal branco/preto — precisa ser visível em qualquer tema, sem token equivalente */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-overlay"
            style={{ opacity: intensity / 100 }}
          >
            <filter id={noiseId}>
              <feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter={`url(#${noiseId})`} />
          </svg>
        </div>
      </div>

      {/* slider 2-eixos: matiz (x) × opacidade (y) */}
      <div
        ref={sliderRef}
        role="slider"
        tabIndex={0}
        aria-label="Matiz e opacidade"
        aria-valuetext={`Matiz ${hue}, opacidade ${opacity}%`}
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={hue}
        className="relative h-48 cursor-crosshair overflow-hidden rounded-(--radius-md) border-(length:--border-width-thin) border-rule"
        onMouseDown={(e) => {
          moveSlider(e.clientX, e.clientY);
          const onMove = (ev: MouseEvent) => moveSlider(ev.clientX, ev.clientY);
          const onUp = () => {
            document.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseup", onUp);
          };
          document.addEventListener("mousemove", onMove);
          document.addEventListener("mouseup", onUp);
        }}
        onTouchStart={(e) => {
          const t = e.touches[0];
          if (t) moveSlider(t.clientX, t.clientY);
        }}
        onTouchMove={(e) => {
          const t = e.touches[0];
          if (t) moveSlider(t.clientX, t.clientY);
        }}
        onKeyDown={(e) => {
          const step = 5;
          if (e.key === "ArrowLeft") setHue((h) => Math.max(0, h - step));
          else if (e.key === "ArrowRight") setHue((h) => Math.min(360, h + step));
          else if (e.key === "ArrowUp") setOpacity((o) => Math.min(100, o + step));
          else if (e.key === "ArrowDown") setOpacity((o) => Math.max(0, o - step));
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, oklch(90% 0.10 0), oklch(90% 0.10 60), oklch(90% 0.10 120), oklch(90% 0.10 180), oklch(90% 0.10 240), oklch(90% 0.10 300), oklch(90% 0.10 360))",
            maskImage: "linear-gradient(to bottom, white, transparent)",
          }}
        />
        {/* padrão de pontos via CSS puro (substitui DotsPattern, ainda não portado) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(var(--ks-rule) 1px, transparent 1px)",
            backgroundSize: "8px 8px",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-(--radius-pill) border-(length:--border-width-base) border-foreground shadow-lg"
          style={{ left: `${(hue / 360) * 100}%`, top: `${100 - opacity}%` }}
        />
      </div>

      {/* swatches */}
      <div className="flex w-full justify-evenly gap-(--spacing-sm)">
        {swatches.map((swatch) => (
          <button
            key={swatch.value}
            type="button"
            onClick={() => {
              update(swatch.value);
              vibrate();
            }}
            aria-label={`Selecionar cor ${swatch.value}`}
            aria-pressed={current === swatch.value}
            className={cn(
              "size-8 rounded-(--radius-pill) transition-transform hover:scale-110",
              current === swatch.value
                ? "border-(length:--border-width-base) border-foreground shadow-lg"
                : "border border-transparent"
            )}
            style={{ background: swatch.value }}
          />
        ))}
      </div>

      {/* grão */}
      <div className="relative flex h-(--spacing-2xl) items-center">
        <svg aria-hidden="true" viewBox="0 0 200 20" className="h-(--spacing-xl) w-full">
          <path
            d="M0 10 Q 20 20, 40 10 T 80 10 T 120 10 T 160 10 T 200 10"
            fill="none"
            stroke="var(--ks-rule)"
            strokeWidth="2"
          />
        </svg>
        <input
          type="range"
          min={0}
          max={100}
          value={intensity}
          aria-label="Intensidade do grão"
          onChange={(e) => updateGrain(Number(e.target.value))}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 h-(--spacing-2xl) w-(--spacing-xl) -translate-y-1/2 rounded-(--radius-pill) border-(length:--border-width-base) border-rule bg-raised shadow-lg transition-[left]"
          style={{ left: `calc(${intensity}% - 0.75rem)` }}
        />
      </div>
    </div>
  );
}
