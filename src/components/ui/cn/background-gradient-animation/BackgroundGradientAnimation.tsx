"use client";
/**
 * BackgroundGradientAnimation — 5 blobs radiais coloridos em rotações e
 * deslocamentos independentes (`animate-first`..`fifth`, adicionados a
 * `tailwind.config.ts` — convenção de referência da própria Aceternity UI),
 * com um 6º blob opcional que segue o cursor. Adaptado da Aceternity UI
 * (ver `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "backgrounds".
 *
 * Bug real corrigido: a origem grava as CSS vars (`--first-color` etc) via
 * `document.body.style.setProperty(...)` — MUTAÇÃO GLOBAL do `<body>` da
 * página. Duas instâncias deste componente na mesma página pisariam uma na
 * cor da outra, e o efeito vazaria pra qualquer outro elemento que também
 * leia essas variáveis. Corrigido pra `style` inline no próprio container
 * (`ref` local), escopado de verdade.
 *
 * Também: `h-screen w-screen ... top-0 left-0` (força viewport inteira,
 * posição absoluta na página) -> `h-full w-full relative` (container-
 * relative, mesmo padrão de correção já aplicado a outros efeitos desta
 * leva). Cores (`firstColor`..`pointerColor`, `gradientBackground*`) são
 * props de cor livre por natureza (arte generativa configurável), mesma
 * categoria de exceção documentada em `ParticleField`/`Vortex`.
 */
import type React from "react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { BackgroundGradientAnimationProps } from "./background-gradient-animation.types";

export function BackgroundGradientAnimation({
  gradientBackgroundStart = "rgb(108, 0, 162)",
  gradientBackgroundEnd = "rgb(0, 17, 82)",
  firstColor = "18, 113, 255",
  secondColor = "221, 74, 255",
  thirdColor = "100, 220, 255",
  fourthColor = "200, 50, 50",
  fifthColor = "180, 180, 50",
  pointerColor = "140, 100, 255",
  size = "80%",
  blendingValue = "hard-light",
  children,
  className,
  interactive = true,
  containerClassName,
}: BackgroundGradientAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const interactiveRef = useRef<HTMLDivElement>(null);
  const cur = useRef({ x: 0, y: 0 });
  const [isSafari, setIsSafari] = useState(false);

  useEffect(() => {
    setIsSafari(/^((?!chrome|android).)*safari/i.test(navigator.userAgent));
  }, []);

  useEffect(() => {
    let tgX = 0;
    let tgY = 0;
    let raf: number;

    function move() {
      cur.current.x += (tgX - cur.current.x) / 20;
      cur.current.y += (tgY - cur.current.y) / 20;
      if (interactiveRef.current) {
        interactiveRef.current.style.transform = `translate(${Math.round(cur.current.x)}px, ${Math.round(cur.current.y)}px)`;
      }
      raf = requestAnimationFrame(move);
    }
    move();

    function handleMouseMove(event: MouseEvent) {
      if (!interactiveRef.current) return;
      const rect = interactiveRef.current.getBoundingClientRect();
      tgX = event.clientX - rect.left;
      tgY = event.clientY - rect.top;
    }
    const container = containerRef.current;
    container?.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(raf);
      container?.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative h-full w-full overflow-hidden bg-[linear-gradient(40deg,var(--ks-gba-bg-start),var(--ks-gba-bg-end))]",
        containerClassName
      )}
      style={
        {
          "--ks-gba-bg-start": gradientBackgroundStart,
          "--ks-gba-bg-end": gradientBackgroundEnd,
          "--ks-gba-first": firstColor,
          "--ks-gba-second": secondColor,
          "--ks-gba-third": thirdColor,
          "--ks-gba-fourth": fourthColor,
          "--ks-gba-fifth": fifthColor,
          "--ks-gba-pointer": pointerColor,
          "--ks-gba-size": size,
          "--ks-gba-blend": blendingValue,
        } as React.CSSProperties
      }
    >
      <svg className="hidden">
        <defs>
          <filter id="ks-gba-blur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8" result="goo" />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>
      <div className={cn("absolute inset-0 z-10", className)}>{children}</div>
      <div
        className={cn(
          "gradients-container h-full w-full blur-lg",
          isSafari ? "blur-2xl" : "[filter:url(#ks-gba-blur)_blur(40px)]"
        )}
      >
        <div className="absolute top-[calc(50%-var(--ks-gba-size)/2)] left-[calc(50%-var(--ks-gba-size)/2)] h-[var(--ks-gba-size)] w-[var(--ks-gba-size)] origin-center animate-first opacity-100 [background:radial-gradient(circle_at_center,_rgba(var(--ks-gba-first),_1)_0,_rgba(var(--ks-gba-first),_1)_50%)_no-repeat] [mix-blend-mode:var(--ks-gba-blend)]" />
        <div className="absolute top-[calc(50%-var(--ks-gba-size)/2)] left-[calc(50%-var(--ks-gba-size)/2)] h-[var(--ks-gba-size)] w-[var(--ks-gba-size)] [transform-origin:calc(50%-400px)] animate-second opacity-100 [background:radial-gradient(circle_at_center,_rgba(var(--ks-gba-second),_0.8)_0,_rgba(var(--ks-gba-second),_0)_50%)_no-repeat] [mix-blend-mode:var(--ks-gba-blend)]" />
        <div className="absolute top-[calc(50%-var(--ks-gba-size)/2)] left-[calc(50%-var(--ks-gba-size)/2)] h-[var(--ks-gba-size)] w-[var(--ks-gba-size)] [transform-origin:calc(50%+400px)] animate-third opacity-100 [background:radial-gradient(circle_at_center,_rgba(var(--ks-gba-third),_0.8)_0,_rgba(var(--ks-gba-third),_0)_50%)_no-repeat] [mix-blend-mode:var(--ks-gba-blend)]" />
        <div className="absolute top-[calc(50%-var(--ks-gba-size)/2)] left-[calc(50%-var(--ks-gba-size)/2)] h-[var(--ks-gba-size)] w-[var(--ks-gba-size)] [transform-origin:calc(50%-200px)] animate-fourth opacity-70 [background:radial-gradient(circle_at_center,_rgba(var(--ks-gba-fourth),_0.8)_0,_rgba(var(--ks-gba-fourth),_0)_50%)_no-repeat] [mix-blend-mode:var(--ks-gba-blend)]" />
        <div className="absolute top-[calc(50%-var(--ks-gba-size)/2)] left-[calc(50%-var(--ks-gba-size)/2)] h-[var(--ks-gba-size)] w-[var(--ks-gba-size)] [transform-origin:calc(50%-800px)_calc(50%+800px)] animate-fifth opacity-100 [background:radial-gradient(circle_at_center,_rgba(var(--ks-gba-fifth),_0.8)_0,_rgba(var(--ks-gba-fifth),_0)_50%)_no-repeat] [mix-blend-mode:var(--ks-gba-blend)]" />

        {interactive && (
          <div
            ref={interactiveRef}
            className="absolute -top-1/2 -left-1/2 h-full w-full opacity-70 [background:radial-gradient(circle_at_center,_rgba(var(--ks-gba-pointer),_0.8)_0,_rgba(var(--ks-gba-pointer),_0)_50%)_no-repeat] [mix-blend-mode:var(--ks-gba-blend)]"
          />
        )}
      </div>
    </div>
  );
}
