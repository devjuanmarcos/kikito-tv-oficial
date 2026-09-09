"use client";
/**
 * Lens — lupa que amplia o conteúdo sob o cursor (ou numa posição fixa),
 * recortada por uma `mask-image` radial. Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display".
 *
 * Adaptações:
 * - `React.FC` → `export function` (convenção CN).
 * - `rounded-lg` → `rounded-(--radius-md)`.
 * - Comentário de código morto (`// const [isHovering…`) removido.
 * - `WebkitMaskImage` mantido junto de `maskImage` (Safari) — já vinha na
 *   origem. Sem cor: o efeito é puramente óptico.
 */
import { AnimatePresence, motion } from "motion/react";
import type React from "react";
import { useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";

import type { LensProps } from "./lens.types";

export function Lens({
  children,
  zoomFactor = 1.5,
  lensSize = 170,
  isStatic = false,
  position = { x: 200, y: 150 },
  hovering,
  setHovering,
}: LensProps) {
  const [localHovering, setLocalHovering] = useState(false);
  const isHovering = hovering ?? localHovering;
  const setIsHovering = setHovering ?? setLocalHovering;
  const [mouse, setMouse] = useState({ x: 100, y: 100 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  const p = isStatic ? position : mouse;
  const maskImage = `radial-gradient(circle ${lensSize / 2}px at ${p.x}px ${p.y}px, black 100%, transparent 100%)`;

  const magnifier = (
    <motion.div
      initial={{ opacity: 0, scale: 0.58 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: MOTION_DURATION.slow, ease: "easeOut" }}
      className="absolute inset-0 z-50 overflow-hidden"
      style={{ maskImage, WebkitMaskImage: maskImage, transformOrigin: `${p.x}px ${p.y}px` }}
    >
      <div
        className="absolute inset-0"
        style={{ transform: `scale(${zoomFactor})`, transformOrigin: `${p.x}px ${p.y}px` }}
      >
        {children}
      </div>
    </motion.div>
  );

  return (
    <div
      className="relative z-20 overflow-hidden rounded-(--radius-md)"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onMouseMove={handleMouseMove}
    >
      {children}
      {isStatic ? magnifier : <AnimatePresence>{isHovering && magnifier}</AnimatePresence>}
    </div>
  );
}
