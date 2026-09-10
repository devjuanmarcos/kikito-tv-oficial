"use client";
/**
 * AppleCardsCarousel — carrossel horizontal de cards que, ao clicar,
 * abrem num modal fullscreen (com transição de layout compartilhada via
 * `layoutId`). Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display" — `carousel` do CN são slides simples; aqui é carrossel +
 * galeria expansível.
 *
 * Adaptações:
 * - `@tabler/icons-react` (setas + X) → SVG inline (mesmo padrão de
 *   `macbook-scroll`/`keyboard`).
 * - `next/image` → `<img>` puro (portabilidade — nenhum componente `cn/`
 *   depende de `next/image`).
 * - `@/hooks/use-outside-click` → hook local `useOutsideClick` (mesma
 *   decisão de `expandable-card` no Batch 01 — pequeno demais pra
 *   compartilhar).
 * - Cores: botões `bg-gray-100`/`text-gray-500` → `bg-raised border-rule`/
 *   `text-muted`. Modal `bg-white dark:bg-neutral-900` → `bg-base`. Card
 *   `bg-gray-100 dark:bg-neutral-900` → `bg-raised`. Botão fechar
 *   `bg-black dark:bg-white` + ícone → `bg-foreground` + `text-canvas`.
 *   Textos `text-black dark:text-white` → `text-foreground`. Scrim do
 *   modal `bg-black/80` mantido (scrim de overlay).
 * - Tipografia: `text-2xl md:text-5xl` → `text-heading-04 md:text-heading-01`;
 *   `text-sm md:text-base` → `text-body-callout md:text-body-paragraph`;
 *   `text-xl md:text-3xl` → `text-body-title md:text-heading-03`.
 * - `rounded-3xl` → `rounded-(--radius-2xl)`. `bg-gradient-to-b
 *   from-black/50` sobre a imagem mantido (scrim de legibilidade).
 * - `window.innerWidth` de `isMobile()` guardado com `typeof window`.
 * - `document.body.style.overflow` lock no modal mantido (padrão).
 */
import { AnimatePresence, motion } from "motion/react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type React from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { BlurImageProps, CardProps, CarouselProps } from "./apple-cards-carousel.types";

function useOutsideClick(ref: React.RefObject<HTMLDivElement | null>, callback: () => void) {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) return;
      callback();
    };
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, callback]);
}

const ArrowLeft = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M5 12h14M5 12l4-4M5 12l4 4" />
  </svg>
);
const ArrowRight = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M19 12H5M19 12l-4-4M19 12l-4 4" />
  </svg>
);
const CloseIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

const CarouselContext = createContext<{ onCardClose: (index: number) => void; currentIndex: number }>({
  onCardClose: () => {},
  currentIndex: 0,
});

export function Carousel({ items, initialScroll = 0 }: CarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  function checkScrollability() {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth);
  }

  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = initialScroll;
      checkScrollability();
    }
  }, [initialScroll]);

  const isMobile = () => typeof window !== "undefined" && window.innerWidth < 768;

  function handleCardClose(index: number) {
    if (!carouselRef.current) return;
    const cardWidth = isMobile() ? 230 : 384;
    const gap = isMobile() ? 4 : 8;
    carouselRef.current.scrollTo({ left: (cardWidth + gap) * (index + 1), behavior: "smooth" });
    setCurrentIndex(index);
  }

  return (
    <CarouselContext.Provider value={{ onCardClose: handleCardClose, currentIndex }}>
      <div className="relative w-full">
        <div
          className="flex w-full overflow-x-scroll overscroll-x-auto scroll-smooth py-10 [scrollbar-width:none] md:py-20"
          ref={carouselRef}
          onScroll={checkScrollability}
        >
          <div className="mx-auto flex max-w-7xl flex-row justify-start gap-4 pl-4">
            {items.map((item, index) => (
              <motion.div
                key={`card-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: MOTION_DURATION.slower, delay: 0.2 * index, ease: "easeOut" },
                }}
                className="rounded-(--radius-2xl) last:pr-[5%] md:last:pr-[33%]"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>
        <div className="mr-10 flex justify-end gap-2">
          <button
            type="button"
            aria-label="Anterior"
            className="relative z-40 flex h-10 w-10 items-center justify-center rounded-full border border-rule bg-raised disabled:opacity-50"
            onClick={() => carouselRef.current?.scrollBy({ left: -300, behavior: "smooth" })}
            disabled={!canScrollLeft}
          >
            <ArrowLeft className="h-6 w-6 text-muted" />
          </button>
          <button
            type="button"
            aria-label="Próximo"
            className="relative z-40 flex h-10 w-10 items-center justify-center rounded-full border border-rule bg-raised disabled:opacity-50"
            onClick={() => carouselRef.current?.scrollBy({ left: 300, behavior: "smooth" })}
            disabled={!canScrollRight}
          >
            <ArrowRight className="h-6 w-6 text-muted" />
          </button>
        </div>
      </div>
    </CarouselContext.Provider>
  );
}

export function Card({ card, index, layout = false }: CardProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { onCardClose } = useContext(CarouselContext);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") handleClose();
    }
    document.body.style.overflow = open ? "hidden" : "auto";
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function handleClose() {
    setOpen(false);
    onCardClose(index);
  }

  useOutsideClick(containerRef, handleClose);

  return (
    <>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 h-screen overflow-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 h-full w-full bg-[oklch(0%_0_0/0.8)] backdrop-blur-lg"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              ref={containerRef}
              layoutId={layout ? `ks-acc-card-${card.title}` : undefined}
              className="relative z-[60] mx-auto my-10 h-fit max-w-5xl rounded-(--radius-2xl) bg-base p-4 md:p-10"
            >
              <button
                type="button"
                aria-label="Fechar"
                className="sticky top-4 right-0 ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-foreground"
                onClick={handleClose}
              >
                <CloseIcon className="h-5 w-5 text-canvas" />
              </button>
              <motion.p
                layoutId={layout ? `ks-acc-category-${card.title}` : undefined}
                className="text-body-paragraph font-medium text-foreground"
              >
                {card.category}
              </motion.p>
              <motion.p
                layoutId={layout ? `ks-acc-title-${card.title}` : undefined}
                className="mt-4 text-heading-04 font-semibold text-foreground md:text-heading-01"
              >
                {card.title}
              </motion.p>
              <div className="py-10">{card.content}</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        layoutId={layout ? `ks-acc-card-${card.title}` : undefined}
        onClick={() => setOpen(true)}
        className="relative z-10 flex h-80 w-56 flex-col items-start justify-start overflow-hidden rounded-(--radius-2xl) bg-raised md:h-[40rem] md:w-96"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-full bg-gradient-to-b from-[oklch(0%_0_0/0.5)] via-transparent to-transparent" />
        <div className="relative z-40 p-8">
          <motion.p
            layoutId={layout ? `ks-acc-category-${card.category}` : undefined}
            className="text-left text-body-callout font-medium text-white md:text-body-paragraph"
          >
            {card.category}
          </motion.p>
          <motion.p
            layoutId={layout ? `ks-acc-title-${card.title}` : undefined}
            className="mt-2 max-w-xs text-left text-body-title font-semibold text-white [text-wrap:balance] md:text-heading-03"
          >
            {card.title}
          </motion.p>
        </div>
        <BlurImage src={card.src} alt={card.title} className="absolute inset-0 z-10 object-cover" />
      </motion.button>
    </>
  );
}

export function BlurImage({ src, className, alt, ...rest }: BlurImageProps) {
  const [isLoading, setLoading] = useState(true);
  return (
    // next/image trocado por <img> de propósito (portabilidade — nenhum componente cn/ usa next/image)
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={cn("h-full w-full transition duration-300", isLoading ? "blur-sm" : "blur-0", className)}
      onLoad={() => setLoading(false)}
      src={src}
      loading="lazy"
      decoding="async"
      alt={alt ?? ""}
      {...rest}
    />
  );
}
