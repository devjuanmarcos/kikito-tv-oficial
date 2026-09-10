"use client";
/**
 * BackgroundBeamsWithCollision — feixes verticais caindo que "colidem" com
 * uma faixa no rodapé e explodem em partículas. Adaptado da Aceternity UI
 * (ver `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "backgrounds" — mecanismo de detecção de colisão via `getBoundingClientRect`
 * + explosão de partículas, diferente de todo o resto da categoria
 * (`background-beams` é estático fluindo, `shooting-stars` cruza o
 * container sem colidir com nada).
 *
 * Adaptações:
 * - `setInterval(checkCollision, 50)` -> `requestAnimationFrame`, mais
 *   barato e sincronizado com o refresh da tela em vez de um timer fixo.
 * - `React.forwardRef` em `CollisionMechanism` cujo `ref` nunca era usado
 *   internamente (API morta) -> função simples, sem forwardRef.
 * - Cores: `bg-gradient-to-b from-white to-neutral-100 dark:from-neutral-950
 *   dark:to-neutral-800` -> `from-canvas to-base` (tokens reativos).
 *   `bg-neutral-100` (faixa do rodapé) -> `bg-base`. Gradiente do feixe e
 *   da explosão `from/via-indigo-500 to-purple-500` -> `from/via-patina
 *   to-violet`, mesma dupla de acentos de marca usada noutros efeitos
 *   multi-tom desta leva.
 */
import { AnimatePresence, motion } from "motion/react";
import type React from "react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { BackgroundBeamsWithCollisionProps } from "./background-beams-with-collision.types";

interface BeamOptions {
  initialX?: number;
  translateX?: number;
  initialY?: number;
  translateY?: number;
  rotate?: number;
  className?: string;
  duration?: number;
  delay?: number;
  repeatDelay?: number;
}

const BEAMS: BeamOptions[] = [
  { initialX: 10, translateX: 10, duration: 7, repeatDelay: 3, delay: 2 },
  { initialX: 600, translateX: 600, duration: 3, repeatDelay: 3, delay: 4 },
  { initialX: 100, translateX: 100, duration: 7, repeatDelay: 7, className: "h-6" },
  { initialX: 400, translateX: 400, duration: 5, repeatDelay: 14, delay: 4 },
  { initialX: 800, translateX: 800, duration: 11, repeatDelay: 2, className: "h-20" },
  { initialX: 1000, translateX: 1000, duration: 4, repeatDelay: 2, className: "h-12" },
  { initialX: 1200, translateX: 1200, duration: 6, repeatDelay: 4, delay: 2, className: "h-6" },
];

export function BackgroundBeamsWithCollision({ children, className }: BackgroundBeamsWithCollisionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const parentRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={parentRef}
      className={cn(
        "relative flex h-96 w-full items-center justify-center overflow-hidden bg-gradient-to-b from-canvas to-base md:h-[40rem]",
        className
      )}
    >
      {BEAMS.map((beam) => (
        <CollisionMechanism
          key={beam.initialX + "beam-idx"}
          beamOptions={beam}
          containerRef={containerRef}
          parentRef={parentRef}
        />
      ))}
      {children}
      <div
        ref={containerRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full bg-base shadow-[0_0_24px_oklch(0%_0_0/0.06),0_1px_1px_oklch(0%_0_0/0.05),0_0_0_1px_oklch(0%_0_0/0.04),0_0_4px_oklch(0%_0_0/0.08),0_16px_68px_oklch(0%_0_0/0.05),0_1px_0_oklch(100%_0_0/0.1)_inset]"
      />
    </div>
  );
}

function CollisionMechanism({
  parentRef,
  containerRef,
  beamOptions = {},
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  parentRef: React.RefObject<HTMLDivElement | null>;
  beamOptions?: BeamOptions;
}) {
  const beamRef = useRef<HTMLDivElement>(null);
  const [collision, setCollision] = useState<{ detected: boolean; coordinates: { x: number; y: number } | null }>({
    detected: false,
    coordinates: null,
  });
  const [beamKey, setBeamKey] = useState(0);
  const [cycleCollisionDetected, setCycleCollisionDetected] = useState(false);

  useEffect(() => {
    let raf: number;
    const checkCollision = () => {
      if (beamRef.current && containerRef.current && parentRef.current && !cycleCollisionDetected) {
        const beamRect = beamRef.current.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();
        const parentRect = parentRef.current.getBoundingClientRect();

        if (beamRect.bottom >= containerRect.top) {
          setCollision({
            detected: true,
            coordinates: {
              x: beamRect.left - parentRect.left + beamRect.width / 2,
              y: beamRect.bottom - parentRect.top,
            },
          });
          setCycleCollisionDetected(true);
        }
      }
      raf = requestAnimationFrame(checkCollision);
    };
    raf = requestAnimationFrame(checkCollision);
    return () => cancelAnimationFrame(raf);
  }, [cycleCollisionDetected, containerRef, parentRef]);

  useEffect(() => {
    if (collision.detected && collision.coordinates) {
      const t1 = setTimeout(() => {
        setCollision({ detected: false, coordinates: null });
        setCycleCollisionDetected(false);
      }, 2000);
      const t2 = setTimeout(() => setBeamKey((prevKey) => prevKey + 1), 2000);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [collision]);

  return (
    <>
      <motion.div
        key={beamKey}
        ref={beamRef}
        animate="animate"
        initial={{
          translateY: beamOptions.initialY ?? "-200px",
          translateX: beamOptions.initialX ?? "0px",
          rotate: beamOptions.rotate ?? 0,
        }}
        variants={{
          animate: {
            translateY: beamOptions.translateY ?? "1800px",
            translateX: beamOptions.translateX ?? "0px",
            rotate: beamOptions.rotate ?? 0,
          },
        }}
        transition={{
          duration: beamOptions.duration ?? 8,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
          delay: beamOptions.delay ?? 0,
          repeatDelay: beamOptions.repeatDelay ?? 0,
        }}
        className={cn(
          "absolute top-20 left-0 m-auto h-14 w-px rounded-full bg-gradient-to-t from-patina via-violet to-transparent",
          beamOptions.className
        )}
      />
      <AnimatePresence>
        {collision.detected && collision.coordinates && (
          <Explosion
            key={`${collision.coordinates.x}-${collision.coordinates.y}`}
            style={{
              left: `${collision.coordinates.x}px`,
              top: `${collision.coordinates.y}px`,
              transform: "translate(-50%, -50%)",
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// flash da colisão — 1.5s, timing de origem (Aceternity) 1:1; acima do teto de
// --ks-motion-* (0.5s), é efeito ambiente disparado por evento, não interação.
const FLASH = { duration: 1.5, ease: "easeOut" } as const;

function Explosion(props: React.HTMLAttributes<HTMLDivElement>) {
  const spans = Array.from({ length: 20 }, (_, index) => ({
    id: index,
    directionX: Math.floor(Math.random() * 80 - 40),
    directionY: Math.floor(Math.random() * -50 - 10),
  }));

  return (
    <div {...props} className={cn("absolute z-50 h-2 w-2", props.className)}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={FLASH}
        className="absolute -inset-x-10 top-0 m-auto h-2 w-10 rounded-full bg-gradient-to-r from-transparent via-patina to-transparent blur-sm"
      />
      {spans.map((span) => (
        <motion.span
          key={span.id}
          initial={{ x: 0, y: 0, opacity: 1 }}
          animate={{ x: span.directionX, y: span.directionY, opacity: 0 }}
          transition={{ duration: Math.random() * 1.5 + 0.5, ease: "easeOut" }}
          className="absolute h-1 w-1 rounded-full bg-gradient-to-b from-patina to-violet"
        />
      ))}
    </div>
  );
}
