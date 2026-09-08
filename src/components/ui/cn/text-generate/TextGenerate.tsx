"use client";
/**
 * TextGenerate — revela um texto palavra a palavra com fade + deblur
 * escalonado, uma vez na montagem. Adaptado da Aceternity UI, origem
 * `text-generate-effect` (ver `docs/component-import/aceternity/PLAN.md`).
 * Componente novo, grupo "display"; também exposto como
 * `effect="generate"` no Super `TextEffect`.
 *
 * Decisão 0: mecanismo (stagger blur-in de 1 disparo) é distinto de
 * `morphing-text` (cross-fade cíclico) e `text-wave` (shimmer contínuo por
 * caractere) — vira renderer próprio, igual aos outros efeitos do Super.
 *
 * Adaptações:
 * - `dark:text-white text-black` → `text-foreground` (token reativo).
 * - `useEffect(…, [scope.current])` (dep instável, não re-dispara certo) →
 *   `useEffect(…, [words, duration, filter])`.
 * - `text-2xl leading-snug tracking-wide` cravado num wrapper interno →
 *   removido; tamanho vem do `className` (default via showcase). O
 *   componente só controla peso e a animação.
 */
import { motion, stagger, useAnimate } from "motion/react";
import { useEffect } from "react";

import { cn } from "@/lib/utils";

import type { TextGenerateProps } from "./text-generate.types";

export function TextGenerate({ words, className, style, filter = true, duration = 0.5 }: TextGenerateProps) {
  const [scope, animate] = useAnimate();
  const wordsArray = words.split(" ");

  useEffect(() => {
    animate("span", { opacity: 1, filter: filter ? "blur(0px)" : "none" }, { duration, delay: stagger(0.2) });
  }, [words, duration, filter, animate]);

  return (
    <div ref={scope} className={cn("font-bold text-foreground", className)} style={style}>
      {wordsArray.map((word, idx) => (
        <motion.span key={word + idx} className="opacity-0" style={{ filter: filter ? "blur(10px)" : "none" }}>
          {word}{" "}
        </motion.span>
      ))}
    </div>
  );
}
