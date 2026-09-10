"use client";
/**
 * ThreeDMarquee — grade de imagens numa perspectiva isométrica
 * (`rotateX(55) rotateZ(-45)`) com 4 colunas rolando em sentidos
 * alternados. Adaptado da Aceternity UI, origem `3d-marquee` (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display".
 *
 * Adaptações:
 * - `GridLineHorizontal`/`GridLineVertical`: `--background: #ffffff`,
 *   `--color: rgba(0,0,0,.2)`, `--color-dark: rgba(255,255,255,.2)` são
 *   linhas de grade decorativas (padrão visual, não superfície de UI) —
 *   mantidas literais (`no token equivalent`, mesma exceção de SVG
 *   decorativo). Funcionam nos dois temas via os dois valores.
 * - `rounded-2xl`/`rounded-lg` → `rounded-(--radius-xl)`/`rounded-(--radius-md)`.
 * - `ring ring-gray-950/5` → `ring-1 ring-rule`.
 * - `<motion.img>` ganha `alt` descritivo.
 * - `React.CSSProperties` cast → `import type React`.
 */
import { motion } from "motion/react";
import type React from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { ThreeDMarqueeProps } from "./three-d-marquee.types";

export function ThreeDMarquee({ images, className }: ThreeDMarqueeProps) {
  const chunkSize = Math.ceil(images.length / 4);
  const chunks = Array.from({ length: 4 }, (_, col) => images.slice(col * chunkSize, col * chunkSize + chunkSize));

  return (
    <div className={cn("mx-auto block h-[600px] overflow-hidden rounded-(--radius-xl) max-sm:h-100", className)}>
      <div className="flex size-full items-center justify-center">
        <div className="size-[1720px] shrink-0 scale-50 sm:scale-75 lg:scale-100">
          <div
            style={{ transform: "rotateX(55deg) rotateY(0deg) rotateZ(-45deg)" }}
            className="transform-3d relative top-96 right-[50%] grid size-full origin-top-left grid-cols-4 gap-8"
          >
            {chunks.map((subarray, colIndex) => (
              <motion.div
                key={`marquee-col-${colIndex}`}
                animate={{ y: colIndex % 2 === 0 ? 100 : -100 }}
                transition={{ duration: colIndex % 2 === 0 ? 10 : 15, repeat: Infinity, repeatType: "reverse" }}
                className="flex flex-col items-start gap-8"
              >
                <GridLineVertical className="-left-4" offset="80px" />
                {subarray.map((image, imageIndex) => (
                  <div className="relative" key={`${colIndex}-${imageIndex}`}>
                    <GridLineHorizontal className="-top-4" offset="20px" />
                    <motion.img
                      whileHover={{ y: -10 }}
                      transition={{ duration: MOTION_DURATION.slow, ease: "easeInOut" }}
                      src={image}
                      alt={`Imagem ${colIndex * chunkSize + imageIndex + 1}`}
                      className="aspect-[970/700] rounded-(--radius-md) object-cover ring-1 ring-rule hover:shadow-2xl"
                      width={970}
                      height={700}
                    />
                  </div>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// linhas de grade decorativas — literais (no token equivalent)
const GRID_VARS = {
  "--background": "#ffffff",
  "--color": "rgba(0, 0, 0, 0.2)",
  "--fade-stop": "90%",
  "--color-dark": "rgba(255, 255, 255, 0.2)",
  maskComposite: "exclude",
} as React.CSSProperties;

function GridLineHorizontal({ className, offset }: { className?: string; offset?: string }) {
  return (
    <div
      style={
        { ...GRID_VARS, "--height": "1px", "--width": "5px", "--offset": offset ?? "200px" } as React.CSSProperties
      }
      className={cn(
        "absolute left-[calc(var(--offset)/2*-1)] z-30 h-[var(--height)] w-[calc(100%+var(--offset))]",
        "bg-[linear-gradient(to_right,var(--color),var(--color)_50%,transparent_0,transparent)]",
        "[background-size:var(--width)_var(--height)]",
        "[mask:linear-gradient(to_left,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_right,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)]",
        "[mask-composite:exclude]",
        "dark:bg-[linear-gradient(to_right,var(--color-dark),var(--color-dark)_50%,transparent_0,transparent)]",
        className
      )}
    />
  );
}

function GridLineVertical({ className, offset }: { className?: string; offset?: string }) {
  return (
    <div
      style={
        { ...GRID_VARS, "--height": "5px", "--width": "1px", "--offset": offset ?? "150px" } as React.CSSProperties
      }
      className={cn(
        "absolute top-[calc(var(--offset)/2*-1)] z-30 h-[calc(100%+var(--offset))] w-[var(--width)]",
        "bg-[linear-gradient(to_bottom,var(--color),var(--color)_50%,transparent_0,transparent)]",
        "[background-size:var(--width)_var(--height)]",
        "[mask:linear-gradient(to_top,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_bottom,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)]",
        "[mask-composite:exclude]",
        "dark:bg-[linear-gradient(to_bottom,var(--color-dark),var(--color-dark)_50%,transparent_0,transparent)]",
        className
      )}
    />
  );
}
