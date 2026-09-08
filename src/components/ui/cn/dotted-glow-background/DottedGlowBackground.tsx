"use client";
/**
 * DottedGlowBackground — grade de pontos que brilham/apagam em fases
 * independentes (onda triangular), com glow no pico de brilho. Adaptado da
 * Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`).
 * Componente novo, grupo "backgrounds". A origem já era bem escrita
 * (container-relative via ResizeObserver, `IntersectionObserver` pra
 * pausar fora de tela, `MutationObserver` pra detectar troca de tema) —
 * poucos ajustes reais necessários.
 *
 * Simplificação real: a origem tinha 8 props de cor (`color`/`darkColor`/
 * `glowColor`/`darkGlowColor`/`colorLightVar`/`colorDarkVar`/
 * `glowColorLightVar`/`glowColorDarkVar`) pra deixar o consumidor apontar
 * pra QUALQUER CSS var própria dele em cada tema. Como nossos tokens
 * (`--ks-text`/`--ks-patina`) já trocam de valor sozinhos entre dark/light,
 * esse sistema inteiro de "nome de var por tema" virou redundante — reduz
 * pra 2 props (`color`/`glowColor`), resolvidas via `getComputedStyle` e
 * recalculadas quando a classe do `<html>` muda (troca de tema).
 */
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { DottedGlowBackgroundProps } from "./dotted-glow-background.types";

// resolve "var(--foo)" -> valor computado real; strings que não são var() passam direto
function resolveColor(el: Element, value: string): string {
  const match = value.match(/^var\((--[\w-]+)\)$/);
  if (!match) return value;
  const resolved = getComputedStyle(el).getPropertyValue(match[1]).trim();
  return resolved || value;
}

export function DottedGlowBackground({
  className,
  gap = 12,
  radius = 2,
  color = "var(--ks-text)",
  glowColor = "var(--ks-patina)",
  opacity = 0.6,
  backgroundOpacity = 0,
  speedMin = 0.4,
  speedMax = 1.3,
  speedScale = 1,
}: DottedGlowBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [resolvedColor, setResolvedColor] = useState(color);
  const [resolvedGlowColor, setResolvedGlowColor] = useState(glowColor);

  useEffect(() => {
    const container = containerRef.current ?? document.documentElement;
    const compute = () => {
      setResolvedColor(resolveColor(container, color));
      setResolvedGlowColor(resolveColor(container, glowColor));
    };
    compute();

    const mo = new MutationObserver(compute);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });
    return () => mo.disconnect();
  }, [color, glowColor]);

  useEffect(() => {
    const el = canvasRef.current;
    const container = containerRef.current;
    const ctx = el?.getContext("2d");
    if (!el || !container || !ctx) return;

    let raf = 0;
    let stopped = false;
    let isVisible = true;
    const dpr = Math.min(Math.max(1, window.devicePixelRatio || 1), 2);

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      el.width = Math.max(1, Math.floor(width * dpr));
      el.height = Math.max(1, Math.floor(height * dpr));
      el.style.width = `${Math.floor(width)}px`;
      el.style.height = `${Math.floor(height)}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    let dots: { x: number; y: number; phase: number; speed: number }[] = [];
    const regenDots = () => {
      dots = [];
      const { width, height } = container.getBoundingClientRect();
      const cols = Math.ceil(width / gap) + 2;
      const rows = Math.ceil(height / gap) + 2;
      const min = Math.min(speedMin, speedMax);
      const max = Math.max(speedMin, speedMax);
      for (let i = -1; i < cols; i++) {
        for (let j = -1; j < rows; j++) {
          const x = i * gap + (j % 2 === 0 ? 0 : gap * 0.5);
          const y = j * gap;
          dots.push({ x, y, phase: Math.random() * Math.PI * 2, speed: min + Math.random() * Math.max(max - min, 0) });
        }
      }
    };
    regenDots();

    const draw = (now: number) => {
      if (stopped) return;
      if (!isVisible) {
        raf = requestAnimationFrame(draw);
        return;
      }
      const { width, height } = container.getBoundingClientRect();

      ctx.clearRect(0, 0, el.width, el.height);
      ctx.globalAlpha = opacity;

      if (backgroundOpacity > 0) {
        const grad = ctx.createRadialGradient(
          width * 0.5,
          height * 0.4,
          Math.min(width, height) * 0.1,
          width * 0.5,
          height * 0.5,
          Math.max(width, height) * 0.7
        );
        grad.addColorStop(0, "rgba(0,0,0,0)");
        grad.addColorStop(1, `rgba(0,0,0,${Math.min(Math.max(backgroundOpacity, 0), 1)})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.save();
      ctx.fillStyle = resolvedColor;
      const time = (now / 1000) * Math.max(speedScale, 0);
      for (const d of dots) {
        const mod = (time * d.speed + d.phase) % 2;
        const lin = mod < 1 ? mod : 2 - mod;
        const a = 0.25 + 0.55 * lin;

        if (a > 0.6) {
          ctx.shadowColor = resolvedGlowColor;
          ctx.shadowBlur = 6 * ((a - 0.6) / 0.4);
        } else {
          ctx.shadowColor = "transparent";
          ctx.shadowBlur = 0;
        }

        ctx.globalAlpha = a * opacity;
        ctx.beginPath();
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      raf = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    raf = requestAnimationFrame(draw);
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      ro.disconnect();
    };
  }, [gap, radius, resolvedColor, resolvedGlowColor, opacity, backgroundOpacity, speedMin, speedMax, speedScale]);

  return (
    <div ref={containerRef} className={cn("absolute inset-0", className)}>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
