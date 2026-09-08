"use client";
/**
 * NoiseBackground — card com 3 gradientes radiais flutuando (drift
 * browniano suave) atrás de uma textura de ruído estática. Adaptado da
 * Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`).
 * Componente novo, grupo "backgrounds".
 *
 * Achado real: a origem hotlinka `https://assets.aceternity.com/noise.webp`
 * — dependência de um asset de terceiros em runtime (mesmo problema já
 * corrigido em `dark-gradient-background` nesta base). Substituído pela
 * mesma técnica self-contained: SVG `feTurbulence` embutido como data URI,
 * sem rede nenhuma.
 *
 * Cores: `bg-neutral-200 dark:bg-neutral-800` -> `bg-raised`. Sombra
 * `var(--color-neutral-400/100/950/800)` -> convenção `oklch(0%_0_0/alpha)`
 * já usada em Tooltip/Modal pra shadow. `gradientColors` (3 rgb livres) é
 * prop de cor de "arte generativa" configurável, mesma categoria de
 * `ParticleField`/`Vortex`.
 */
import { motion, useAnimationFrame, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import type React from "react";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import type { NoiseBackgroundProps } from "./noise-background.types";

// Ruído self-contained via SVG filter (feTurbulence) -- mesma técnica de dark-gradient-background,
// substitui o asset externo assets.aceternity.com/noise.webp da origem.
const NOISE_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

function GradientLayer({
  springX,
  springY,
  gradientColor,
  opacity,
  multiplier,
}: {
  springX: MotionValue<number>;
  springY: MotionValue<number>;
  gradientColor: string;
  opacity: number;
  multiplier: number;
}) {
  const x = useTransform(springX, (val) => val * multiplier);
  const y = useTransform(springY, (val) => val * multiplier);
  const background = useMotionTemplate`radial-gradient(circle at ${x}px ${y}px, ${gradientColor} 0%, transparent 50%)`;

  return <motion.div className="absolute inset-0" style={{ opacity, background }} />;
}

export function NoiseBackground({
  children,
  className,
  containerClassName,
  gradientColors = ["rgb(255, 100, 150)", "rgb(100, 150, 255)", "rgb(255, 200, 100)"],
  noiseIntensity = 0.2,
  speed = 0.1,
  backdropBlur = false,
  animating = true,
}: NoiseBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 100, damping: 30 });
  const springY = useSpring(y, { stiffness: 100, damping: 30 });
  const topGradientX = useTransform(springX, (val) => val * 0.1 - 50);

  const velocityRef = useRef({ x: 0, y: 0 });
  const lastDirectionChangeRef = useRef(0);
  const generateRandomVelocityRef = useRef(() => {
    const angle = Math.random() * Math.PI * 2;
    const magnitude = speed * (0.5 + Math.random() * 0.5);
    return { x: Math.cos(angle) * magnitude, y: Math.sin(angle) * magnitude };
  });

  useEffect(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    x.set(rect.width / 2);
    y.set(rect.height / 2);
  }, [x, y]);

  useEffect(() => {
    generateRandomVelocityRef.current = () => {
      const angle = Math.random() * Math.PI * 2;
      const magnitude = speed * (0.5 + Math.random() * 0.5);
      return { x: Math.cos(angle) * magnitude, y: Math.sin(angle) * magnitude };
    };
    velocityRef.current = generateRandomVelocityRef.current();
  }, [speed]);

  useAnimationFrame((time) => {
    if (!animating || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const maxX = rect.width;
    const maxY = rect.height;

    if (time - lastDirectionChangeRef.current > 1500 + Math.random() * 1500) {
      velocityRef.current = generateRandomVelocityRef.current();
      lastDirectionChangeRef.current = time;
    }

    const deltaTime = 16;
    let newX = x.get() + velocityRef.current.x * deltaTime;
    let newY = y.get() + velocityRef.current.y * deltaTime;
    const padding = 20;

    if (newX < padding || newX > maxX - padding || newY < padding || newY > maxY - padding) {
      const angle = Math.random() * Math.PI * 2;
      const magnitude = speed * (0.5 + Math.random() * 0.5);
      velocityRef.current = { x: Math.cos(angle) * magnitude, y: Math.sin(angle) * magnitude };
      lastDirectionChangeRef.current = time;
      newX = Math.max(padding, Math.min(maxX - padding, newX));
      newY = Math.max(padding, Math.min(maxY - padding, newY));
    }

    x.set(newX);
    y.set(newY);
  });

  return (
    <div
      ref={containerRef}
      className={cn(
        "group relative overflow-hidden rounded-(--radius-2xl) bg-raised p-(--spacing-sm) backdrop-blur-sm",
        "shadow-[0px_0.5px_1px_0px_oklch(0%_0_0/0.15)_inset,0px_1px_0px_0px_oklch(100%_0_0/0.4)]",
        "dark:shadow-[0px_1px_0px_0px_oklch(0%_0_0/0.6)_inset,0px_1px_0px_0px_oklch(0%_0_0/0.3)]",
        backdropBlur &&
          "after:absolute after:inset-0 after:h-full after:w-full after:backdrop-blur-lg after:content-['']",
        containerClassName
      )}
      style={{ "--noise-opacity": noiseIntensity } as React.CSSProperties}
    >
      <GradientLayer
        springX={springX}
        springY={springY}
        gradientColor={gradientColors[0]}
        opacity={0.4}
        multiplier={1}
      />
      <GradientLayer
        springX={springX}
        springY={springY}
        gradientColor={gradientColors[1]}
        opacity={0.3}
        multiplier={0.7}
      />
      <GradientLayer
        springX={springX}
        springY={springY}
        gradientColor={gradientColors[2] || gradientColors[0]}
        opacity={0.25}
        multiplier={1.2}
      />

      <motion.div
        className="absolute inset-x-0 top-0 h-1 rounded-t-(--radius-2xl) opacity-80 blur-sm"
        style={{
          background: `linear-gradient(to right, ${gradientColors.join(", ")})`,
          x: animating ? topGradientX : 0,
        }}
      />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="h-full w-full opacity-[var(--noise-opacity)] mix-blend-overlay"
          style={{ backgroundImage: `url("${NOISE_SVG}")` }}
        />
      </div>

      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
}
