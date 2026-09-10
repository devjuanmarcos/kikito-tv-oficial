"use client";
/**
 * TooltipCard — tooltip que SEGUE o cursor dentro do alvo, com detecção de
 * borda da viewport (nunca sai da tela), altura animada por spring e
 * suporte a toque/clique em dispositivos sem hover. Adaptado da Aceternity
 * UI, origem `tooltip-card` (export `Tooltip`, renomeado — colide com o
 * `tooltip` do CN, que é ancorado ao elemento). Ver
 * `docs/component-import/aceternity/PLAN.md`. Componente novo, grupo
 * "overlays".
 *
 * Adaptações:
 * - `bg-white dark:bg-neutral-900`, `ring-black/5 dark:ring-white/5` →
 *   `bg-raised border border-rule` (tokens reativos).
 * - `text-neutral-600 dark:text-neutral-400` → `text-muted`.
 * - `text-sm` → `text-body-callout`. `rounded-md` → `rounded-(--radius-md)`.
 * - `content?: string | React.ReactNode` → `React.ReactNode`. Lógica de
 *   posicionamento/colisão preservada 1:1.
 */
import { AnimatePresence, motion } from "motion/react";
import type React from "react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { TooltipCardProps } from "./tooltip-card.types";

const TOOLTIP_WIDTH = 240; // min-w-[15rem]
// altura do tooltip por spring — física de origem (Aceternity) preservada 1:1.
const HEIGHT_SPRING = { type: "spring" as const, stiffness: 200, damping: 20 };

export function TooltipCard({ content, children, containerClassName }: TooltipCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [height, setHeight] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const contentRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isVisible && contentRef.current) setHeight(contentRef.current.scrollHeight);
  }, [isVisible, content]);

  const calc = (mx: number, my: number) => {
    if (!contentRef.current || !containerRef.current) return { x: mx + 12, y: my + 12 };
    const rect = containerRef.current.getBoundingClientRect();
    const th = contentRef.current.scrollHeight;
    const absX = rect.left + mx;
    const absY = rect.top + my;
    let x = mx + 12;
    let y = my + 12;
    if (absX + 12 + TOOLTIP_WIDTH > window.innerWidth) x = mx - TOOLTIP_WIDTH - 12;
    if (absX + x < 0) x = -rect.left + 12;
    if (absY + 12 + th > window.innerHeight) y = my - th - 12;
    if (absY + y < 0) y = -rect.top + 12;
    return { x, y };
  };

  const update = (mx: number, my: number) => {
    setMouse({ x: mx, y: my });
    setPosition(calc(mx, my));
  };

  const localXY = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const point = "touches" in e ? e.touches[0] : e;
    return { x: (point?.clientX ?? 0) - rect.left, y: (point?.clientY ?? 0) - rect.top };
  };

  const hide = () => {
    setMouse({ x: 0, y: 0 });
    setPosition({ x: 0, y: 0 });
    setIsVisible(false);
  };

  useEffect(() => {
    if (isVisible && contentRef.current) setPosition(calc(mouse.x, mouse.y));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible, height, mouse.x, mouse.y]);

  return (
    // wrapper de posicionamento — o elemento interativo real é `children`; os handlers
    // aqui só rastreiam o cursor/toque pra posicionar o tooltip
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
    <div
      ref={containerRef}
      className={cn("relative inline-block", containerClassName)}
      onMouseEnter={(e) => {
        setIsVisible(true);
        const { x, y } = localXY(e);
        update(x, y);
      }}
      onMouseLeave={hide}
      onMouseMove={(e) => {
        if (!isVisible) return;
        const { x, y } = localXY(e);
        update(x, y);
      }}
      onTouchStart={(e) => {
        const { x, y } = localXY(e);
        update(x, y);
        setIsVisible(true);
      }}
      onTouchEnd={() => setTimeout(hide, 2000)}
      onClick={(e) => {
        if (!window.matchMedia("(hover: none)").matches) return;
        e.preventDefault();
        if (isVisible) hide();
        else {
          const { x, y } = localXY(e);
          update(x, y);
          setIsVisible(true);
        }
      }}
    >
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ height: 0, opacity: 1 }}
            animate={{ height, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={HEIGHT_SPRING}
            className="pointer-events-none absolute z-50 min-w-[15rem] overflow-hidden rounded-(--radius-md) border border-rule bg-raised shadow-sm"
            style={{ top: position.y, left: position.x }}
          >
            <div ref={contentRef} className="p-2 text-body-callout text-muted md:p-4">
              {content}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
