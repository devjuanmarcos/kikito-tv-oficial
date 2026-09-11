"use client";
/**
 * DynamicCards — card com um efeito de luz que rastreia a posição do mouse
 * dentro dele. Duas variantes (o `route` original da cuicui.day tinha 2
 * arquivos-fonte reais nessa pasta, dobrados aqui num só `variant` prop em
 * vez de 2 componentes CN separados — mesma rota cuicui, um slug):
 * - "gradient": mancha de gradiente colorido revelada só sob uma máscara
 *   circular que segue o cursor, cresce no hover (`card-mouse-highlighting-
 *   border.tsx` + `gradient-card.tsx` da origem, fundidos).
 * - "spotlight": anel de luz radial na borda do card, seguindo o cursor.
 *
 * Absorvido por `following-pointer` (grupo "display") — mesma família
 * "cursor rastreado dentro de uma área" da rota `cursors/` da cuicui.day,
 * embora o mecanismo seja diferente (aqui é posição de gradiente/máscara
 * via CSS var, não um cursor customizado substituindo o real).
 *
 * Adaptações:
 * - Tracking de mouse local (`useMouse` interno da cuicui.day) → hook
 *   compartilhado `@/hooks/cn/use-mouse`, já portado nesta base.
 * - `bg-white/10`, `bg-neutral-100(/80)/800/900(/80)`, `text-neutral-
 *   700/800/300/400/600` → `bg-raised`, `bg-base`, `bg-graphite`,
 *   `text-foreground`/`text-muted`.
 * - Gradiente da variante "gradient" era hex livre
 *   (`#3BC4F2,#7A69F9,#F26378,#F5833F`) → cadeia dos 4 accent tokens da
 *   marca (`--ks-patina/kinpaku/violet/rose`), mesma categoria de "arte
 *   generativa configurável" já documentada em `NoiseBackground`/
 *   `FollowingPointer` (cor não pode ser classe Tailwind pq é usada dentro
 *   de `style=` com `maskImage` calculado em runtime).
 * - Spotlight da variante "spotlight": `#d4d4d4` (cinza livre) → `var(--ks-
 *   text)` (raw var por trás de `text-foreground`) misturado com
 *   `color-mix()` a 20% de opacidade dentro do `radial-gradient` (mantém
 *   contraste em light/dark automaticamente, ao contrário do hex fixo
 *   original).
 * - `rounded-(--radius)` com `--radius: 1rem` custom da origem →
 *   `rounded-(--radius-2xl)` direto (token da escala, sem reinventar var
 *   local).
 */
import { ArrowUpRightIcon } from "lucide-react";
import type { CSSProperties } from "react";

import { useMouse } from "@/hooks/cn/use-mouse";
import { cn } from "@/lib/utils";

import type { DynamicCardsProps } from "./dynamic-cards.types";

export function DynamicCards({
  variant = "gradient",
  title,
  description,
  withArrow = false,
  circleSize = 400,
  spotlightSize = 350,
  className,
  children,
}: DynamicCardsProps) {
  const [mouse, parentRef] = useMouse();

  if (variant === "spotlight") {
    return (
      <div
        ref={parentRef}
        className={cn(
          "group relative transform-gpu overflow-hidden rounded-(--radius-2xl) bg-raised p-(--spacing-sm)",
          className
        )}
        style={
          {
            "--ks-dc-x": `${mouse.elementX ?? 0}px`,
            "--ks-dc-y": `${mouse.elementY ?? 0}px`,
          } as CSSProperties
        }
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(${spotlightSize}px circle at var(--ks-dc-x) var(--ks-dc-y), color-mix(in oklch, var(--ks-text) 20%, transparent), transparent)`,
          }}
        />
        <div className="absolute inset-px rounded-[calc(var(--radius-2xl)-1px)] bg-base" />
        <div className="relative h-40 rounded-[calc(var(--radius-2xl)-4px)] bg-graphite" />
        <div className="relative px-(--spacing-lg) pt-(--spacing-lg) pb-(--spacing-sm)">
          <h3 className="body-title-bold text-foreground">{title}</h3>
          <p className="mt-(--spacing-2xs) body-paragraph text-muted">{description}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={parentRef}
      className={cn(
        "group relative transform-gpu overflow-hidden rounded-(--radius-2xl) bg-raised p-(--spacing-sm) transition-transform hover:scale-[1.01] active:scale-90",
        className
      )}
    >
      {withArrow && (
        <ArrowUpRightIcon className="absolute top-(--spacing-sm) right-(--spacing-sm) z-10 size-5 translate-y-4 text-muted opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100" />
      )}
      <div
        aria-hidden="true"
        className={cn(
          "-translate-x-1/2 -translate-y-1/2 absolute transform-gpu rounded-(--radius-pill) transition-transform duration-500 group-hover:scale-[3]",
          mouse.elementX === null || mouse.elementY === null ? "opacity-0" : "opacity-100"
        )}
        style={{
          maskImage: `radial-gradient(${circleSize / 2}px circle at center, white, transparent)`,
          width: circleSize,
          height: circleSize,
          left: mouse.elementX ?? 0,
          top: mouse.elementY ?? 0,
          background: "linear-gradient(135deg, var(--ks-patina), var(--ks-kinpaku), var(--ks-violet), var(--ks-rose))",
        }}
      />
      <div className="absolute inset-px rounded-[19px] bg-base/80" />
      {children && (
        <div className="relative grid h-40 place-content-center overflow-hidden rounded-[15px] border border-rule bg-base/70">
          {children}
        </div>
      )}
      <div className="relative px-(--spacing-lg) pt-(--spacing-lg) pb-(--spacing-sm)">
        <h3 className="body-title-bold text-foreground">{title}</h3>
        {description && <p className="mt-(--spacing-2xs) body-paragraph text-muted">{description}</p>}
      </div>
    </div>
  );
}
