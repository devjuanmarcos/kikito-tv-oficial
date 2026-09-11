"use client";
/**
 * ModulInspiredToc — TOC que escaneia os headings (h1-h6) de um container via
 * DOM (em vez de receber uma lista `items` estática, como o `TableOfContents`
 * base) e destaca a seção ativa com uma barra animada que acompanha o range
 * contíguo de headings visíveis. Adaptado de cuicui.day
 * (application-ui/table-of-contents/modul-inspired), MIT.
 *
 * Adaptações:
 * - `ShinyGradientSkeletonHorizontal` (componente da origem, não portado
 *   ainda) -> `Skeleton` já existente no cn/ (`shape="rounded"`).
 * - `next/link` -> `<a href="#id">` (componente de biblioteca publicável,
 *   sem depender do router do Next).
 * - `bg-white dark:bg-neutral-800` -> `bg-canvas` (superfície semântica).
 * - `text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-100`
 *   -> `text-muted hover:text-foreground`.
 * - `bg-blue-500` (barra ativa) -> `bg-patina`.
 * - `before:bg-neutral-400/10` (hover highlight) -> `before:bg-graphite`.
 * - `text-sm` cru -> `.body-callout`; `{ duration: 0.3, ease: "easeOut" }`
 *   solto -> preset `transitionSlow` de `@/lib/motion`.
 */
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

import { Skeleton } from "@/components/ui/cn/skeleton/Skeleton";
import { transitionSlow } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { ModulInspiredTocProps } from "./modul-inspired-toc.types";

interface Heading {
  id: string;
  text: string;
  level: number;
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[!@#$%^&*(),.?":{}|<>]/g, "");
}

export function ModulInspiredToc({ idOfParentContainer, maxDepth = 3, className, style }: ModulInspiredTocProps) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeIds, setActiveIds] = useState<string[]>([]);
  const [barTop, setBarTop] = useState(0);
  const [barBottom, setBarBottom] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const barId = useId();

  useEffect(() => {
    if (typeof document === "undefined") return;
    const content = document.getElementById(idOfParentContainer);
    if (!content) return;

    const elements = Array.from(content.querySelectorAll("h1, h2, h3, h4, h5, h6"));
    const found: Heading[] = elements.map((el) => {
      if (!el.id) el.id = slugify(el.textContent ?? "");
      return { id: el.id, text: el.textContent ?? "", level: Number.parseInt(el.tagName.slice(1), 10) };
    });
    setHeadings(found);

    const observer = new IntersectionObserver(
      (entries) => {
        setActiveIds((prev) => {
          const next = [...prev];
          for (const entry of entries) {
            const idx = next.indexOf(entry.target.id);
            if (entry.isIntersecting) {
              if (idx === -1) {
                next.push(entry.target.id);
                next.sort((a, b) => found.findIndex((h) => h.id === a) - found.findIndex((h) => h.id === b));
              }
            } else if (idx !== -1) {
              next.splice(idx, 1);
            }
          }
          return next;
        });
      },
      { root: null, rootMargin: "-10px", threshold: [1] }
    );
    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [idOfParentContainer]);

  useEffect(() => {
    const first = activeIds[0];
    const last = activeIds[activeIds.length - 1];
    if (!(first && last) || !listRef.current) return;
    const firstEl = document.getElementById(`${first}-toc-item`);
    const lastEl = document.getElementById(`${last}-toc-item`);
    if (!(firstEl && lastEl)) return;
    const listRect = listRef.current.getBoundingClientRect();
    setBarTop(firstEl.getBoundingClientRect().top - listRect.top);
    setBarBottom(lastEl.getBoundingClientRect().bottom - listRect.top);
  }, [activeIds]);

  const filtered = headings.filter((h) => h.level <= maxDepth);
  const hasActive = activeIds.length > 0;

  if (headings.length === 0) return <Skeleton shape="rounded" height="8rem" className="w-full" />;

  return (
    <nav style={style} className={cn("bg-canvas", className)} aria-label="Table of contents">
      <ol ref={listRef} className="relative overflow-hidden">
        {filtered.map((heading) => {
          const isActive = activeIds.includes(heading.id);
          return (
            <li
              key={heading.id}
              id={`${heading.id}-toc-item`}
              className="group relative px-(--spacing-3xs) text-muted hover:text-foreground"
            >
              <a
                href={`#${heading.id}`}
                style={{ marginLeft: `${(heading.level - 1) * 0.5}rem` }}
                className={cn(
                  "relative z-10 block transform-gpu py-(--spacing-xs) pr-(--spacing-lg) pl-(--spacing-2xs) body-callout leading-4 tracking-tight transition-all",
                  "before:absolute before:inset-0 before:scale-x-75 before:scale-y-50 before:transform-gpu before:rounded-(--radius-md) before:bg-graphite before:opacity-0 before:transition-all before:duration-300",
                  "group-hover:translate-x-0.5 group-hover:before:scale-100 group-hover:before:opacity-100",
                  (heading.level === 1 || heading.level === 2) && "font-semibold",
                  isActive && "text-foreground"
                )}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
        <AnimatePresence>
          {hasActive && (
            <motion.div
              key={barId}
              layout
              layoutId="modul-inspired-toc-active-bar"
              initial={{ opacity: 0, y: -100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -100 }}
              transition={transitionSlow}
              className="pointer-events-none absolute w-1 select-none rounded-(--radius-pill) bg-patina"
              style={{ top: barTop, bottom: `calc(100% - ${barBottom}px)` }}
            />
          )}
        </AnimatePresence>
      </ol>
    </nav>
  );
}
