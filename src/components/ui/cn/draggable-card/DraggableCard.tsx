"use client";
/**
 * DraggableCard — card que se arrasta livremente pela área, com rotação
 * 3D proporcional ao movimento do mouse, mola no soltar e um "arremesso"
 * proporcional à velocidade (`useVelocity` + `animate`). Adaptado da
 * Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`).
 * Componente novo, grupo "display" — `draggable` (layout) do CN é
 * reordenar lista via dnd; `swipe-card` é pilha estilo Tinder; este é um
 * brinquedo de física livre.
 *
 * Adaptações:
 * - `bg-neutral-100 dark:bg-neutral-900` → `bg-raised` (token reativo; o
 *   bloco `dark:` some).
 * - Overlay de brilho `bg-white` mantido literal (reflexo de luz,
 *   independe do tema — exceção "glare/reflexo" do CLAUDE.md); é opacado
 *   por `glareOpacity` derivado do drag.
 * - `rounded-md` → `rounded-(--radius-md)`; `p-6` → `p-(--spacing-xl)`.
 * - `window.innerWidth/Height` para as constraints MANTIDO — é o ponto do
 *   componente (arremessar o card pela tela); já guardado com
 *   `typeof window`.
 * - Springs/velocity/animate preservados 1:1 — é a física do efeito.
 */
import {
  animate,
  motion,
  useAnimationControls,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { DraggableCardBodyProps, DraggableCardContainerProps } from "./draggable-card.types";

const springConfig = { stiffness: 100, damping: 20, mass: 0.5 };

export function DraggableCardContainer({ children, className }: DraggableCardContainerProps) {
  return <div className={cn("[perspective:3000px]", className)}>{children}</div>;
}

export function DraggableCardBody({ className, children }: DraggableCardBodyProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const [constraints, setConstraints] = useState({ top: 0, left: 0, right: 0, bottom: 0 });

  const velocityX = useVelocity(mouseX);
  const velocityY = useVelocity(mouseY);

  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [25, -25]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-25, 25]), springConfig);
  const opacity = useSpring(useTransform(mouseX, [-300, 0, 300], [0.8, 1, 0.8]), springConfig);
  const glareOpacity = useSpring(useTransform(mouseX, [-300, 0, 300], [0.2, 0, 0.2]), springConfig);

  useEffect(() => {
    const update = () => {
      if (typeof window === "undefined") return;
      setConstraints({
        top: -window.innerHeight / 2,
        left: -window.innerWidth / 2,
        right: window.innerWidth / 2,
        bottom: window.innerHeight / 2,
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect() ?? { width: 0, height: 0, left: 0, top: 0 };
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  }

  return (
    <motion.div
      ref={cardRef}
      drag
      dragConstraints={constraints}
      onDragStart={() => {
        document.body.style.cursor = "grabbing";
      }}
      onDragEnd={(_event, info) => {
        document.body.style.cursor = "default";
        controls.start({ rotateX: 0, rotateY: 0, transition: { type: "spring", ...springConfig } });

        const vX = velocityX.get();
        const vY = velocityY.get();
        const magnitude = Math.sqrt(vX * vX + vY * vY);
        const bounce = Math.min(0.8, magnitude / 1000);
        const throwConfig = {
          duration: 0.8,
          ease: [0.2, 0, 0, 1] as const,
          bounce,
          type: "spring" as const,
          stiffness: 50,
          damping: 15,
          mass: 0.8,
        };

        animate(info.point.x, info.point.x + vX * 0.3, throwConfig);
        animate(info.point.y, info.point.y + vY * 0.3, throwConfig);
      }}
      style={{ rotateX, rotateY, opacity, willChange: "transform" }}
      animate={controls}
      whileHover={{ scale: 1.02 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
      className={cn(
        "transform-3d relative min-h-96 w-80 overflow-hidden rounded-(--radius-md) bg-raised p-(--spacing-xl) shadow-2xl",
        className
      )}
    >
      {children}
      {/* reflexo de luz branco literal — exceção "glare" do CLAUDE.md */}
      <motion.div
        style={{ opacity: glareOpacity }}
        className="pointer-events-none absolute inset-0 bg-white select-none"
      />
    </motion.div>
  );
}
