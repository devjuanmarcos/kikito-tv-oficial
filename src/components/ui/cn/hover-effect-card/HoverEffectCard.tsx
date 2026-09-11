"use client";
/**
 * HoverEffectCard — card que gira em 3D (rotateX/rotateY) conforme a posição
 * do mouse dentro dele, via CSS puro (grade invisível de trackers + seletor
 * `:hover ~`), sem JS de mousemove. Variante de `card-hover-effect`
 * (mesmo grupo conceitual "efeito de hover em card"), embora o mecanismo
 * seja outro: `CardHoverEffect` é um destaque que MIGRA entre irmãos de um
 * grid (`layoutId` do motion); este aqui é um tilt 3D de um único card,
 * 100% CSS. Adaptado de cuicui.day (common-ui/cards/hover-effect-card), MIT
 * (badge original "no-js" — mecanismo mantido, só a técnica de id único
 * mudou, ver abaixo).
 *
 * Adaptações:
 * - `id="cuicui-card"` fixo → `useId()`: o original quebra com múltiplas
 *   instâncias na mesma página (todos os cards reagiriam ao hover de
 *   qualquer um deles, já que ids duplicados só o primeiro é válido em CSS
 *   selector matching real, mas o comportamento fica indefinido). Cada
 *   instância agora gera seu próprio id e suas próprias regras `:hover ~`.
 * - `transition-all duration-150` → `transition-[transform] duration-150`
 *   (só a propriedade que de fato anima); 150ms bate exato com
 *   `--ks-motion-fast`.
 * - `cn` de `@/cuicui/utils/cn` → `@/lib/utils`.
 */
import { useId } from "react";

import { cn } from "@/lib/utils";

import type { HoverEffectCardProps } from "./hover-effect-card.types";

function getTilt(row: number, col: number, rows: number, columns: number, maxX: number, maxY: number) {
  const xRotation = maxX - (row / (rows - 1)) * 2 * maxX;
  const yRotation = -maxY + (col / (columns - 1)) * 2 * maxY;
  return `rotateX(${xRotation.toFixed(2)}deg) rotateY(${yRotation.toFixed(2)}deg)`;
}

export function HoverEffectCard({
  columns = 5,
  rows = 5,
  maxXRotation = 10,
  maxYRotation = 10,
  children,
  className,
  containerClassName,
}: HoverEffectCardProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const cardId = `ks-hec-${rawId}`;

  const gridTemplateAreas = Array.from(
    { length: rows },
    (_, rowIndex) =>
      `"${Array.from({ length: columns }, (_, colIndex) => `tr-${rowIndex * columns + colIndex + 1}`).join(" ")}"`
  ).join(" ");

  const hoverRules = Array.from({ length: rows * columns }, (_, i) => {
    const row = Math.floor(i / columns);
    const col = i % columns;
    return `.${cardId}-tr-${i + 1}:hover ~ #${cardId} { transform: ${getTilt(row, col, rows, columns, maxXRotation, maxYRotation)}; }`;
  }).join("\n");

  return (
    <div className={cn("relative", containerClassName)}>
      <style>{hoverRules}</style>
      <div
        aria-hidden="true"
        className="group absolute inset-0 z-10 grid gap-0"
        style={{
          perspective: "1000px",
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
          gridTemplateAreas,
        }}
      >
        {Array.from({ length: columns * rows }, (_, i) => (
          <div
            key={`${cardId}-tr-${i + 1}`}
            aria-hidden="true"
            className={`${cardId}-tr-${i + 1} absolute inset-0 z-50 select-none`}
            style={{ gridArea: `tr-${i + 1}` }}
          />
        ))}
        <div
          id={cardId}
          className={cn("group absolute inset-0 z-20 transition-[transform] duration-150 ease-in-out", className)}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
