"use client";
/**
 * WobbleCard — card que "cambaleia" seguindo o mouse (translate3d, sem
 * rotação) com um contra-deslocamento sutil do conteúdo interno e uma
 * textura de ruído por cima. Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display" — diferente de `tilt-card` (que rotaciona em X/Y); aqui só
 * translada, dá a sensação de peso/elasticidade.
 *
 * Adaptações:
 * - `bg-indigo-800` (fundo cravado) → `bg-patina` (primary da marca);
 *   sobrescrevível via `containerClassName`.
 * - `url(/noise.webp)` (asset externo em runtime) → SVG `feTurbulence`
 *   embutido como data URI — mesma técnica self-contained de
 *   `noise-background`, zero rede.
 * - `radial-gradient(...rgba(255,255,255,0.5)...)` = reflexo de luz branco
 *   literal, independente do tema (exceção "glare/reflexo" do CLAUDE.md).
 * - `boxShadow` de 5 camadas mantido literal (design específico do
 *   componente, não superfície de UI genérica).
 * - `rounded-2xl` (16px) → `rounded-(--radius-xl)` (20px, degrau da escala
 *   mais próximo). `px-4 py-20 sm:px-10` → `px-(--spacing-xl) py-(--spacing-3xl) sm:px-(--spacing-3xl)`.
 */
import { motion } from "motion/react";
import { useState } from "react";
import type React from "react";

import { cn } from "@/lib/utils";

import type { WobbleCardProps } from "./wobble-card.types";

// Ruído self-contained (mesma técnica de noise-background / dark-gradient-background)
const NOISE_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

export function WobbleCard({ children, containerClassName, className }: WobbleCardProps) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  function handleMouseMove(event: React.MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setMouse({
      x: (event.clientX - (rect.left + rect.width / 2)) / 20,
      y: (event.clientY - (rect.top + rect.height / 2)) / 20,
    });
  }

  return (
    <motion.section
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => {
        setHovering(false);
        setMouse({ x: 0, y: 0 });
      }}
      style={{
        transform: hovering
          ? `translate3d(${mouse.x}px, ${mouse.y}px, 0) scale3d(1, 1, 1)`
          : "translate3d(0px, 0px, 0) scale3d(1, 1, 1)",
        transition: "transform 0.1s ease-out",
      }}
      className={cn("relative mx-auto w-full overflow-hidden rounded-(--radius-xl) bg-patina", containerClassName)}
    >
      <div
        /* reflexo de luz branco literal — independe do tema (exceção glare do CLAUDE.md) */
        className="relative h-full overflow-hidden [background-image:radial-gradient(88%_100%_at_top,rgba(255,255,255,0.5),rgba(255,255,255,0))] sm:mx-0 sm:rounded-(--radius-xl)"
        style={{
          boxShadow:
            "0 10px 32px rgba(34, 42, 53, 0.12), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.05), 0 4px 6px rgba(34, 42, 53, 0.08), 0 24px 108px rgba(47, 48, 55, 0.10)",
        }}
      >
        <motion.div
          style={{
            transform: hovering
              ? `translate3d(${-mouse.x}px, ${-mouse.y}px, 0) scale3d(1.03, 1.03, 1)`
              : "translate3d(0px, 0px, 0) scale3d(1, 1, 1)",
            transition: "transform 0.1s ease-out",
          }}
          className={cn("h-full px-(--spacing-xl) py-(--spacing-3xl) sm:px-(--spacing-3xl)", className)}
        >
          <Noise />
          {children}
        </motion.div>
      </div>
    </motion.section>
  );
}

function Noise() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 h-full w-full scale-[1.2] transform opacity-10 [mask-image:radial-gradient(#fff,transparent,75%)]"
      style={{ backgroundImage: `url("${NOISE_SVG}")`, backgroundSize: "30%" }}
    />
  );
}
