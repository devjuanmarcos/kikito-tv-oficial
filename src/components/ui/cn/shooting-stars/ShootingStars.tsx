"use client";
/**
 * ShootingStars — estrela cadente cruzando o container em ângulos
 * aleatórios, com cauda em gradiente. Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "backgrounds" — costuma compor sobre `stars-background`.
 *
 * Achado real: a origem usa `window.innerWidth`/`window.innerHeight` pros
 * limites de nascimento/morte da estrela — só funciona certo se o
 * componente ocupar a tela inteira. Trocado por `ResizeObserver` no
 * próprio `<svg>` (mesmo padrão de `stars-background`/`ParticleField`),
 * container-relative de verdade — funciona em qualquer tamanho de seção.
 * Cores (`starColor`/`trailColor`, gradiente SVG) mantidas literais —
 * é um efeito de "cor livre" configurável por prop, não intent semântico.
 */
import { useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { ShootingStarsProps } from "./shooting-stars.types";

interface Star {
  id: number;
  x: number;
  y: number;
  angle: number;
  scale: number;
  speed: number;
  distance: number;
}

function randomStartPoint(width: number, height: number) {
  const side = Math.floor(Math.random() * 4);
  const offsetX = Math.random() * width;
  const offsetY = Math.random() * height;
  switch (side) {
    case 0:
      return { x: offsetX, y: 0, angle: 45 };
    case 1:
      return { x: width, y: offsetY, angle: 135 };
    case 2:
      return { x: offsetX, y: height, angle: 225 };
    default:
      return { x: 0, y: offsetY, angle: 315 };
  }
}

export function ShootingStars({
  minSpeed = 10,
  maxSpeed = 30,
  minDelay = 1200,
  maxDelay = 4200,
  starColor = "#9E00FF",
  trailColor = "#2EB9DF",
  starWidth = 10,
  starHeight = 1,
  className,
}: ShootingStarsProps) {
  const gradientId = `ks-shooting-star-gradient-${useId().replace(/:/g, "")}`;
  const [star, setStar] = useState<Star | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const sizeRef = useRef({ width: 0, height: 0 });

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      sizeRef.current = { width: rect.width, height: rect.height };
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    const createStar = () => {
      const { width, height } = sizeRef.current;
      const { x, y, angle } = randomStartPoint(width, height);
      setStar({
        id: Date.now(),
        x,
        y,
        angle,
        scale: 1,
        speed: Math.random() * (maxSpeed - minSpeed) + minSpeed,
        distance: 0,
      });
      const delay = Math.random() * (maxDelay - minDelay) + minDelay;
      timeoutId = setTimeout(createStar, delay);
    };
    createStar();
    return () => clearTimeout(timeoutId);
  }, [minSpeed, maxSpeed, minDelay, maxDelay]);

  useEffect(() => {
    const moveStar = () => {
      setStar((prev) => {
        if (!prev) return null;
        const { width, height } = sizeRef.current;
        const newX = prev.x + prev.speed * Math.cos((prev.angle * Math.PI) / 180);
        const newY = prev.y + prev.speed * Math.sin((prev.angle * Math.PI) / 180);
        const newDistance = prev.distance + prev.speed;
        if (newX < -20 || newX > width + 20 || newY < -20 || newY > height + 20) return null;
        return { ...prev, x: newX, y: newY, distance: newDistance, scale: 1 + newDistance / 100 };
      });
    };
    const raf = requestAnimationFrame(moveStar);
    return () => cancelAnimationFrame(raf);
  }, [star]);

  return (
    <svg ref={svgRef} className={cn("absolute inset-0 h-full w-full", className)}>
      {star && (
        <rect
          x={star.x}
          y={star.y}
          width={starWidth * star.scale}
          height={starHeight}
          fill={`url(#${gradientId})`}
          transform={`rotate(${star.angle}, ${star.x + (starWidth * star.scale) / 2}, ${star.y + starHeight / 2})`}
        />
      )}
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: trailColor, stopOpacity: 0 }} />
          <stop offset="100%" style={{ stopColor: starColor, stopOpacity: 1 }} />
        </linearGradient>
      </defs>
    </svg>
  );
}
