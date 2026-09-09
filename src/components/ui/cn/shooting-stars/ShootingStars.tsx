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
 * Cores (`starColor`/`trailColor`) são prop de "cor livre" configurável;
 * defaults apontam pros tokens de marca (`--ks-violet`/`--ks-info`), o
 * consumidor sobrescreve com o que quiser.
 *
 * Prop `count` (Decisão 0, ver PLAN.md): absorve o componente `meteors` da
 * Aceternity UI em vez de virar um componente novo — `meteors` é a MESMA
 * ideia (estrelas cruzando o container) só que com N simultâneas em vez de
 * uma de cada vez, e a origem implementava isso via `@keyframes` CSS puro
 * (`animate-meteor-effect`, não incluído no Tailwind por padrão — exigiria
 * registrar um keyframe novo). Preferimos reaproveitar o motor
 * RAF/ResizeObserver já existente aqui (mais correto, container-relative
 * de verdade) só permitindo múltiplas estrelas independentes via slots.
 */
import { useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { ShootingStarsProps } from "./shooting-stars.types";

interface Star {
  id: number;
  slot: number;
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
  starColor = "var(--ks-violet)",
  trailColor = "var(--ks-info)",
  starWidth = 10,
  starHeight = 1,
  count = 1,
  className,
}: ShootingStarsProps) {
  const gradientId = `ks-shooting-star-gradient-${useId().replace(/:/g, "")}`;
  const [stars, setStars] = useState<Star[]>([]);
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

  // 1 setTimeout independente por slot -- cada estrela nasce/morre/renasce
  // no seu próprio ritmo, sem sincronizar com as outras (mesmo efeito
  // "chuva" da origem, sem depender de N elementos DOM + keyframe CSS).
  useEffect(() => {
    const timeoutIds: ReturnType<typeof setTimeout>[] = [];
    const slots = Array.from({ length: Math.max(1, count) }, (_, i) => i);

    slots.forEach((slot) => {
      const spawn = () => {
        const { width, height } = sizeRef.current;
        const { x, y, angle } = randomStartPoint(width, height);
        setStars((prev) => [
          ...prev.filter((s) => s.slot !== slot),
          {
            id: Date.now() + slot,
            slot,
            x,
            y,
            angle,
            scale: 1,
            speed: Math.random() * (maxSpeed - minSpeed) + minSpeed,
            distance: 0,
          },
        ]);
        const delay = Math.random() * (maxDelay - minDelay) + minDelay;
        timeoutIds[slot] = setTimeout(spawn, delay);
      };
      // atraso inicial escalonado -- evita todas as estrelas nascerem no mesmo frame
      timeoutIds[slot] = setTimeout(spawn, (slot * (minDelay || 1)) / slots.length);
    });

    return () => timeoutIds.forEach(clearTimeout);
  }, [minSpeed, maxSpeed, minDelay, maxDelay, count]);

  useEffect(() => {
    const moveStars = () => {
      setStars((prev) => {
        const { width, height } = sizeRef.current;
        return prev.flatMap((s) => {
          const newX = s.x + s.speed * Math.cos((s.angle * Math.PI) / 180);
          const newY = s.y + s.speed * Math.sin((s.angle * Math.PI) / 180);
          const newDistance = s.distance + s.speed;
          if (newX < -20 || newX > width + 20 || newY < -20 || newY > height + 20) return [];
          return [{ ...s, x: newX, y: newY, distance: newDistance, scale: 1 + newDistance / 100 }];
        });
      });
    };
    const raf = requestAnimationFrame(moveStars);
    return () => cancelAnimationFrame(raf);
  }, [stars]);

  return (
    <svg ref={svgRef} className={cn("absolute inset-0 h-full w-full", className)}>
      {stars.map((star) => (
        <rect
          key={star.slot}
          x={star.x}
          y={star.y}
          width={starWidth * star.scale}
          height={starHeight}
          fill={`url(#${gradientId})`}
          transform={`rotate(${star.angle}, ${star.x + (starWidth * star.scale) / 2}, ${star.y + starHeight / 2})`}
        />
      ))}
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: trailColor, stopOpacity: 0 }} />
          <stop offset="100%" style={{ stopColor: starColor, stopOpacity: 1 }} />
        </linearGradient>
      </defs>
    </svg>
  );
}
