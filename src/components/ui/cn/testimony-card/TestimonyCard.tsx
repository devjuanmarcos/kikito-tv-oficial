"use client";
/**
 * TestimonyCard — card de depoimento único (avatar + nome + cargo + citação)
 * que troca a ordem dos blocos (mensagem sobe) no hover via `layout` do
 * motion. Sem carrossel — por isso vira variante de `user-card` (perfil +
 * conteúdo do usuário), não de `animated-testimonials` (especificamente o
 * carrossel com pilha de fotos rotativa). Adaptado de cuicui.day
 * (common-ui/cards/testimony-card), MIT.
 *
 * Adaptações:
 * - `bg-neutral-100 dark:bg-neutral-800` (card) → `bg-raised`;
 *   `bg-neutral-50 dark:bg-neutral-700` (bolha de mensagem) → `bg-base`.
 * - `border-neutral-400/20 border-dashed` → `border-rule border-dashed`.
 * - `rounded-xl` (card) → `rounded-(--radius-lg)`; `rounded-md` (bolha) e
 *   `rounded-lg` (avatar) → `rounded-(--radius-base)` (8px, sem classe
 *   direta pro token `base`, ver CLAUDE.md).
 * - `text-neutral-900 dark:text-neutral-200` / `text-neutral-700
 *   dark:text-neutral-300` → `text-foreground`; `text-neutral-500
 *   dark:text-neutral-400` → `text-faint`.
 * - `text-sm`/`text-xs` → `.body-callout`/`.body-caption` (match exato).
 * - `duration-200` mantido como classe nativa — bate exato com
 *   `--ks-motion-standard` (200ms).
 * - `cn` de `@/cuicui/utils/cn` → `@/lib/utils`; `<img>` com `alt`
 *   (`eslint-disable` documentado, mesmo padrão do `AnimatedTestimonials`).
 */
import { motion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";

import type { TestimonyCardProps } from "./testimony-card.types";

function TestimonyUserInfo({ avatar, name, position }: Pick<TestimonyCardProps, "avatar" | "name" | "position">) {
  return (
    <div className="flex items-center gap-(--spacing-sm)">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={avatar} alt={name} className="h-10 w-10 rounded-(--radius-base) object-cover" />
      <div className="flex flex-col">
        <h6 className="text-body-callout font-semibold text-foreground">{name}</h6>
        <p className="text-body-caption text-faint">{position}</p>
      </div>
    </div>
  );
}

function TestimonyMessage({ message }: { message: string }) {
  return (
    <div className="flex flex-col gap-(--spacing-2xs) rounded-(--radius-base) border border-dashed border-rule bg-base p-(--spacing-md)">
      <p className="text-body-callout leading-5 text-foreground">{message}</p>
    </div>
  );
}

export function TestimonyCard({ avatar, name, position, message, className }: TestimonyCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "flex w-full cursor-pointer gap-(--spacing-sm) rounded-(--radius-lg) bg-raised p-(--spacing-sm) transition-transform duration-200 ease-out hover:scale-[1.02] sm:max-w-sm",
        hovered ? "flex-col-reverse" : "flex-col",
        className
      )}
    >
      <motion.div layout>
        <TestimonyUserInfo avatar={avatar} name={name} position={position} />
      </motion.div>
      <motion.div layout>
        <TestimonyMessage message={message} />
      </motion.div>
    </div>
  );
}
