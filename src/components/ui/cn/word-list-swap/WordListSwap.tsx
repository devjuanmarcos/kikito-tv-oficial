"use client";
/**
 * WordListSwap — cicla por uma lista de palavras com entrada/saída em
 * deslocamento vertical (odômetro), staggerizado por caractere/palavra/linha,
 * com API imperativa (`next`/`previous`/`jumpTo`/`reset` via ref). Adaptado
 * de cuicui.day (`other/text-animation/word-list-swap`), MIT. Absorvido por
 * `flip-words` (grupo "display") — mesma ideia de trocar palavra A→B com
 * transição de entrada/saída (não é uma lista rotativa sem transição, o que
 * apontaria pra `morphing-text`); a física e a granularidade do stagger são
 * diferentes o bastante pra virar variante própria em vez de reescrever
 * `FlipWords`.
 *
 * Adaptações:
 * - `texts` → `words` (consistente com `FlipWordsProps`/`MorphingTextProps`
 *   nesta mesma família de componentes).
 * - `rotationInterval` → `rotationIntervalMs` (sufixo `Ms`, convenção já usada
 *   em `EncryptedText`).
 * - `mainClassName` → `className` (convenção de raiz única do resto do CN);
 *   `splitLevelClassName`/`elementLevelClassName` mantidos — dão controle
 *   granular real que não existe em nenhum outro efeito de texto do CN.
 * - Props `initial`/`animate`/`exit`/`transition`/`animatePresenceMode`/
 *   `animatePresenceInitial` (6 knobs de `motion` expostos soltos na origem)
 *   removidas da API pública — mesma decisão já tomada em `FlipWords`, que
 *   não expõe esses knobs. O spring de entrada/saída vira `WORD_SWAP_SPRING`,
 *   uma constante em escopo de módulo (mesmo padrão do `FLIP_SPRING` em
 *   `FlipWords.tsx`): física própria do efeito (odômetro rápido), preservada
 *   1:1 do cuicui.day, fora do par `springGentle`/`springSnappy` do sistema
 *   — não é número mágico solto numa prop, é um preset nomeado e documentado.
 * - Import já normalizado em `motion/react` na origem — sem mudança.
 */
import { AnimatePresence, motion, type Transition } from "motion/react";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useState } from "react";

import { cn } from "@/lib/utils";

import type { WordListSwapProps, WordListSwapRef } from "./word-list-swap.types";

// física própria do efeito (odômetro), preservada do cuicui.day — ver nota acima.
const WORD_SWAP_SPRING: Transition = { type: "spring", stiffness: 300, damping: 25 };

interface WordObject {
  characters: string[];
  needsSpace: boolean;
}

export const WordListSwap = forwardRef<WordListSwapRef, WordListSwapProps>(
  (
    {
      words,
      rotationIntervalMs = 2000,
      staggerDuration = 0,
      staggerFrom = "first",
      loop = true,
      auto = true,
      splitBy = "characters",
      onNext,
      className,
      splitLevelClassName,
      elementLevelClassName,
    },
    ref
  ) => {
    const [currentTextIndex, setCurrentTextIndex] = useState(0);

    const elements = useMemo(() => {
      const currentText = words[currentTextIndex] ?? "";
      if (splitBy === "characters") {
        const parts = currentText.split(" ");
        return parts.map((word, i) => ({ characters: Array.from(word), needsSpace: i !== parts.length - 1 }));
      }
      if (splitBy === "words") {
        return currentText.split(" ");
      }
      return currentText.split("\n");
    }, [words, currentTextIndex, splitBy]);

    const getStaggerDelay = useCallback(
      (index: number, total: number) => {
        if (staggerFrom === "first") return index * staggerDuration;
        if (staggerFrom === "last") return (total - 1 - index) * staggerDuration;
        if (staggerFrom === "center") {
          const center = Math.floor(total / 2);
          return Math.abs(center - index) * staggerDuration;
        }
        if (staggerFrom === "random") {
          const randomIndex = Math.floor(Math.random() * total);
          return Math.abs(randomIndex - index) * staggerDuration;
        }
        return Math.abs(staggerFrom - index) * staggerDuration;
      },
      [staggerFrom, staggerDuration]
    );

    const handleIndexChange = useCallback(
      (newIndex: number) => {
        setCurrentTextIndex(newIndex);
        onNext?.(newIndex);
      },
      [onNext]
    );

    const next = useCallback(() => {
      const nextIndex = currentTextIndex === words.length - 1 ? (loop ? 0 : currentTextIndex) : currentTextIndex + 1;
      if (nextIndex !== currentTextIndex) handleIndexChange(nextIndex);
    }, [currentTextIndex, words.length, loop, handleIndexChange]);

    const previous = useCallback(() => {
      const prevIndex = currentTextIndex === 0 ? (loop ? words.length - 1 : currentTextIndex) : currentTextIndex - 1;
      if (prevIndex !== currentTextIndex) handleIndexChange(prevIndex);
    }, [currentTextIndex, words.length, loop, handleIndexChange]);

    const jumpTo = useCallback(
      (index: number) => {
        const validIndex = Math.max(0, Math.min(index, words.length - 1));
        if (validIndex !== currentTextIndex) handleIndexChange(validIndex);
      },
      [words.length, currentTextIndex, handleIndexChange]
    );

    const reset = useCallback(() => {
      if (currentTextIndex !== 0) handleIndexChange(0);
    }, [currentTextIndex, handleIndexChange]);

    useImperativeHandle(ref, () => ({ next, previous, jumpTo, reset }), [next, previous, jumpTo, reset]);

    useEffect(() => {
      if (!auto) return;
      const intervalId = setInterval(next, rotationIntervalMs);
      return () => clearInterval(intervalId);
    }, [next, rotationIntervalMs, auto]);

    const displayElements: WordObject[] =
      splitBy === "characters"
        ? (elements as WordObject[])
        : (elements as string[]).map((el, i) => ({
            characters: [el],
            needsSpace: i !== (elements as string[]).length - 1,
          }));

    const totalChars = displayElements.reduce((sum, word) => sum + word.characters.length, 0);

    return (
      <motion.span
        className={cn("inline-flex flex-wrap whitespace-pre-wrap", className)}
        layout
        transition={WORD_SWAP_SPRING}
      >
        <span className="sr-only">{words[currentTextIndex]}</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={currentTextIndex}
            className={cn("flex flex-wrap", splitBy === "lines" && "w-full flex-col")}
            layout
            aria-hidden="true"
          >
            {displayElements.map((wordObj, wordIndex, array) => {
              const previousCharsCount = array.slice(0, wordIndex).reduce((sum, w) => sum + w.characters.length, 0);
              return (
                <span
                  key={`${wordIndex}-${wordObj.characters.join("")}`}
                  className={cn("inline-flex", splitLevelClassName)}
                >
                  {wordObj.characters.map((char, charIndex) => (
                    <motion.span
                      key={`${charIndex}-${char}`}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: "-120%", opacity: 0 }}
                      transition={{
                        ...WORD_SWAP_SPRING,
                        delay: getStaggerDelay(previousCharsCount + charIndex, totalChars),
                      }}
                      className={cn("inline-block", elementLevelClassName)}
                    >
                      {char}
                    </motion.span>
                  ))}
                  {wordObj.needsSpace && <span className="whitespace-pre"> </span>}
                </span>
              );
            })}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    );
  }
);

WordListSwap.displayName = "WordListSwap";
