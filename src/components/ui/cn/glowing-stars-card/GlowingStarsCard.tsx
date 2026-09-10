"use client";
/**
 * GlowingStarsCard — card sempre-escuro com uma matriz de pontinhos que
 * piscam sozinhos aleatoriamente e brilham todos juntos ao passar o mouse.
 * Adaptado da Aceternity UI, origem `GlowingStarsBackgroundCard` (ver
 * `docs/component-import/aceternity/PLAN.md`). Renomeado sem "Background"
 * pra não confundir com `stars-background` (fundo full-bleed, mecanismo
 * canvas totalmente diferente) — este é um card ilustrativo pequeno, API
 * composta (`GlowingStarsCard`/`GlowingStarsTitle`/`GlowingStarsDescription`).
 * Componente novo, grupo "display".
 *
 * Cores: corpo do card (`linear-gradient(110deg,#333,#222)`, borda, texto
 * `text-white`/`#eaeaea`, dots `#666`/`#fff`) mantidos literais — é um
 * card intencionalmente SEMPRE escuro (a ilustração de estrelas só faz
 * sentido contra fundo escuro), mesma categoria de exceção "hardware
 * sempre escuro" documentada em `terminal-block`/`macbook-scroll`. Glow
 * do brilho `bg-blue-500 shadow-blue-400` -> `bg-info` +
 * `shadow-[..._var(--ks-info)]`, único elemento que troca de cor livre
 * pra token de marca (é o "efeito", não o corpo do hardware).
 */
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { GlowingStarsCardProps, GlowingStarsTextProps } from "./glowing-stars-card.types";

// pulso das estrelas — loop ambiente de 2s, timing de origem (Aceternity) 1:1;
// acima do teto de --ks-motion-* (0.5s), é animação de fundo, não interação.
const STAR_PULSE = { duration: 2, ease: "easeInOut" } as const;

export function GlowingStarsCard({ className, children }: GlowingStarsCardProps) {
  const [mouseEnter, setMouseEnter] = useState(false);

  return (
    <div
      onMouseEnter={() => setMouseEnter(true)}
      onMouseLeave={() => setMouseEnter(false)}
      className={cn(
        "h-full max-h-[20rem] w-full max-w-md rounded-(--radius-xl) border border-white/10 bg-[linear-gradient(110deg,#333_0.6%,#222)] p-(--spacing-lg)",
        className
      )}
    >
      <div className="flex items-center justify-center">
        <GlowingStarsIllustration mouseEnter={mouseEnter} />
      </div>
      <div className="px-(--spacing-sm) pb-(--spacing-2xl)">{children}</div>
    </div>
  );
}

export function GlowingStarsTitle({ className, children }: GlowingStarsTextProps) {
  return <h2 className={cn("heading-05-bold text-[#eaeaea]", className)}>{children}</h2>;
}

export function GlowingStarsDescription({ className, children }: GlowingStarsTextProps) {
  return <p className={cn("max-w-64 body-paragraph text-white", className)}>{children}</p>;
}

function GlowingStarsIllustration({ mouseEnter }: { mouseEnter: boolean }) {
  const starCount = 108;
  const columns = 18;
  const [glowingStars, setGlowingStars] = useState<number[]>([]);
  const highlightedStars = useRef<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      highlightedStars.current = Array.from({ length: 5 }, () => Math.floor(Math.random() * starCount));
      setGlowingStars([...highlightedStars.current]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="h-48 w-full p-(--spacing-2xs)"
      style={{ display: "grid", gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: "1px" }}
    >
      {Array.from({ length: starCount }, (_, starIdx) => {
        const isGlowing = glowingStars.includes(starIdx);
        const delay = (starIdx % 10) * 0.1;
        const staticDelay = starIdx * 0.01;
        return (
          <div key={starIdx} className="relative flex items-center justify-center">
            <Star isGlowing={mouseEnter ? true : isGlowing} delay={mouseEnter ? staticDelay : delay} />
            {mouseEnter && <Glow delay={staticDelay} />}
            <AnimatePresence mode="wait">{isGlowing && <Glow delay={delay} />}</AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

function Star({ isGlowing, delay }: { isGlowing: boolean; delay: number }) {
  return (
    <motion.div
      initial={{ scale: 1 }}
      animate={{ scale: isGlowing ? [1, 1.2, 2.5, 2.2, 1.5] : 1, background: isGlowing ? "#fff" : "#666" }}
      transition={{ ...STAR_PULSE, delay }}
      className="relative z-20 h-px w-px rounded-full bg-[#666]"
    />
  );
}

function Glow({ delay }: { delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ ...STAR_PULSE, delay }}
      className="absolute left-1/2 z-10 h-1 w-1 -translate-x-1/2 rounded-full bg-info shadow-[0_25px_50px_-12px_var(--ks-info)] blur-[1px]"
    />
  );
}
