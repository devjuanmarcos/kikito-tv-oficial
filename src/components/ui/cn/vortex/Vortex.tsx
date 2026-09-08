"use client";
/**
 * Vortex — campo de partículas guiadas por ruído simplex 3D, com brilho
 * (glow) via composição de canvas. Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "backgrounds" — mecanismo (simplex noise + trilhas hue-rotativas)
 * diferente de `ParticleField`/`BalloonBackground`, nenhuma sobreposição
 * real. `simplex-noise` já é dependência do projeto, nenhuma nova.
 *
 * Achado real (mesmo padrão de `shooting-stars`/`stars-background` nesta
 * leva): a origem usa `window.innerWidth`/`innerHeight` pro tamanho do
 * canvas — só funciona certo em viewport cheia. Trocado por
 * `ResizeObserver` no próprio container, container-relative de verdade.
 *
 * Cor por partícula (`hsla(hue,...)`) é matematicamente derivada de
 * `baseHue` (prop numérica, não token) — mesma categoria de exceção já
 * documentada em `ParticleField`: canvas 2D não aceita CSS var em
 * `strokeStyle`, e o hue variando é o efeito em si, não UI chrome.
 * `backgroundColor` (default `#000000`) é prop livre, igual a outros
 * componentes desta leva que expõem cor de fundo configurável.
 */
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { createNoise3D } from "simplex-noise";

import { cn } from "@/lib/utils";

import type { VortexProps } from "./vortex.types";

const PARTICLE_PROP_COUNT = 9;
const BASE_TTL = 50;
const RANGE_TTL = 150;
const NOISE_STEPS = 3;
const X_OFF = 0.00125;
const Y_OFF = 0.00125;
const Z_OFF = 0.0005;
const RANGE_HUE = 100;
const TAU = 2 * Math.PI;

const rand = (n: number) => n * Math.random();
const randRange = (n: number) => n - rand(2 * n);
const fadeInOut = (t: number, m: number) => {
  const hm = 0.5 * m;
  return Math.abs(((t + hm) % m) - hm) / hm;
};
const lerp = (n1: number, n2: number, speed: number) => (1 - speed) * n1 + speed * n2;

export function Vortex({
  children,
  className,
  containerClassName,
  particleCount = 700,
  rangeY = 100,
  baseHue = 220,
  baseSpeed = 0,
  rangeSpeed = 1.5,
  baseRadius = 1,
  rangeRadius = 2,
  backgroundColor = "#000000",
}: VortexProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const animationFrameId = useRef<number>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !wrapper || !ctx) return;

    const particlePropsLength = particleCount * PARTICLE_PROP_COUNT;
    let particleProps = new Float32Array(particlePropsLength);
    let center: [number, number] = [0, 0];
    let tick = 0;
    const noise3D = createNoise3D();

    function resize() {
      if (!canvas) return;
      const rect = wrapper!.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      center = [0.5 * canvas.width, 0.5 * canvas.height];
    }

    function initParticle(i: number) {
      if (!canvas) return;
      const x = rand(canvas.width);
      const y = center[1] + randRange(rangeY);
      const vx = 0;
      const vy = 0;
      const life = 0;
      const ttl = BASE_TTL + rand(RANGE_TTL);
      const speed = baseSpeed + rand(rangeSpeed);
      const radius = baseRadius + rand(rangeRadius);
      const hue = baseHue + rand(RANGE_HUE);
      particleProps.set([x, y, vx, vy, life, ttl, speed, radius, hue], i);
    }

    function initParticles() {
      tick = 0;
      particleProps = new Float32Array(particlePropsLength);
      for (let i = 0; i < particlePropsLength; i += PARTICLE_PROP_COUNT) initParticle(i);
    }

    function checkBounds(x: number, y: number) {
      return !canvas || x > canvas.width || x < 0 || y > canvas.height || y < 0;
    }

    function drawParticle(
      x: number,
      y: number,
      x2: number,
      y2: number,
      life: number,
      ttl: number,
      radius: number,
      hue: number
    ) {
      ctx!.save();
      ctx!.lineCap = "round";
      ctx!.lineWidth = radius;
      ctx!.strokeStyle = `hsla(${hue},100%,60%,${fadeInOut(life, ttl)})`;
      ctx!.beginPath();
      ctx!.moveTo(x, y);
      ctx!.lineTo(x2, y2);
      ctx!.stroke();
      ctx!.closePath();
      ctx!.restore();
    }

    function updateParticle(i: number) {
      const i2 = 1 + i,
        i3 = 2 + i,
        i4 = 3 + i,
        i5 = 4 + i,
        i6 = 5 + i,
        i7 = 6 + i,
        i8 = 7 + i,
        i9 = 8 + i;

      const x = particleProps[i];
      const y = particleProps[i2];
      const n = noise3D(x * X_OFF, y * Y_OFF, tick * Z_OFF) * NOISE_STEPS * TAU;
      const vx = lerp(particleProps[i3], Math.cos(n), 0.5);
      const vy = lerp(particleProps[i4], Math.sin(n), 0.5);
      const life = particleProps[i5];
      const ttl = particleProps[i6];
      const speed = particleProps[i7];
      const x2 = x + vx * speed;
      const y2 = y + vy * speed;
      const radius = particleProps[i8];
      const hue = particleProps[i9];

      drawParticle(x, y, x2, y2, life, ttl, radius, hue);

      particleProps[i] = x2;
      particleProps[i2] = y2;
      particleProps[i3] = vx;
      particleProps[i4] = vy;
      particleProps[i5] = life + 1;

      if (checkBounds(x, y) || life > ttl) initParticle(i);
    }

    function renderGlow() {
      if (!canvas) return;
      ctx!.save();
      ctx!.filter = "blur(8px) brightness(200%)";
      ctx!.globalCompositeOperation = "lighter";
      ctx!.drawImage(canvas, 0, 0);
      ctx!.restore();

      ctx!.save();
      ctx!.filter = "blur(4px) brightness(200%)";
      ctx!.globalCompositeOperation = "lighter";
      ctx!.drawImage(canvas, 0, 0);
      ctx!.restore();
    }

    function renderToScreen() {
      if (!canvas) return;
      ctx!.save();
      ctx!.globalCompositeOperation = "lighter";
      ctx!.drawImage(canvas, 0, 0);
      ctx!.restore();
    }

    function draw() {
      if (!canvas) return;
      tick++;
      ctx!.clearRect(0, 0, canvas.width, canvas.height);
      ctx!.fillStyle = backgroundColor;
      ctx!.fillRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlePropsLength; i += PARTICLE_PROP_COUNT) updateParticle(i);
      renderGlow();
      renderToScreen();
      animationFrameId.current = requestAnimationFrame(draw);
    }

    resize();
    initParticles();
    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(wrapper);

    return () => {
      ro.disconnect();
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [particleCount, rangeY, baseHue, baseSpeed, rangeSpeed, baseRadius, rangeRadius, backgroundColor]);

  return (
    <div className={cn("relative h-full w-full", containerClassName)}>
      <motion.div
        ref={wrapperRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 z-0 flex h-full w-full items-center justify-center bg-transparent"
      >
        <canvas ref={canvasRef} />
      </motion.div>
      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
}
