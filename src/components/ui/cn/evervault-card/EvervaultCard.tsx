"use client";
/**
 * EvervaultCard — card com uma matriz de caracteres aleatórios que só
 * aparece (via máscara radial) sob o cursor, sobre um gradiente de marca.
 * Adaptado da Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`).
 * Componente novo, grupo "display" — parente do `encrypted-text` (Batch
 * 03) mas como efeito de fundo de card, não de texto em fluxo.
 *
 * Adaptações:
 * - Gradiente revelado `from-green-500 to-blue-700` → `from-patina
 *   to-violet` (mesma dupla multi-tom de marca já usada nos Batches 02/03).
 * - Círculo central `bg-white/80 dark:bg-black/80` → `bg-canvas/80`
 *   (token reativo; o bloco `dark:` some). Texto `dark:text-white
 *   text-black` → `text-foreground`.
 * - `text-4xl` → `text-heading-02`; `text-xs` → `text-body-caption`.
 * - `rounded-3xl`/`rounded-2xl` → `rounded-(--radius-2xl)`.
 * - Tipos `any` de `onMouseMove`/`CardPattern` → tipados.
 * - `generateRandomString(1500)` a cada `mousemove` mantido (é o efeito de
 *   "cripto vivo" da origem); os caracteres ficam `aria-hidden`.
 */
import { motion, useMotionTemplate, useMotionValue, type MotionValue } from "motion/react";
import { useEffect, useState } from "react";
import type React from "react";

import { cn } from "@/lib/utils";

import type { EvervaultCardProps } from "./evervault-card.types";

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function generateRandomString(length: number) {
  let out = "";
  for (let i = 0; i < length; i += 1) out += CHARSET.charAt(Math.floor(Math.random() * CHARSET.length));
  return out;
}

export function EvervaultCard({ text, className }: EvervaultCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [randomString, setRandomString] = useState("");

  useEffect(() => {
    setRandomString(generateRandomString(1500));
  }, []);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    setRandomString(generateRandomString(1500));
  }

  return (
    <div
      className={cn(
        "relative flex aspect-square h-full w-full items-center justify-center bg-transparent p-0.5",
        className
      )}
    >
      <div
        onMouseMove={onMouseMove}
        className="group/card relative flex h-full w-full items-center justify-center overflow-hidden rounded-(--radius-2xl) bg-transparent"
      >
        <CardPattern mouseX={mouseX} mouseY={mouseY} randomString={randomString} />
        <div className="relative z-10 flex items-center justify-center">
          <div className="relative flex h-44 w-44 items-center justify-center rounded-full text-heading-02 font-bold">
            <div className="absolute h-full w-full rounded-full bg-canvas/80 blur-sm" />
            <span className="z-20 text-foreground">{text}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardPattern({
  mouseX,
  mouseY,
  randomString,
}: {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  randomString: string;
}) {
  const maskImage = useMotionTemplate`radial-gradient(250px at ${mouseX}px ${mouseY}px, white, transparent)`;
  const style = { maskImage, WebkitMaskImage: maskImage };

  return (
    <div className="pointer-events-none" aria-hidden>
      <div className="absolute inset-0 rounded-(--radius-2xl) [mask-image:linear-gradient(white,transparent)] group-hover/card:opacity-50" />
      <motion.div
        className="absolute inset-0 rounded-(--radius-2xl) bg-gradient-to-r from-patina to-violet opacity-0 backdrop-blur-xl transition duration-500 group-hover/card:opacity-100"
        style={style}
      />
      <motion.div
        className="absolute inset-0 rounded-(--radius-2xl) opacity-0 mix-blend-overlay group-hover/card:opacity-100"
        style={style}
      >
        <p className="absolute inset-x-0 h-full font-mono text-body-caption font-bold break-words whitespace-pre-wrap text-foreground transition duration-500">
          {randomString}
        </p>
      </motion.div>
    </div>
  );
}

export function Icon({ className, ...rest }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      {...rest}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
}
