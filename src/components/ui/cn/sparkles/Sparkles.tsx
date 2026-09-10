"use client";
/**
 * SparklesCore — campo de partículas "brilho" configurável, movido pelo
 * motor `@tsparticles` (config declarativa: densidade, velocidade de
 * twinkle, tamanho min/max, cor). Adaptado da Aceternity UI, origem
 * `sparkles` (ver `docs/component-import/aceternity-heavy/PLAN.md`).
 * Componente novo, grupo "backgrounds".
 *
 * Decisão 0: coexiste com `particle-field` do CN — este é `@tsparticles`
 * de verdade (presets de física/twinkle da lib, API declarativa); o
 * `particle-field` é motor de canvas 2D próprio. APIs e ajustes finos
 * diferentes, os dois ficam.
 *
 * Adaptações:
 * - `background` default `#0d47a1` → `"transparent"` (compõe sobre a
 *   superfície do consumidor).
 * - `particleColor` default `#ffffff` → resolve `--ks-foreground` em
 *   runtime (tsparticles não lê CSS var); fallback `#ffffff` documentado.
 * - Fade-in do campo `{ duration: 1 }` → const `FIELD_FADE_IN` (acima do
 *   teto de `--ks-motion-*`, aparição ambiente, timing de origem 1:1).
 * - `id` do container sanitizado (`useId` traz `:` que quebra seletor).
 * - O objeto `options` do tsparticles é config funcional da lib (inclui
 *   `#000`/`#fff` em features DESLIGADAS — `shadow`/`links`) — não são
 *   tokens de UI, ficam como a lib espera.
 */
import type { Container } from "@tsparticles/engine";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { motion, useAnimation } from "motion/react";
import { useEffect, useId, useState } from "react";

import { cn } from "@/lib/utils";

import type { SparklesProps } from "./sparkles.types";

// aparição do campo — 1s, timing de origem (Aceternity) 1:1; acima do teto de
// --ks-motion-* (0.5s), é fade-in ambiente do fundo, não micro-interação.
const FIELD_FADE_IN = { opacity: 1, transition: { duration: 1 } };

export function SparklesCore({
  id,
  className,
  background,
  minSize,
  maxSize,
  speed,
  particleColor,
  particleDensity,
}: SparklesProps) {
  const [init, setInit] = useState(false);
  const [themeColor, setThemeColor] = useState("#ffffff");
  const controls = useAnimation();
  const generatedId = useId().replace(/:/g, "");

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  useEffect(() => {
    const v = getComputedStyle(document.documentElement).getPropertyValue("--ks-foreground").trim();
    if (v) setThemeColor(v);
  }, []);

  const particlesLoaded = async (container?: Container) => {
    if (container) controls.start(FIELD_FADE_IN);
  };

  return (
    <motion.div animate={controls} className={cn("opacity-0", className)}>
      {init && (
        <Particles
          id={id || `ks-sparkles-${generatedId}`}
          className="h-full w-full"
          particlesLoaded={particlesLoaded}
          options={{
            background: { color: { value: background || "transparent" } },
            fullScreen: { enable: false, zIndex: 1 },
            fpsLimit: 120,
            interactivity: {
              events: {
                onClick: { enable: true, mode: "push" },
                onHover: { enable: false, mode: "repulse" },
                resize: { enable: true, delay: 0.5 },
              },
              modes: {
                push: { quantity: 4 },
                repulse: { distance: 200, duration: 0.4 },
              },
            },
            particles: {
              bounce: {
                horizontal: { value: 1 },
                vertical: { value: 1 },
              },
              collisions: {
                absorb: { speed: 2 },
                bounce: {
                  horizontal: { value: 1 },
                  vertical: { value: 1 },
                },
                enable: false,
                maxSpeed: 50,
                mode: "bounce",
                overlap: { enable: true, retries: 0 },
              },
              color: {
                value: particleColor || themeColor,
                animation: {
                  h: { count: 0, enable: false, speed: 1, decay: 0, delay: 0, sync: true, offset: 0 },
                  s: { count: 0, enable: false, speed: 1, decay: 0, delay: 0, sync: true, offset: 0 },
                  l: { count: 0, enable: false, speed: 1, decay: 0, delay: 0, sync: true, offset: 0 },
                },
              },
              move: {
                angle: { offset: 0, value: 90 },
                attract: { distance: 200, enable: false, rotate: { x: 3000, y: 3000 } },
                center: { x: 50, y: 50, mode: "percent", radius: 0 },
                decay: 0,
                distance: {},
                direction: "none",
                drift: 0,
                enable: true,
                gravity: { acceleration: 9.81, enable: false, inverse: false, maxSpeed: 50 },
                path: { clamp: true, delay: { value: 0 }, enable: false, options: {} },
                outModes: { default: "out" },
                random: false,
                size: false,
                speed: { min: 0.1, max: 1 },
                spin: { acceleration: 0, enable: false },
                straight: false,
                trail: { enable: false, length: 10, fill: {} },
                vibrate: false,
                warp: false,
              },
              number: {
                density: { enable: true, width: 400, height: 400 },
                limit: { mode: "delete", value: 0 },
                value: particleDensity || 120,
              },
              opacity: {
                value: { min: 0.1, max: 1 },
                animation: {
                  count: 0,
                  enable: true,
                  speed: speed || 4,
                  decay: 0,
                  delay: 0,
                  sync: false,
                  mode: "auto",
                  startValue: "random",
                  destroy: "none",
                },
              },
              reduceDuplicates: false,
              shadow: {
                blur: 0,
                // feature DESLIGADA — cor exigida pela shape do options do tsparticles
                color: { value: "#000" },
                enable: false,
                offset: { x: 0, y: 0 },
              },
              shape: { close: true, fill: true, options: {}, type: "circle" },
              size: {
                value: { min: minSize || 1, max: maxSize || 3 },
                animation: {
                  count: 0,
                  enable: false,
                  speed: 5,
                  decay: 0,
                  delay: 0,
                  sync: false,
                  mode: "auto",
                  startValue: "random",
                  destroy: "none",
                },
              },
              stroke: { width: 0 },
              zIndex: { value: 0, opacityRate: 1, sizeRate: 1, velocityRate: 1 },
              life: {
                count: 0,
                delay: { value: 0, sync: false },
                duration: { value: 0, sync: false },
              },
              rotate: {
                value: 0,
                animation: { enable: false, speed: 0, decay: 0, sync: false },
                direction: "clockwise",
                path: false,
              },
              links: {
                blink: false,
                // feature DESLIGADA
                color: { value: "#fff" },
                consent: false,
                distance: 100,
                enable: false,
                frequency: 1,
                opacity: 1,
                shadow: { blur: 5, color: { value: "#000" }, enable: false },
                triangles: { enable: false, frequency: 1 },
                width: 1,
                warp: false,
              },
            },
            detectRetina: true,
          }}
        />
      )}
    </motion.div>
  );
}
