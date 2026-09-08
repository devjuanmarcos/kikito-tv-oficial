"use client";
/**
 * EncryptedText — texto que "decodifica": começa todo embaralhado e revela
 * caractere a caractere, com os não-revelados trocando de glifo aleatório
 * num intervalo. Dispara uma vez ao entrar na viewport. Adaptado da
 * Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`). Componente
 * novo, grupo "display" — nenhum efeito de texto CN faz scramble/decode.
 *
 * Adaptações:
 * - `role="text"` (não-padrão, só Safari) removido → `aria-label` no
 *   wrapper + spans internos `aria-hidden` (leitor de tela lê o texto
 *   final, não a sopa de letrinhas).
 * - `React.FC` → `export function` (convenção CN).
 * - Sem cor hardcoded: as cores vêm de `encryptedClassName`/
 *   `revealedClassName` do consumidor (default: herda `currentColor`).
 * - `style` adicionado como passthrough, igual aos demais componentes de
 *   texto CN.
 */
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { EncryptedTextProps } from "./encrypted-text.types";

const DEFAULT_CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}[];:,.<>/?";

function randomChar(charset: string): string {
  return charset.charAt(Math.floor(Math.random() * charset.length));
}

function gibberish(original: string, charset: string): string {
  let out = "";
  for (const ch of original) out += ch === " " ? " " : randomChar(charset);
  return out;
}

export function EncryptedText({
  text,
  className,
  style,
  revealDelayMs = 50,
  charset = DEFAULT_CHARSET,
  flipDelayMs = 50,
  encryptedClassName,
  revealedClassName,
}: EncryptedTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  const [revealCount, setRevealCount] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef(0);
  const lastFlipRef = useRef(0);
  const scrambleRef = useRef<string[]>(text ? gibberish(text, charset).split("") : []);

  useEffect(() => {
    if (!isInView) return;

    scrambleRef.current = gibberish(text ?? "", charset).split("");
    startRef.current = performance.now();
    lastFlipRef.current = startRef.current;
    setRevealCount(0);

    let cancelled = false;

    const update = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startRef.current;
      const total = text.length;
      const revealed = Math.min(total, Math.floor(elapsed / Math.max(1, revealDelayMs)));
      setRevealCount(revealed);

      if (revealed >= total) return;

      if (now - lastFlipRef.current >= Math.max(0, flipDelayMs)) {
        for (let i = revealed; i < total; i += 1) {
          scrambleRef.current[i] = text[i] === " " ? " " : randomChar(charset);
        }
        lastFlipRef.current = now;
      }
      rafRef.current = requestAnimationFrame(update);
    };

    rafRef.current = requestAnimationFrame(update);
    return () => {
      cancelled = true;
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isInView, text, revealDelayMs, charset, flipDelayMs]);

  if (!text) return null;

  return (
    <motion.span ref={ref} className={cn(className)} style={style} aria-label={text}>
      {text.split("").map((char, index) => {
        const isRevealed = index < revealCount;
        const displayChar = isRevealed ? char : char === " " ? " " : scrambleRef.current[index] ?? randomChar(charset);
        return (
          <span key={index} aria-hidden className={cn(isRevealed ? revealedClassName : encryptedClassName)}>
            {displayChar}
          </span>
        );
      })}
    </motion.span>
  );
}
