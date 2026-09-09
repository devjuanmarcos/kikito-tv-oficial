"use client";
/**
 * ParallaxScroll — grid de 3 colunas de imagens que transladam em ritmos
 * diferentes conforme rola. Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display".
 *
 * Adaptações:
 * - `rounded-lg` → `rounded-(--radius-md)`.
 * - `<img alt="thumbnail">` → prop `imageAlt` (default `""`, decorativa).
 * - `!m-0 !p-0` (redundante) e `gap-10` na classe da `<img>` (sem efeito)
 *   removidos. `ref<any>` → `HTMLDivElement`. `ref` duplicado na origem
 *   (no wrapper e no grid) → só no wrapper.
 * - `<img>` mantido (galeria) com `eslint-disable` documentado.
 */
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { cn } from "@/lib/utils";

import type { ParallaxScrollProps } from "./parallax-scroll.types";

export function ParallaxScroll({ images, imageAlt = "", className }: ParallaxScrollProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: gridRef, offset: ["start start", "end start"] });

  const translateFirst = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const translateSecond = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const translateThird = useTransform(scrollYProgress, [0, 1], [0, -200]);

  const third = Math.ceil(images.length / 3);
  const cols = [
    { part: images.slice(0, third), y: translateFirst },
    { part: images.slice(third, 2 * third), y: translateSecond },
    { part: images.slice(2 * third), y: translateThird },
  ];

  return (
    <div className={cn("h-[40rem] w-full items-start overflow-y-auto", className)} ref={gridRef}>
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-10 px-10 py-40 md:grid-cols-2 lg:grid-cols-3">
        {cols.map((col, ci) => (
          <div className="grid gap-10" key={`col-${ci}`}>
            {col.part.map((src, idx) => (
              <motion.div style={{ y: col.y }} key={`col-${ci}-${idx}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={imageAlt}
                  className="h-80 w-full rounded-(--radius-md) object-cover object-left-top"
                  height="400"
                  width="400"
                />
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
