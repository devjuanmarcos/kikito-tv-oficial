"use client";
/**
 * FollowCursor — anel simples que segue o mouse dentro de uma área, com a
 * opção de esconder o cursor real (`hideCursor`) ou deixá-lo visível junto
 * do anel. Adaptado de cuicui.day (`other/cursors/follow-cursor`, variantes
 * `replace-cursor`/`with-cursor` fundidas num único `hideCursor` boolean),
 * MIT.
 *
 * Absorvido por `following-pointer` (grupo "display") — mesma família
 * "substituto/complemento de cursor dentro de uma área", só que bem mais
 * simples (um anel via `transform: translate3d`, sem seta/bolha de nome,
 * sem `motion`). Mantido como componente próprio em vez de mais uma prop em
 * `FollowingPointer` porque o mecanismo de posicionamento é diferente:
 * `FollowingPointer` usa `MotionValue` + `AnimatePresence`; aqui é 1 style
 * imperativo, sem framer, propositalmente mais leve.
 *
 * Adaptações:
 * - Tracking de mouse local → hook compartilhado `@/hooks/cn/use-mouse`.
 * - `border-neutral-500/20 bg-neutral-500/15` → `border-rule bg-muted/15`
 *   (token de texto usado como cor de preenchimento translúcida, já que não
 *   existe token "neutral surface" dedicado a esse cinza sutil — mesmo
 *   raciocínio de opacidade usado em vários overlays desta base).
 */
import { useMouse } from "@/hooks/cn/use-mouse";
import { cn } from "@/lib/utils";

import type { FollowCursorProps } from "./follow-cursor.types";

export function FollowCursor({ children, hideCursor = false, size = 24, className }: FollowCursorProps) {
  const [mouse, parentRef] = useMouse();

  return (
    <div
      ref={parentRef}
      className={cn("relative h-full w-full overflow-hidden", hideCursor && "cursor-none", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-(--radius-pill) border border-rule bg-muted/15"
        style={{
          width: size,
          height: size,
          top: -size / 8,
          left: -size / 8,
          transform: `translate3d(${mouse.elementX ?? 0}px, ${mouse.elementY ?? 0}px, 0)`,
        }}
      />
      {children}
    </div>
  );
}
