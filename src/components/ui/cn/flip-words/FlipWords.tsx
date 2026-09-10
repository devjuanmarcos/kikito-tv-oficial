"use client";
/**
 * FlipWords — cicla por uma lista de palavras com entrada em mola +
 * blur-in por letra e saída em blur/scale/deslocamento. Adaptado da
 * Aceternity UI, origem `flip-words` (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display"; também exposto como `effect="flip"` no Super `TextEffect`.
 *
 * Decisão 0: `morphing-text` já cicla palavras, mas com cross-fade simples
 * — `flip-words` tem coreografia por letra e física de mola distintas.
 * Vira renderer próprio (mesmo padrão de `wave`/`shine` no Super), sem
 * mexer no `morphing-text` existente.
 *
 * Adaptações:
 * - `text-neutral-900 dark:text-neutral-100` → `text-foreground`.
 * - `px-2` cravado → removido (espaçamento fica com o consumidor).
 * - `style` passthrough adicionado.
 *
 * Nota: a raiz é um `motion.div` (igual à origem — o `exit` usa
 * `position:absolute`). Ao compor inline com texto, envolva num `<div>`/
 * `<span>`, nunca num `<p>` (gera hydration error de `<div>` em `<p>`).
 */
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { FlipWordsProps } from "./flip-words.types";

// entrada de cada palavra — spring de origem (Aceternity) preservado 1:1
// (física própria do efeito, fora do par gentle/snappy do sistema).
const FLIP_SPRING = { type: "spring" as const, stiffness: 100, damping: 10 };

export function FlipWords({ words, duration = 3000, className, style }: FlipWordsProps) {
  const [currentWord, setCurrentWord] = useState(words[0]);
  const [isAnimating, setIsAnimating] = useState(false);

  const startAnimation = useCallback(() => {
    const next = words[words.indexOf(currentWord) + 1] ?? words[0];
    setCurrentWord(next);
    setIsAnimating(true);
  }, [currentWord, words]);

  useEffect(() => {
    if (isAnimating) return;
    const id = setTimeout(startAnimation, duration);
    return () => clearTimeout(id);
  }, [isAnimating, duration, startAnimation]);

  return (
    <AnimatePresence onExitComplete={() => setIsAnimating(false)}>
      <motion.div
        key={currentWord}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={FLIP_SPRING}
        exit={{ opacity: 0, y: -40, x: 40, filter: "blur(8px)", scale: 2, position: "absolute" }}
        className={cn("relative z-10 inline-block text-left text-foreground", className)}
        style={style}
      >
        {currentWord.split(" ").map((word, wordIndex) => (
          <motion.span
            key={word + wordIndex}
            initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: wordIndex * 0.3, duration: MOTION_DURATION.slow }}
            className="inline-block whitespace-nowrap"
          >
            {word.split("").map((letter, letterIndex) => (
              <motion.span
                key={word + letterIndex}
                initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: wordIndex * 0.3 + letterIndex * 0.05, duration: MOTION_DURATION.standard }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
            <span className="inline-block">&nbsp;</span>
          </motion.span>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
