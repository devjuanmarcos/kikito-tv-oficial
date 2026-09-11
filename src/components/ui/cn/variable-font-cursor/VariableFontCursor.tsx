"use client";
/**
 * VariableFontCursor — cada letra interpola seu `font-variation-settings`
 * (ex. peso da fonte variável) conforme a proximidade do cursor, com queda
 * (falloff) linear/exponencial/gaussiana. Adaptado de cuicui.day
 * (`other/font-effects/variable-font-cursor`), MIT. Componente novo, grupo
 * "display" — nenhum efeito de texto do CN reage à posição do cursor via
 * eixo de fonte variável.
 *
 * Adaptações:
 * - `useMouse` já existe portado em `@/hooks/cn/use-mouse` (mesmo hook de
 *   origem cuicui.day) — reusado em vez de duplicado.
 * - `containerRef` era prop obrigatória (consumidor tinha que montar o
 *   próprio ref+elemento) → vira opcional, com um `internalRef` no próprio
 *   wrapper como padrão; só precisa de um `containerRef` externo quando a
 *   zona de proximidade deve ser maior que o texto (ex. a seção inteira).
 * - `fromFontVariationSettings`/`toFontVariationSettings` default trocado de
 *   `"'wght' 400, 'slnt' 0"` → `"'wght' 900"` pra `"'wght' 400"` → `"'wght' 900"`
 *   (sem eixo `slnt`): a fonte variável do projeto (Geist Sans, via
 *   `geist/font/sans` em `src/app/[locale]/layout.tsx`) expõe eixo de peso
 *   mas não de itálico/slant — manter `slnt` no default faria a letra
 *   simplesmente não reagir a essa parte da configuração.
 * - `radiusZoomingZone` → `radiusPx` (nome mais claro do que é: pixels).
 * - Import já normalizado em `motion/react` na origem — sem mudança.
 */
import { motion, useAnimationFrame } from "motion/react";
import { type RefObject, useMemo, useRef } from "react";

import { useMouse } from "@/hooks/cn/use-mouse";
import { cn } from "@/lib/utils";

import type { VariableFontCursorFalloff, VariableFontCursorProps } from "./variable-font-cursor.types";

function calculateDistance(x1: number, y1: number, x2: number, y2: number): number {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

function calculateFalloff(distance: number, radiusPx: number, falloff: VariableFontCursorFalloff): number {
  const normalizedDistance = Math.min(Math.max(1 - distance / radiusPx, 0), 1);
  if (falloff === "exponential") return normalizedDistance ** 2;
  if (falloff === "gaussian") return Math.exp(-((distance / (radiusPx / 2)) ** 2) / 2);
  return normalizedDistance;
}

export function VariableFontCursor({
  children,
  className,
  style,
  fromFontVariationSettings = "'wght' 400",
  toFontVariationSettings = "'wght' 900",
  radiusPx = 50,
  falloff = "linear",
  containerRef,
}: VariableFontCursorProps) {
  const internalRef = useRef<HTMLSpanElement>(null);
  const effectiveContainerRef = (containerRef ?? internalRef) as RefObject<HTMLElement | null>;
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [mousePosition] = useMouse(effectiveContainerRef);

  const parsedSettings = useMemo(() => {
    const parseAxes = (settings: string) =>
      new Map(
        settings
          .split(",")
          .map((s) => s.trim())
          .map((s) => {
            const [name, value] = s.split(" ");
            return [name.replace(/['"]/g, ""), Number.parseFloat(value)] as const;
          })
      );

    const fromSettings = parseAxes(fromFontVariationSettings);
    const toSettings = parseAxes(toFontVariationSettings);

    return Array.from(fromSettings.entries()).map(([axis, fromValue]) => ({
      axis,
      fromValue,
      toValue: toSettings.get(axis) ?? fromValue,
    }));
  }, [fromFontVariationSettings, toFontVariationSettings]);

  useAnimationFrame(() => {
    const container = effectiveContainerRef.current;
    if (!container) return;
    const containerRect = container.getBoundingClientRect();

    for (const letterRef of letterRefs.current) {
      if (!letterRef) continue;
      if (mousePosition.elementX === null || mousePosition.elementY === null) continue;

      const rect = letterRef.getBoundingClientRect();
      const letterCenterX = rect.left + rect.width / 2 - containerRect.left;
      const letterCenterY = rect.top + rect.height / 2 - containerRect.top;
      const distance = calculateDistance(mousePosition.elementX, mousePosition.elementY, letterCenterX, letterCenterY);

      if (distance >= radiusPx) {
        if (letterRef.style.fontVariationSettings !== fromFontVariationSettings) {
          letterRef.style.fontVariationSettings = fromFontVariationSettings;
        }
        continue;
      }

      const falloffValue = calculateFalloff(distance, radiusPx, falloff);
      letterRef.style.fontVariationSettings = parsedSettings
        .map(({ axis, fromValue, toValue }) => `'${axis}' ${fromValue + (toValue - fromValue) * falloffValue}`)
        .join(", ");
    }
  });

  const words = children.split(" ");
  let letterIndex = 0;

  return (
    <span ref={containerRef ? undefined : internalRef} className={cn("inline", className)} style={style}>
      {words.map((word, wordIndex) => (
        <span key={`${wordIndex}-${word}`} className="inline-block whitespace-nowrap">
          {word.split("").map((letter) => {
            const currentLetterIndex = letterIndex;
            letterIndex += 1;
            return (
              <motion.span
                key={currentLetterIndex}
                ref={(el: HTMLSpanElement | null) => {
                  letterRefs.current[currentLetterIndex] = el;
                }}
                className="inline-block"
                aria-hidden="true"
                style={{ fontVariationSettings: fromFontVariationSettings }}
              >
                {letter}
              </motion.span>
            );
          })}
          {wordIndex < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
      <span className="sr-only">{children}</span>
    </span>
  );
}
