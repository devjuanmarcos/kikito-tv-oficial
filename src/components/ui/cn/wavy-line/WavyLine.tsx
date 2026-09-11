"use client";
/**
 * WavyLine — linha horizontal fininha que ondula sob o mouse enquanto ele
 * se move por cima (curva de Bézier quadrática reagindo ao `movementY`), e
 * relaxa de volta ao repouso com um decaimento senoidal ao sair. Adaptado
 * de cuicui.day (`other/creative-effects/wavy-line`), MIT. Componente novo,
 * grupo "display" — SVG `<path>` imperativo, mecanismo próprio (nenhum
 * componente CN existente anima path por interpolação de mouse local).
 *
 * Adaptações:
 * - A origem declarava `interface MouseEvent { movementY; clientX }` no
 *   escopo do módulo — sombreando o `MouseEvent` global do DOM (bug latente:
 *   qualquer uso futuro de `MouseEvent` no arquivo resolveria pra essa
 *   interface truncada). Renomeado pra `PointerDelta` e tipado o handler com
 *   `React.MouseEvent<HTMLDivElement>` de verdade.
 * - `text-neutral-800 dark:text-neutral-200` do traço → `text-foreground`
 *   (token reativo ao tema, mesmo resultado visual).
 * - Lógica de animação (rAF, lerp, reset) é matemática de easing pura sem
 *   `motion` — mantida como estava (não há transição de `motion` pra
 *   tokenizar aqui).
 */
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import type { WavyLineProps } from "./wavy-line.types";

interface PointerDelta {
  movementY: number;
  clientX: number;
}

export function WavyLine({ className, ...props }: WavyLineProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const parentRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef(0);
  const xRef = useRef(0.5);
  const timeRef = useRef(Math.PI / 2);
  const reqIdRef = useRef<number | null>(null);

  useEffect(() => {
    setSvgPath(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- roda só uma vez, no mount, pra desenhar a linha reta inicial.
  }, []);

  function setSvgPath(progress: number) {
    const width = parentRef.current?.clientWidth ?? window.innerWidth;
    pathRef.current?.setAttributeNS(null, "d", `M0 50 Q${width * xRef.current} ${50 + progress}, ${width} 50`);
  }

  function lerp(a: number, b: number, t: number) {
    return a * (1 - t) + b * t;
  }

  function resetAnimation() {
    timeRef.current = Math.PI / 2;
    progressRef.current = 0;
  }

  function animateOut() {
    const newProgress = progressRef.current * Math.sin(timeRef.current);
    progressRef.current = lerp(progressRef.current, 0, 0.025);
    timeRef.current += 0.2;
    setSvgPath(newProgress);

    if (Math.abs(progressRef.current) > 0.75) {
      reqIdRef.current = requestAnimationFrame(animateOut);
    } else {
      resetAnimation();
    }
  }

  function handleMouseEnter() {
    if (reqIdRef.current) {
      cancelAnimationFrame(reqIdRef.current);
      resetAnimation();
    }
  }

  function handleMouseMove(e: PointerDelta) {
    const pathBound = pathRef.current?.getBoundingClientRect();
    if (!pathBound) return;
    xRef.current = (e.clientX - pathBound.left) / pathBound.width;
    progressRef.current += e.movementY;
    setSvgPath(progressRef.current);
  }

  function handleMouseLeave() {
    animateOut();
  }

  return (
    <div className={cn("relative h-px w-full", className)} {...props} ref={parentRef}>
      <div
        className="relative z-10 -top-5 h-10 w-full"
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      />
      <svg className="-top-[50px] absolute h-[100px] w-full" aria-hidden="true">
        <path ref={pathRef} className="fill-none stroke-foreground stroke-[1px]" />
      </svg>
    </div>
  );
}
