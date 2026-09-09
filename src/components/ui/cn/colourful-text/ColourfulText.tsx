"use client";
/**
 * ColourfulText — cada caractere pisca numa cor da paleta, com jitter
 * vertical + pulso de blur; a paleta é reembaralhada num intervalo.
 * Adaptado da Aceternity UI, origem `colourful-text` (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display"; também exposto como `effect="rainbow"` no Super `TextEffect`.
 *
 * Decisão 0: `text-wave` também é per-caractere, mas anima só opacidade em
 * onda — aqui o que varia é cor discreta + jitter. Renderer próprio.
 *
 * Adaptações:
 * - 10 `rgb(...)` livres → 8 accent tokens da marca via `var(--ks-*)`
 *   (patina/kinpaku/violet/rose/danger/success/info/warning). `motion`
 *   não interpola entre `var()` — a troca de cor "snapa" em vez de fazer
 *   tween, aceitável pro efeito (a origem faz tween de rgb; visualmente a
 *   diferença é sutil numa transição de 0.5s).
 * - Fragmento solto (`.map` retornado direto) → embrulhado num `<span>`
 *   com `aria-label` (leitor de tela lê a palavra, não letra a letra).
 * - `style` passthrough no wrapper.
 */
import { motion } from "motion/react";
import { useEffect, useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { ColourfulTextProps } from "./colourful-text.types";

const DEFAULT_COLORS = [
  "var(--ks-patina)",
  "var(--ks-kinpaku)",
  "var(--ks-violet)",
  "var(--ks-rose)",
  "var(--ks-danger)",
  "var(--ks-success)",
  "var(--ks-info)",
  "var(--ks-warning)",
];

export function ColourfulText({
  text,
  className,
  style,
  colors = DEFAULT_COLORS,
  interval = 5000,
}: ColourfulTextProps) {
  const [currentColors, setCurrentColors] = useState(colors);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentColors((prev) => [...prev].sort(() => Math.random() - 0.5));
      setCount((c) => c + 1);
    }, interval);
    return () => clearInterval(id);
  }, [interval]);

  return (
    <span className={cn("font-sans tracking-tight", className)} style={style} aria-label={text}>
      {text.split("").map((char, index) => (
        <motion.span
          key={`${char}-${count}-${index}`}
          aria-hidden
          initial={{ y: 0 }}
          animate={{
            color: currentColors[index % currentColors.length],
            y: [0, -3, 0],
            scale: [1, 1.01, 1],
            filter: ["blur(0px)", "blur(5px)", "blur(0px)"],
            opacity: [1, 0.8, 1],
          }}
          transition={{ duration: MOTION_DURATION.slower, delay: index * 0.05 }}
          className="inline-block whitespace-pre"
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}
