"use client";
/**
 * AnimatedTestimonials — pilha de fotos com rotação aleatória (a ativa vem
 * pra frente) + texto do depoimento revelado palavra a palavra (blur-in)
 * + navegação prev/next. Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display".
 *
 * Adaptações:
 * - `@tabler/icons-react` (2 setas) → SVG inline.
 * - `text-black dark:text-white` → `text-foreground`; `text-gray-500
 *   dark:text-neutral-*` → `text-muted`.
 * - Botões `bg-gray-100 dark:bg-neutral-800` → `bg-raised border border-rule`.
 * - `rounded-3xl` → `rounded-(--radius-2xl)`.
 * - `text-2xl`/`text-sm`/`text-lg` → tokens de tipografia.
 * - `<img>` com `alt` do depoente; `eslint-disable` documentado.
 */
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";

import type { AnimatedTestimonialsProps } from "./animated-testimonials.types";

const Arrow = ({ dir }: { dir: "left" | "right" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    {dir === "left" ? <path d="M19 12H5M5 12l7-7M5 12l7 7" /> : <path d="M5 12h14M14 5l7 7-7 7" />}
  </svg>
);

export function AnimatedTestimonials({ testimonials, autoplay = false }: AnimatedTestimonialsProps) {
  const [active, setActive] = useState(0);
  const next = () => setActive((p) => (p + 1) % testimonials.length);
  const prev = () => setActive((p) => (p - 1 + testimonials.length) % testimonials.length);

  // Rotações da pilha calculadas UMA vez por depoimento (2 valores: estado
  // repouso e estado ativo). `Math.random()` no corpo do render é render
  // impuro — sob StrictMode/concurrent o React descarta e refaz o render, e
  // o `motion` nunca faz commit da animação de entrada (bloco fica preso no
  // `initial`, opacity 0). Fixar aqui resolve.
  const rotations = useMemo(
    () => testimonials.map(() => [Math.floor(Math.random() * 21) - 10, Math.floor(Math.random() * 21) - 10]),
    [testimonials]
  );

  useEffect(() => {
    if (!autoplay) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay]);

  return (
    <div className="mx-auto max-w-sm px-4 py-20 antialiased md:max-w-4xl md:px-8 lg:px-12">
      <div className="relative grid grid-cols-1 gap-20 md:grid-cols-2">
        <div className="relative h-80 w-full">
          <AnimatePresence>
            {testimonials.map((t, index) => (
              <motion.div
                key={t.src}
                initial={{ opacity: 0, scale: 0.9, z: -100, rotate: rotations[index][0] }}
                animate={{
                  opacity: index === active ? 1 : 0.7,
                  scale: index === active ? 1 : 0.95,
                  z: index === active ? 0 : -100,
                  rotate: index === active ? 0 : rotations[index][1],
                  zIndex: index === active ? 40 : testimonials.length + 2 - index,
                  y: index === active ? [0, -80, 0] : 0,
                }}
                exit={{ opacity: 0, scale: 0.9, z: 100, rotate: rotations[index][0] }}
                transition={{ duration: MOTION_DURATION.deliberate, ease: "easeInOut" }}
                className="absolute inset-0 origin-bottom"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.src}
                  alt={t.name}
                  width={500}
                  height={500}
                  draggable={false}
                  className="h-full w-full rounded-(--radius-2xl) object-cover object-center"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex flex-col justify-between py-4">
          {/* AnimatePresence mode="wait": sem um ancestral de presença, o `exit`
              deste bloco era código morto e — com `reducedMotion="user"` global
              no MotionConfig — a animação de entrada não fazia commit (bloco
              preso no `initial`, opacity 0). Com o AnimatePresence próprio a
              troca de depoimento anima de novo. */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: MOTION_DURATION.standard, ease: "easeInOut" }}
            >
              <h3 className="text-heading-05 font-bold text-foreground">{testimonials[active].name}</h3>
              <p className="text-body-callout text-muted">{testimonials[active].designation}</p>
              <motion.p className="mt-8 text-body-title text-muted">
                {testimonials[active].quote.split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ filter: "blur(10px)", opacity: 0, y: 5 }}
                    animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                    transition={{ duration: MOTION_DURATION.standard, ease: "easeInOut", delay: 0.02 * i }}
                    className="inline-block"
                  >
                    {word}&nbsp;
                  </motion.span>
                ))}
              </motion.p>
            </motion.div>
          </AnimatePresence>
          <div className="flex gap-4 pt-12 md:pt-0">
            <button
              type="button"
              aria-label="Anterior"
              onClick={prev}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-rule bg-raised text-foreground"
            >
              <Arrow dir="left" />
            </button>
            <button
              type="button"
              aria-label="Próximo"
              onClick={next}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-rule bg-raised text-foreground"
            >
              <Arrow dir="right" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
