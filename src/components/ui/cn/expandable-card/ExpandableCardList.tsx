"use client";
/**
 * ExpandableCardList — lista de cards que, ao clicar, expande (morph via
 * `layoutId` compartilhado) pra um card em overlay de tela cheia com
 * conteúdo detalhado. Adaptado da Aceternity UI, item real
 * `expandable-card-demo-standard` (ver
 * `docs/component-import/aceternity/PLAN.md`); depende de
 * `use-outside-click.json` no registry original — replicado aqui como hook
 * local (pequeno demais pra justificar infra de hook compartilhado; mesmo
 * padrão já usado em `terminal-typewriter` com `useInView`/`useKeySound`).
 * Componente novo — nenhum componente CN existente faz morph de layout
 * compartilhado entre item de lista e modal (o `Modal` normal não tem
 * elemento de origem visual conectado à animação de abertura); grupo
 * "overlays".
 *
 * Cores: `bg-white dark:bg-neutral-900` (card expandido) -> `bg-raised`.
 * `text-neutral-700/600 dark:text-neutral-200/400` -> `text-foreground` /
 * `text-muted`. `bg-green-500 text-white` (CTA) -> `bg-patina
 * text-patina-fg` (ação primária de marca). `bg-gray-100 ... text-black`
 * (CTA colapsado) -> `bg-sunken text-foreground`, hover `hover:bg-patina
 * hover:text-patina-fg`. `hover:bg-neutral-50 dark:hover:bg-neutral-800`
 * (linha da lista) -> `hover:bg-graphite`, mesmo padrão já usado por
 * Accordion/Calendar/Collapsible pra hover de linha. Scrim
 * `bg-black/20` -> `bg-black/55`, mesmo valor hardcoded já usado como
 * exceção documentada pelo `Modal` CN (overlay de tela cheia sempre escurece
 * igual, independente do tema).
 */
import { AnimatePresence, motion } from "motion/react";
import type React from "react";
import { useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { ExpandableCardItem, ExpandableCardListProps } from "./expandable-card.types";

// saída quase instantânea do backdrop — 0.05s, timing de origem (Aceternity) 1:1;
// abaixo de `instant` (0.08), calibração própria do efeito (sumir sem chamar atenção).
const SNAP_OUT = { duration: 0.05 } as const;

function useOutsideClick(ref: React.RefObject<HTMLElement | null>, onOutside: () => void) {
  useEffect(() => {
    function handler(event: MouseEvent | TouchEvent) {
      if (!ref.current || ref.current.contains(event.target as Node)) return;
      onOutside();
    }
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- onOutside intencionalmente não rastreado (mesma API do hook original)
  }, [ref]);
}

function CloseIcon() {
  return (
    <motion.svg
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: SNAP_OUT }}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-foreground"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </motion.svg>
  );
}

export function ExpandableCardList({ items, className }: ExpandableCardListProps) {
  const [active, setActive] = useState<ExpandableCardItem | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    document.body.style.overflow = active ? "hidden" : "";
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-10 h-full w-full bg-black/55"
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {active ? (
          <div className="fixed inset-0 z-[100] grid place-items-center p-(--spacing-lg)">
            <motion.button
              key={`button-${active.title}-${id}`}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: SNAP_OUT }}
              className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-raised lg:hidden"
              onClick={() => setActive(null)}
              aria-label="Fechar"
            >
              <CloseIcon />
            </motion.button>
            <motion.div
              layoutId={`card-${active.title}-${id}`}
              ref={ref}
              className="flex h-full w-full max-w-[500px] flex-col overflow-hidden rounded-(--radius-2xl) bg-raised md:h-fit md:max-h-[90%]"
            >
              <motion.div layoutId={`image-${active.title}-${id}`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- componente portável (npx kikitocn add) */}
                <img
                  width={200}
                  height={200}
                  src={active.src}
                  alt={active.title}
                  className="h-80 w-full object-cover object-top"
                />
              </motion.div>
              <div>
                <div className="flex items-start justify-between p-(--spacing-lg)">
                  <div>
                    <motion.h3 layoutId={`title-${active.title}-${id}`} className="body-title-bold text-foreground">
                      {active.title}
                    </motion.h3>
                    <motion.p layoutId={`description-${active.description}-${id}`} className="text-muted">
                      {active.description}
                    </motion.p>
                  </div>
                  {active.ctaText && active.ctaLink && (
                    <motion.a
                      layoutId={`button-${active.title}-${id}`}
                      href={active.ctaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-(--radius-pill) bg-patina px-(--spacing-lg) py-(--spacing-md) text-body-callout font-bold text-patina-fg"
                    >
                      {active.ctaText}
                    </motion.a>
                  )}
                </div>
                <div className="relative px-(--spacing-lg) pt-(--spacing-lg)">
                  <motion.div
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex h-40 flex-col items-start gap-(--spacing-lg) overflow-auto pb-10 text-body-callout text-muted [-ms-overflow-style:none] [-webkit-overflow-scrolling:touch] [mask:linear-gradient(to_bottom,white,white,transparent)] [scrollbar-width:none] md:h-fit"
                  >
                    {typeof active.content === "function" ? active.content() : active.content}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
      <ul className={cn("mx-auto w-full max-w-2xl", className)}>
        {items.map((item) => (
          <motion.li
            layoutId={`card-${item.title}-${id}`}
            key={`card-${item.title}-${id}`}
            onClick={() => setActive(item)}
            className="flex cursor-pointer list-none flex-col items-center justify-between gap-(--spacing-lg) rounded-(--radius-lg) p-(--spacing-lg) hover:bg-graphite md:flex-row"
          >
            <div className="flex flex-col gap-(--spacing-lg) md:flex-row">
              <motion.div layoutId={`image-${item.title}-${id}`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- componente portável (npx kikitocn add) */}
                <img
                  width={100}
                  height={100}
                  src={item.src}
                  alt={item.title}
                  className="h-40 w-40 rounded-(--radius-md) object-cover object-top md:h-14 md:w-14"
                />
              </motion.div>
              <div>
                <motion.h3
                  layoutId={`title-${item.title}-${id}`}
                  className="body-paragraph-medium text-center text-foreground md:text-left"
                >
                  {item.title}
                </motion.h3>
                <motion.p
                  layoutId={`description-${item.description}-${id}`}
                  className="text-center text-muted md:text-left"
                >
                  {item.description}
                </motion.p>
              </div>
            </div>
            {item.ctaText && (
              <motion.button
                layoutId={`button-${item.title}-${id}`}
                className="mt-(--spacing-md) rounded-(--radius-pill) bg-sunken px-(--spacing-lg) py-(--spacing-sm) text-body-callout font-bold text-foreground hover:bg-patina hover:text-patina-fg md:mt-0"
              >
                {item.ctaText}
              </motion.button>
            )}
          </motion.li>
        ))}
      </ul>
    </>
  );
}
