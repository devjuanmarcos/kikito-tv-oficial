"use client";
/**
 * GlowingEffect — borda com glow cônico que gira apontando pro cursor
 * (via `document.body` pointermove + `animate` do ângulo). Colocar como
 * irmão absoluto dentro de um card `relative`. Adaptado da Aceternity UI
 * (ver `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display" — `Card effect="glow"` do CN é glow radial NA SUPERFÍCIE;
 * este é glow rotativo NA BORDA.
 *
 * Adaptações:
 * - `disabled = true` no default da origem (fazia o componente não fazer
 *   nada por padrão — provável descuido) → `disabled = false`.
 * - `spread` default `20` mantido; adicionado à interface.
 * - Gradiente cônico `#dd7bbb/#d79f1e/#5a922c/#4c7894` → accent tokens
 *   (`rose`/`kinpaku`/`success`/`info`) via `var(--ks-*)`.
 * - `var(--black)`/`var(--white)` (não existem no projeto) →
 *   `oklch(0% 0 0)` / `oklch(100% 0 0)`. `border-white` idem.
 * - `animationFrameRef` tipado como `number`, cast de style com
 *   `React.CSSProperties` (import type React).
 * - Toda a máquina de `--start`/`--active`/`mask-composite` preservada
 *   1:1 — é o mecanismo do efeito.
 */
import { animate } from "motion/react";
import type React from "react";
import { memo, useCallback, useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import type { GlowingEffectProps } from "./glowing-effect.types";

const GRADIENT_DEFAULT = `radial-gradient(circle, var(--ks-rose) 10%, transparent 20%),
  radial-gradient(circle at 40% 40%, var(--ks-kinpaku) 5%, transparent 15%),
  radial-gradient(circle at 60% 60%, var(--ks-success) 10%, transparent 20%),
  radial-gradient(circle at 40% 60%, var(--ks-info) 10%, transparent 20%),
  repeating-conic-gradient(
    from 236.84deg at 50% 50%,
    var(--ks-rose) 0%,
    var(--ks-kinpaku) calc(25% / var(--repeating-conic-gradient-times)),
    var(--ks-success) calc(50% / var(--repeating-conic-gradient-times)),
    var(--ks-info) calc(75% / var(--repeating-conic-gradient-times)),
    var(--ks-rose) calc(100% / var(--repeating-conic-gradient-times))
  )`;

const GRADIENT_WHITE = `repeating-conic-gradient(
  from 236.84deg at 50% 50%,
  oklch(0% 0 0),
  oklch(0% 0 0) calc(25% / var(--repeating-conic-gradient-times))
)`;

export const GlowingEffect = memo(function GlowingEffect({
  blur = 0,
  inactiveZone = 0.7,
  proximity = 0,
  spread = 20,
  variant = "default",
  glow = false,
  className,
  movementDuration = 2,
  borderWidth = 1,
  disabled = false,
}: GlowingEffectProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastPosition = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  const handleMove = useCallback(
    (e?: MouseEvent | { x: number; y: number }) => {
      if (!containerRef.current) return;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      rafRef.current = requestAnimationFrame(() => {
        const el = containerRef.current;
        if (!el) return;
        const { left, top, width, height } = el.getBoundingClientRect();
        const mouseX = e?.x ?? lastPosition.current.x;
        const mouseY = e?.y ?? lastPosition.current.y;
        if (e) lastPosition.current = { x: mouseX, y: mouseY };

        const center = [left + width * 0.5, top + height * 0.5];
        const distance = Math.hypot(mouseX - center[0], mouseY - center[1]);
        const inactiveRadius = 0.5 * Math.min(width, height) * inactiveZone;
        if (distance < inactiveRadius) {
          el.style.setProperty("--active", "0");
          return;
        }

        const isActive =
          mouseX > left - proximity &&
          mouseX < left + width + proximity &&
          mouseY > top - proximity &&
          mouseY < top + height + proximity;
        el.style.setProperty("--active", isActive ? "1" : "0");
        if (!isActive) return;

        const currentAngle = parseFloat(el.style.getPropertyValue("--start")) || 0;
        const targetAngle = (180 * Math.atan2(mouseY - center[1], mouseX - center[0])) / Math.PI + 90;
        const angleDiff = ((targetAngle - currentAngle + 180) % 360) - 180;
        const newAngle = currentAngle + angleDiff;

        animate(currentAngle, newAngle, {
          duration: movementDuration,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: (value) => el.style.setProperty("--start", String(value)),
        });
      });
    },
    [inactiveZone, proximity, movementDuration]
  );

  useEffect(() => {
    if (disabled) return;
    const onScroll = () => handleMove();
    const onPointerMove = (e: PointerEvent) => handleMove(e);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.body.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", onScroll);
      document.body.removeEventListener("pointermove", onPointerMove);
    };
  }, [handleMove, disabled]);

  return (
    <>
      <div
        className={cn(
          "pointer-events-none absolute -inset-px hidden rounded-[inherit] border opacity-0 transition-opacity",
          glow && "opacity-100",
          variant === "white" && "border-[oklch(100%_0_0)]",
          disabled && "!block"
        )}
      />
      <div
        ref={containerRef}
        style={
          {
            "--blur": `${blur}px`,
            "--spread": spread,
            "--start": "0",
            "--active": "0",
            "--glowingeffect-border-width": `${borderWidth}px`,
            "--repeating-conic-gradient-times": "5",
            "--gradient": variant === "white" ? GRADIENT_WHITE : GRADIENT_DEFAULT,
          } as React.CSSProperties
        }
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[inherit] opacity-100 transition-opacity",
          glow && "opacity-100",
          blur > 0 && "blur-[var(--blur)]",
          className,
          disabled && "!hidden"
        )}
      >
        <div
          className={cn(
            "glow rounded-[inherit]",
            'after:absolute after:inset-[calc(-1*var(--glowingeffect-border-width))] after:rounded-[inherit] after:content-[""]',
            "after:[border:var(--glowingeffect-border-width)_solid_transparent]",
            "after:[background:var(--gradient)] after:[background-attachment:fixed]",
            "after:opacity-[var(--active)] after:transition-opacity after:duration-300",
            "after:[mask-clip:padding-box,border-box]",
            "after:[mask-composite:intersect]",
            "after:[mask-image:linear-gradient(#0000,#0000),conic-gradient(from_calc((var(--start)-var(--spread))*1deg),#00000000_0deg,#fff,#00000000_calc(var(--spread)*2deg))]"
          )}
        />
      </div>
    </>
  );
});
