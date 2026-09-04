"use client";
/**
 * FollowingPointer — envolve `children` numa área que esconde o cursor real
 * e desenha um cursor customizado (seta + bolha de nome) seguindo o mouse.
 * Adaptado da Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`).
 * Componente novo — mecanismo próprio (`cursor:none` + ponteiro
 * substituto via `motion.div` posicionado por `MotionValue`), nenhum
 * componente CN existente faz isso.
 *
 * Cores: array de hex livres (`#0ea5e9`, `#737373`, ...) -> pares
 * `{ bg, fg }` usando `var(--ks-*)` (accent tokens da marca: patina,
 * kinpaku, violet, rose, danger, success, info). `style=` é necessário
 * aqui porque a cor é sorteada em runtime por instância de ponteiro —
 * Tailwind não gera classe pra valor dinâmico, então usa a variável CSS
 * diretamente (mesmo padrão de exceção documentada em outros componentes
 * desta leva). `bg-neutral-200 text-white` da bolha -> par `bg`/`fg`
 * sorteado, garante contraste correto pra qualquer cor escolhida (os `-fg`
 * de cada accent já são calibrados pra AA sobre o respectivo `bg`).
 */
import { AnimatePresence, motion, type MotionValue, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { FollowingPointerProps } from "./following-pointer.types";

const POINTER_COLORS: { bg: string; fg: string }[] = [
  { bg: "var(--ks-patina)", fg: "var(--ks-patina-fg)" },
  { bg: "var(--ks-kinpaku)", fg: "var(--ks-kinpaku-fg)" },
  { bg: "var(--ks-violet)", fg: "var(--ks-violet-fg)" },
  { bg: "var(--ks-rose)", fg: "var(--ks-rose-fg)" },
  { bg: "var(--ks-danger)", fg: "var(--ks-danger-fg)" },
  { bg: "var(--ks-success)", fg: "var(--ks-success-fg)" },
  { bg: "var(--ks-info)", fg: "var(--ks-info-fg)" },
];

export function FollowingPointer({ children, className, title = "Kikito" }: FollowingPointerProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ref = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const [isInside, setIsInside] = useState(false);

  useEffect(() => {
    if (ref.current) rectRef.current = ref.current.getBoundingClientRect();
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = rectRef.current;
    if (!rect) return;
    x.set(e.clientX - rect.left + window.scrollX);
    y.set(e.clientY - rect.top + window.scrollY);
  }

  return (
    <div
      onMouseEnter={() => setIsInside(true)}
      onMouseLeave={() => setIsInside(false)}
      onMouseMove={handleMouseMove}
      style={{ cursor: "none" }}
      ref={ref}
      className={cn("relative", className)}
    >
      <AnimatePresence>{isInside && <FollowPointer x={x} y={y} title={title} />}</AnimatePresence>
      {children}
    </div>
  );
}

function FollowPointer({ x, y, title }: { x: MotionValue<number>; y: MotionValue<number>; title: React.ReactNode }) {
  const [color] = useState(() => POINTER_COLORS[Math.floor(Math.random() * POINTER_COLORS.length)]);

  return (
    <motion.div
      className="pointer-events-none absolute z-50 h-4 w-4 rounded-full"
      style={{ top: y, left: x }}
      initial={{ scale: 1, opacity: 1 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
    >
      <svg
        style={{ stroke: color.bg, fill: color.bg }}
        strokeWidth="1"
        viewBox="0 0 16 16"
        className="h-6 w-6 -translate-x-[12px] -translate-y-[10px] -rotate-[70deg]"
        height="1em"
        width="1em"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M14.082 2.182a.5.5 0 0 1 .103.557L8.528 15.467a.5.5 0 0 1-.917-.007L5.57 10.694.803 8.652a.5.5 0 0 1-.006-.916l12.728-5.657a.5.5 0 0 1 .556.103z" />
      </svg>
      <motion.div
        style={{ backgroundColor: color.bg, color: color.fg }}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.5, opacity: 0 }}
        className="min-w-max rounded-(--radius-pill) px-(--spacing-sm) py-(--spacing-2xs) text-body-caption whitespace-nowrap"
      >
        {title}
      </motion.div>
    </motion.div>
  );
}
