"use client";
/**
 * InfiniteMovingCards — carrossel de cards de depoimento que rola em loop
 * infinito (a lista é clonada em runtime). Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display" — `marquee-text` do CN é só texto; aqui são cards.
 *
 * Adaptações:
 * - Keyframe `marquee-cards` adicionado a `tailwind.config.ts`
 *   (`translate(-50% - 0.5rem)`, duração/sentido via `--marquee-duration`/
 *   `--marquee-direction`). O `scroll` que já existia tem `translateX`
 *   fixo, incompatível com a lista clonada.
 * - `border-zinc-200 dark:border-zinc-700` → `border-rule`.
 * - `bg-[linear-gradient(#fafafa,#f5f5f5)] dark:bg-[…]` → `bg-raised`.
 * - `text-neutral-800 dark:text-gray-100` → `text-foreground`;
 *   `text-neutral-500 dark:text-gray-400` → `text-muted`.
 * - `rounded-2xl` → `rounded-(--radius-xl)`. `text-sm` → `text-body-callout`.
 * - `div` decorativa vazia (`aria-hidden`, `-z-1`, sem conteúdo) removida.
 */
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { InfiniteMovingCardsProps } from "./infinite-moving-cards.types";

const DURATION = { fast: "20s", normal: "40s", slow: "80s" } as const;

export function InfiniteMovingCards({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: InfiniteMovingCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const scroller = scrollerRef.current;
    if (!container || !scroller || scroller.dataset.cloned === "true") return;

    Array.from(scroller.children).forEach((item) => scroller.appendChild(item.cloneNode(true)));
    scroller.dataset.cloned = "true";
    container.style.setProperty("--marquee-direction", direction === "left" ? "forwards" : "reverse");
    container.style.setProperty("--marquee-duration", DURATION[speed]);
    setStart(true);
  }, [direction, speed]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4",
          start && "animate-marquee-cards",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item) => (
          <li
            key={item.name}
            className="relative w-[350px] max-w-full shrink-0 rounded-(--radius-xl) border border-rule bg-raised px-8 py-6 md:w-[450px]"
          >
            <blockquote>
              <span className="relative z-20 text-body-callout leading-[1.6] font-normal text-foreground">
                {item.quote}
              </span>
              <div className="relative z-20 mt-6 flex flex-row items-center">
                <span className="flex flex-col gap-1">
                  <span className="text-body-callout leading-[1.6] font-normal text-muted">{item.name}</span>
                  <span className="text-body-callout leading-[1.6] font-normal text-muted">{item.title}</span>
                </span>
              </div>
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
}
