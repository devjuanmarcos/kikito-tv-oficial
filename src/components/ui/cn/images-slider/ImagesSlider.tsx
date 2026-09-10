"use client";
/**
 * ImagesSlider — slider de imagens em tela cheia com pré-carregamento,
 * navegação por teclado (←/→), autoplay e saída vertical em 3D. Adaptado
 * da Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`).
 * Componente novo, grupo "display" — `carousel` do CN é slides com dots;
 * aqui é imersivo/fullscreen.
 *
 * Adaptações:
 * - `any` de `interval`/`Promise` tipados.
 * - Scrim `bg-black/60` → `bg-[oklch(0%_0_0/0.6)]` (convenção de scrim do
 *   Modal CN).
 * - `<motion.img>` ganha `alt=""` (decorativa — o consumidor põe texto no
 *   `children`).
 * - `new Image()` (pré-load) mantido — é o mecanismo (evita flash entre
 *   slides). Listeners de teclado e autoplay preservados.
 */
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { ImagesSliderProps } from "./images-slider.types";

// saída do slide (sobe/desce 150%) — loop de 1s, timing de origem (Aceternity) 1:1;
// acima do teto de --ks-motion-* (0.5s), é transição de carrossel ambiente.
const SLIDE_EXIT = { duration: 1 } as const;

const slideVariants = {
  initial: { scale: 0, opacity: 0, rotateX: 45 },
  visible: {
    scale: 1,
    rotateX: 0,
    opacity: 1,
    transition: { duration: MOTION_DURATION.slower, ease: [0.645, 0.045, 0.355, 1.0] as const },
  },
  upExit: { opacity: 1, y: "-150%", transition: SLIDE_EXIT },
  downExit: { opacity: 1, y: "150%", transition: SLIDE_EXIT },
};

export function ImagesSlider({
  images,
  children,
  overlay = true,
  overlayClassName,
  className,
  autoplay = true,
  direction = "up",
}: ImagesSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState<string[]>([]);

  const next = () => setCurrentIndex((i) => (i + 1 === images.length ? 0 : i + 1));
  const prev = () => setCurrentIndex((i) => (i - 1 < 0 ? images.length - 1 : i - 1));

  useEffect(() => {
    Promise.all(
      images.map(
        (src) =>
          new Promise<string>((resolve, reject) => {
            const img = new Image();
            img.src = src;
            img.onload = () => resolve(src);
            img.onerror = reject;
          })
      )
    )
      .then(setLoadedImages)
      .catch((err) => console.error("Falha ao carregar imagens", err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    const id = autoplay ? setInterval(next, 5000) : undefined;
    return () => {
      window.removeEventListener("keydown", onKey);
      if (id) clearInterval(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay]);

  const ready = loadedImages.length > 0;

  return (
    <div
      className={cn("relative flex h-full w-full items-center justify-center overflow-hidden", className)}
      style={{ perspective: "1000px" }}
    >
      {ready && children}
      {ready && overlay && <div className={cn("absolute inset-0 z-40 bg-[oklch(0%_0_0/0.6)]", overlayClassName)} />}
      {ready && (
        <AnimatePresence>
          <motion.img
            key={currentIndex}
            src={loadedImages[currentIndex]}
            alt=""
            initial="initial"
            animate="visible"
            exit={direction === "up" ? "upExit" : "downExit"}
            variants={slideVariants}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>
      )}
    </div>
  );
}
