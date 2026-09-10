"use client";
/**
 * AnimatedTooltip — cluster de avatares sobrepostos; ao passar o mouse
 * sobre um, um tooltip com spring physics aparece (inclina/desliza
 * seguindo a posição X do cursor DENTRO do avatar). Adaptado da
 * Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`).
 * Componente novo — `tooltip`/`avatar-group` não combinam os dois
 * (avatar-group não tem tooltip nenhum; tooltip não segue X do cursor
 * dentro do trigger nem tem essa física de mola).
 *
 * Bolha do tooltip: `bg-black` -> `bg-raised border border-rule`, mesmo
 * par já usado no `Tooltip` CN (era UI chrome hardcoded, não hardware).
 * Borda do avatar: `border-white` -> `border-canvas` (precisa casar com o
 * fundo por trás pra criar o efeito de "recorte" entre avatares
 * sobrepostos, então segue o fundo da página, não um branco fixo).
 * Linhas de destaque (emerald/sky) -> `via-patina`/`via-info`, mesmos
 * tokens de acento da marca em vez de cores livres.
 */
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";

import type { AnimatedTooltipProps } from "./animated-tooltip.types";

// pop de entrada do card — spring de origem (Aceternity) preservado 1:1.
const POP_SPRING = { type: "spring" as const, stiffness: 260, damping: 10 };

export function AnimatedTooltip({ items }: AnimatedTooltipProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const springConfig = { stiffness: 100, damping: 15 };
  const x = useMotionValue(0);
  const animationFrameRef = useRef<number | null>(null);

  const rotate = useSpring(useTransform(x, [-100, 100], [-45, 45]), springConfig);
  const translateX = useSpring(useTransform(x, [-100, 100], [-50, 50]), springConfig);

  function handleMouseMove(event: React.MouseEvent<HTMLImageElement>) {
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    animationFrameRef.current = requestAnimationFrame(() => {
      const halfWidth = (event.target as HTMLImageElement).offsetWidth / 2;
      x.set(event.nativeEvent.offsetX - halfWidth);
    });
  }

  return (
    <>
      {items.map((item) => (
        <div
          className="group relative -mr-4"
          key={item.name}
          onMouseEnter={() => setHoveredIndex(item.id)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === item.id && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.6 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: POP_SPRING }}
                exit={{ opacity: 0, y: 20, scale: 0.6 }}
                style={{ translateX, rotate, whiteSpace: "nowrap" }}
                className="absolute -top-16 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center justify-center rounded-(--radius-md) border border-rule bg-raised px-(--spacing-lg) py-(--spacing-sm) shadow-xl"
              >
                <div className="absolute inset-x-10 -bottom-px z-30 h-px w-[20%] bg-gradient-to-r from-transparent via-patina to-transparent" />
                <div className="absolute -bottom-px left-10 z-30 h-px w-[40%] bg-gradient-to-r from-transparent via-info to-transparent" />
                <div className="relative z-30 text-body-paragraph font-bold text-foreground">{item.name}</div>
                <div className="text-body-caption text-faint">{item.designation}</div>
              </motion.div>
            )}
          </AnimatePresence>
          {/* eslint-disable-next-line @next/next/no-img-element -- componente portável (npx kikitocn add) */}
          <img
            onMouseMove={handleMouseMove}
            height={100}
            width={100}
            src={item.image}
            alt={item.name}
            className="relative !m-0 h-14 w-14 rounded-full border-(length:--border-width-base) border-canvas object-cover object-top !p-0 transition duration-500 group-hover:z-30 group-hover:scale-105"
          />
        </div>
      ))}
    </>
  );
}
