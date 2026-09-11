"use client";
/**
 * ScrambleHover — texto embaralhado que revela ao passar o mouse (e volta a
 * embaralhar ao sair), em vez de decodificar uma vez ao entrar na viewport.
 * Adaptado de cuicui.day (`other/text-animation/scramble-hover`), MIT.
 * Absorvido por `encrypted-text` (grupo "display") — mesmo mecanismo de
 * "sopa de letrinhas" revelando o texto real, mas o gatilho (hover contínuo
 * vs. viewport uma-vez-só) é diferente o bastante pra virar variante própria
 * em vez de reescrever `EncryptedText`.
 *
 * Adaptações:
 * - `NodeJS.Timeout` (tipo Node, ambíguo num projeto com libs DOM+node) →
 *   `ReturnType<typeof setInterval>`, mesmo padrão já usado em
 *   `Button.tsx`/`CardStack.tsx`.
 * - `useState(new Set())` sem setter (mutação direta de estado) → `useRef`,
 *   mais correto pra um valor mutável fora do ciclo de render do React.
 * - `<span className="sr-only">{displayText}</span>` + `aria-hidden` nos
 *   glifos → `aria-label={text}` no wrapper (leitor de tela sempre lê o
 *   texto final, nunca o embaralhado) — mesmo padrão de `EncryptedText`.
 * - `className` deixou de ser reaplicado em cada glifo revelado (a origem
 *   duplicava a classe do wrapper em cada `<span>`); herda por CSS normal,
 *   só `scrambledClassName` é aplicado por glifo (nos ainda embaralhados).
 * - Import já normalizado em `motion/react` na origem — sem mudança. Não usa
 *   `transition`/spring do `motion` (só `onHoverStart`/`onHoverEnd`), então
 *   não há número mágico de animação a tokenizar aqui.
 */
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { ScrambleHoverProps } from "./scramble-hover.types";

const DEFAULT_CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+";

export function ScrambleHover({
  text,
  className,
  style,
  scrambledClassName,
  scrambleSpeedMs = 50,
  maxIterations = 10,
  sequential = false,
  revealDirection = "start",
  useOriginalCharsOnly = false,
  characters = DEFAULT_CHARACTERS,
}: ScrambleHoverProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isHovering, setIsHovering] = useState(false);
  const [isScrambling, setIsScrambling] = useState(false);
  const revealedIndices = useRef<Set<number>>(new Set());

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    let currentIteration = 0;

    const getNextIndexFromStart = () => revealedIndices.current.size;
    const getNextIndexFromEnd = () => text.length - 1 - revealedIndices.current.size;
    const getNextIndexFromCenter = () => {
      const middle = Math.floor(text.length / 2);
      const offset = Math.floor(revealedIndices.current.size / 2);
      const nextIndex = revealedIndices.current.size % 2 === 0 ? middle + offset : middle - offset - 1;
      if (nextIndex >= 0 && nextIndex < text.length && !revealedIndices.current.has(nextIndex)) {
        return nextIndex;
      }
      for (let i = 0; i < text.length; i += 1) {
        if (!revealedIndices.current.has(i)) return i;
      }
      return 0;
    };
    const getNextIndex = () => {
      switch (revealDirection) {
        case "end":
          return getNextIndexFromEnd();
        case "center":
          return getNextIndexFromCenter();
        default:
          return getNextIndexFromStart();
      }
    };

    const availableChars = useOriginalCharsOnly
      ? Array.from(new Set(text.split(""))).filter((char) => char !== " ")
      : characters.split("");

    const shuffleText = () => {
      if (useOriginalCharsOnly) {
        const positions = text.split("").map((char, i) => ({
          char,
          isSpace: char === " ",
          index: i,
          isRevealed: revealedIndices.current.has(i),
        }));
        const nonSpaceChars = positions.filter((p) => !(p.isSpace || p.isRevealed)).map((p) => p.char);
        for (let i = nonSpaceChars.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [nonSpaceChars[i], nonSpaceChars[j]] = [nonSpaceChars[j], nonSpaceChars[i]];
        }
        let charIndex = 0;
        return positions
          .map((p) => {
            if (p.isSpace) return " ";
            if (p.isRevealed) return text[p.index];
            const next = nonSpaceChars[charIndex];
            charIndex += 1;
            return next;
          })
          .join("");
      }
      return text
        .split("")
        .map((char, i) => {
          if (char === " ") return " ";
          if (revealedIndices.current.has(i)) return char;
          return availableChars[Math.floor(Math.random() * availableChars.length)];
        })
        .join("");
    };

    if (isHovering) {
      setIsScrambling(true);
      interval = setInterval(() => {
        if (sequential) {
          if (revealedIndices.current.size < text.length) {
            revealedIndices.current.add(getNextIndex());
            setDisplayText(shuffleText());
          } else {
            clearInterval(interval);
            setIsScrambling(false);
          }
        } else {
          setDisplayText(shuffleText());
          currentIteration += 1;
          if (currentIteration >= maxIterations) {
            clearInterval(interval);
            setIsScrambling(false);
            setDisplayText(text);
          }
        }
      }, scrambleSpeedMs);
    } else {
      setDisplayText(text);
      revealedIndices.current.clear();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isHovering, text, characters, scrambleSpeedMs, useOriginalCharsOnly, sequential, revealDirection, maxIterations]);

  return (
    <motion.span
      onHoverStart={() => setIsHovering(true)}
      onHoverEnd={() => setIsHovering(false)}
      className={cn("inline-block whitespace-pre-wrap", className)}
      style={style}
      aria-label={text}
    >
      {displayText.split("").map((char, index) => {
        const isRevealed = revealedIndices.current.has(index) || !isScrambling || !isHovering;
        return (
          <span key={`${index}-${char}`} aria-hidden className={isRevealed ? undefined : cn(scrambledClassName)}>
            {char}
          </span>
        );
      })}
    </motion.span>
  );
}
