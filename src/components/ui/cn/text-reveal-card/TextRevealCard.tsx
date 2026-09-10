"use client";
/**
 * TextRevealCard — card "escuro" onde passar o mouse (ou arrastar o dedo)
 * varre uma régua vertical que revela um segundo texto por baixo do
 * primeiro, com um campo de estrelas piscando ao fundo. Adaptado da
 * Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`).
 * Componente novo, grupo "display" — o `image-compare` do CN faz wipe
 * entre duas imagens por slider; aqui é wipe entre dois textos guiado
 * pela posição do cursor, com física de rotação na régua e sparkles.
 *
 * Adaptações:
 * - Card SEMPRE ESCURO com cores literais (`#1d1c20` no card e na tampa,
 *   `#323238` no texto coberto, branco no texto revelado, estrelas
 *   brancas). É intencional e necessário pro truque: a tampa que "apaga"
 *   o texto precisa bater EXATO com o fundo do card, e o texto revelado
 *   precisa brilhar claro. Mesma exceção "sempre escuro" já documentada em
 *   `glowing-stars-card`/`terminal-block`. O único acoplamento ao tema
 *   seria quebrar a ilusão.
 * - `twMerge` → `cn` (o util do CN já embrulha `tailwind-merge`); remove a
 *   dependência extra.
 * - `w-[40rem]` fixo → `w-full max-w-2xl` (sobrescrevível via `className`).
 * - `rounded-lg`/`p-8` → `rounded-(--radius-lg)`/`p-(--spacing-2xl)`.
 * - `text-base sm:text-[3rem]` → `text-body-paragraph sm:text-heading-02`
 *   (tokens de tipografia). `text-lg`/`text-sm` do título/descrição →
 *   `text-body-title`/`text-body-caption`.
 * - Handlers `event: any` → tipados. `cardRef … | any` → `HTMLDivElement`.
 */
import { motion } from "motion/react";
import { memo, useEffect, useRef, useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type {
  TextRevealCardDescriptionProps,
  TextRevealCardProps,
  TextRevealCardTitleProps,
} from "./text-reveal-card.types";

export function TextRevealCard({ text, revealText, children, className }: TextRevealCardProps) {
  const [widthPercentage, setWidthPercentage] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const [left, setLeft] = useState(0);
  const [localWidth, setLocalWidth] = useState(0);
  const [isMouseOver, setIsMouseOver] = useState(false);

  useEffect(() => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setLeft(rect.left);
      setLocalWidth(rect.width);
    }
  }, []);

  function setFromClientX(clientX: number) {
    if (!cardRef.current) return;
    setWidthPercentage(((clientX - left) / localWidth) * 100);
  }

  const rotateDeg = (widthPercentage - 50) * 0.1;

  return (
    <div
      onMouseEnter={() => setIsMouseOver(true)}
      onMouseLeave={() => {
        setIsMouseOver(false);
        setWidthPercentage(0);
      }}
      onMouseMove={(e) => setFromClientX(e.clientX)}
      onTouchStart={() => setIsMouseOver(true)}
      onTouchEnd={() => {
        setIsMouseOver(false);
        setWidthPercentage(0);
      }}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (!touch) return;
        e.preventDefault();
        setFromClientX(touch.clientX);
      }}
      ref={cardRef}
      /* always-dark card: literais necessários pra ilusão do reveal */
      className={cn(
        "relative w-full max-w-2xl overflow-hidden rounded-(--radius-lg) border border-white/[0.08] bg-[#1d1c20] p-(--spacing-2xl)",
        className
      )}
    >
      {children}

      <div className="relative flex h-40 items-center overflow-hidden">
        <motion.div
          style={{ width: "100%" }}
          animate={
            isMouseOver
              ? { opacity: widthPercentage > 0 ? 1 : 0, clipPath: `inset(0 ${100 - widthPercentage}% 0 0)` }
              : { clipPath: `inset(0 ${100 - widthPercentage}% 0 0)` }
          }
          transition={isMouseOver ? { duration: 0 } : { duration: MOTION_DURATION.deliberate }}
          className="absolute z-20 bg-[#1d1c20] will-change-transform"
        >
          <p
            style={{ textShadow: "4px 4px 15px rgba(0,0,0,0.5)" }}
            className="bg-gradient-to-b from-white to-neutral-300 bg-clip-text py-10 text-body-paragraph font-bold text-transparent sm:text-heading-02"
          >
            {revealText}
          </p>
        </motion.div>
        <motion.div
          animate={{
            left: `${widthPercentage}%`,
            rotate: `${rotateDeg}deg`,
            opacity: widthPercentage > 0 ? 1 : 0,
          }}
          transition={isMouseOver ? { duration: 0 } : { duration: MOTION_DURATION.deliberate }}
          className="absolute z-50 h-40 w-[8px] bg-gradient-to-b from-transparent via-neutral-800 to-transparent will-change-transform"
        />

        <div className="overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,white,transparent)]">
          <p className="bg-[#323238] bg-clip-text py-10 text-body-paragraph font-bold text-transparent sm:text-heading-02">
            {text}
          </p>
          <MemoizedStars />
        </div>
      </div>
    </div>
  );
}

export function TextRevealCardTitle({ children, className }: TextRevealCardTitleProps) {
  return <h2 className={cn("mb-2 text-body-title text-white", className)}>{children}</h2>;
}

export function TextRevealCardDescription({ children, className }: TextRevealCardDescriptionProps) {
  /* always-dark card: cinza claro literal sobre fundo escuro fixo */
  return <p className={cn("text-body-caption text-[#a9a9a9]", className)}>{children}</p>;
}

const Stars = () => {
  const random = () => Math.random();
  return (
    <div className="absolute inset-0" aria-hidden>
      {[...Array(80)].map((_, i) => (
        <motion.span
          key={`star-${i}`}
          animate={{
            top: `calc(${random() * 100}% + ${random() * 4 - 2}px)`,
            left: `calc(${random() * 100}% + ${random() * 4 - 2}px)`,
            opacity: random(),
            scale: [1, 1.2, 0],
          }}
          transition={{ duration: random() * 10 + 20, repeat: Infinity, ease: "linear" }}
          style={{
            position: "absolute",
            top: `${random() * 100}%`,
            left: `${random() * 100}%`,
            width: "2px",
            height: "2px",
            backgroundColor: "white",
            borderRadius: "50%",
            zIndex: 1,
          }}
          className="inline-block"
        />
      ))}
    </div>
  );
};

const MemoizedStars = memo(Stars);
