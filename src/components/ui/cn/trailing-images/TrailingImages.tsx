"use client";
/**
 * TrailingImages — imagens que aparecem em rastro seguindo o cursor dentro
 * do container, cada uma entrando na posição anterior e "voando" até a
 * posição atual antes de encolher e sumir. Adaptado de cuicui.day
 * (`other/creative-effects/trailing-images`), MIT. Componente novo, grupo
 * "display".
 *
 * Adaptações:
 * - Tracking de mouse local (`onMouseMove` manual na origem) → hook
 *   compartilhado `useMouse` (`@/hooks/cn/use-mouse`, já portado nesta
 *   base), conforme convenção do plano de import: qualquer componente que
 *   precise de posição do mouse reaproveita o hook em vez de reimplementar.
 * - `AnimatedImageRef`/`forwardRef`+`useImperativeHandle` mantidos como na
 *   origem — é o mecanismo real (cada "slot" de imagem expõe `show()` pro
 *   pai disparar a animação imperativamente via `motion`'s `useAnimation`,
 *   evitar refazer sob re-render), mesmo padrão de uso de `forwardRef` já
 *   presente em `Button`/`Input`/`Sidebar` nesta base.
 * - Texto de instrução "Move your mouse..." → `text-body-callout
 *   text-muted` (tokens), hardcoded `text-sm text-foreground` removido.
 * - `className` no wrapper de imagem "trail element" mantido: dimensões
 *   fixas (`h-56 w-44`) são o tamanho do "cartão" de imagem em si, não
 *   spacing estrutural — não migra pra token de spacing (mesma lógica de
 *   "escala própria de componente" do CLAUDE.md).
 */
import { motion, useAnimation } from "motion/react";
import { createRef, forwardRef, useEffect, useImperativeHandle, useRef } from "react";

import { useMouse } from "@/hooks/cn/use-mouse";
import { cn } from "@/lib/utils";

import type { TrailingImagesProps } from "./trailing-images.types";

interface AnimatedImageRef {
  show: (args: { x: number; y: number; zIndex: number; newX: number; newY: number }) => void;
  isActive: () => boolean;
}

const AnimatedImage = forwardRef<AnimatedImageRef, { src: string }>(({ src }, ref) => {
  const controls = useAnimation();
  const isRunning = useRef(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useImperativeHandle(ref, () => ({
    isActive: () => isRunning.current,
    show: async ({ x, y, zIndex, newX, newY }) => {
      const rect = imgRef.current?.getBoundingClientRect();
      if (!rect) return;

      const center = (posX: number, posY: number) =>
        `translate(${posX - rect.width / 2}px, ${posY - rect.height / 2}px)`;

      controls.stop();
      controls.set({
        opacity: isRunning.current ? 1 : 0.75,
        zIndex,
        transform: `${center(x, y)} scale(1)`,
        transition: { ease: "circOut" },
      });

      isRunning.current = true;

      await controls.start({
        opacity: 1,
        transform: `${center(newX, newY)} scale(1)`,
        transition: { duration: 0.9, ease: "circOut" },
      });

      await Promise.all([
        controls.start({
          transition: { duration: 1, ease: "easeInOut" },
          transform: `${center(newX, newY)} scale(0.1)`,
        }),
        controls.start({ opacity: 0, transition: { duration: 1.1, ease: "easeOut" } }),
      ]);

      isRunning.current = false;
    },
  }));

  return (
    <motion.img
      ref={imgRef}
      initial={{ opacity: 0, scale: 1 }}
      animate={controls}
      src={src}
      alt="rastro"
      className="absolute h-56 w-44 rounded-(--radius-md) object-cover"
    />
  );
});
AnimatedImage.displayName = "AnimatedImage";

export function TrailingImages({ images, className, ...props }: TrailingImagesProps) {
  // Máximo de 20 slots reaproveitados em rotação, pra não recriar refs indefinidamente.
  const trailsRef = useRef(Array.from({ length: Math.max(20, images.length) }, () => createRef<AnimatedImageRef>()));
  const lastPosition = useRef({ x: 0, y: 0 });
  const cachedPosition = useRef({ x: 0, y: 0 });
  const imageIndex = useRef(0);
  const zIndex = useRef(1);

  const [mouse, parentRef] = useMouse();

  useEffect(() => {
    if (mouse.elementX === null || mouse.elementY === null) return;

    const activeCount = trailsRef.current.filter((r) => r.current?.isActive()).length;
    if (activeCount === 0) zIndex.current = 1;

    const distance = Math.hypot(mouse.elementX - lastPosition.current.x, mouse.elementY - lastPosition.current.y);
    const threshold = 50;

    const newCachePosition = {
      x: lerp(cachedPosition.current.x || mouse.elementX, mouse.elementX, 0.1),
      y: lerp(cachedPosition.current.y || mouse.elementY, mouse.elementY, 0.1),
    };
    cachedPosition.current = newCachePosition;

    if (distance > threshold) {
      imageIndex.current = (imageIndex.current + 1) % trailsRef.current.length;
      zIndex.current += 1;
      lastPosition.current = { x: mouse.elementX, y: mouse.elementY };
      trailsRef.current[imageIndex.current]?.current?.show({
        x: newCachePosition.x,
        y: newCachePosition.y,
        zIndex: zIndex.current,
        newX: mouse.elementX,
        newY: mouse.elementY,
      });
    }
  }, [mouse.elementX, mouse.elementY]);

  return (
    <div ref={parentRef} className={cn("relative flex overflow-hidden", className)} {...props}>
      {trailsRef.current.map((ref, index) => (
        <AnimatedImage key={`ks-trailing-image-${index}`} ref={ref} src={images[index % images.length] ?? ""} />
      ))}
      <div className="flex w-full flex-1 items-center justify-center p-(--spacing-xl) text-center">
        <p className="max-w-sm text-body-callout text-muted">Mova o mouse sobre esta área pra ver o efeito</p>
      </div>
    </div>
  );
}

function lerp(a: number, b: number, n: number) {
  return (1 - n) * a + n * b;
}
