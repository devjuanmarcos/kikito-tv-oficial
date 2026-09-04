"use client";
/**
 * FocusCards — grade de fotos onde passar o mouse borra/reduz as outras
 * (foco no card sob o cursor). Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display" — nenhum componente de `cn/` desfoca irmãos de grid no hover.
 *
 * Overlay escuro sobre a foto (`bg-black/50`) e gradiente do título:
 * mantidos literais — glare/overlay sobre imagem, mesma exceção já
 * documentada em `Card.tsx`.
 */
import React, { useState } from "react";

import { cn } from "@/lib/utils";

import type { FocusCardItem, FocusCardsProps } from "./focus-cards.types";

const FocusCard = React.memo(function FocusCard({
  card,
  index,
  hovered,
  setHovered,
}: {
  card: FocusCardItem;
  index: number;
  hovered: number | null;
  setHovered: (index: number | null) => void;
}) {
  return (
    <div
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "relative h-60 w-full overflow-hidden rounded-(--radius-md) bg-graphite transition-all duration-300 ease-out md:h-96",
        hovered !== null && hovered !== index && "scale-[0.98] blur-sm"
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- componente portável (npx kikitocn add), sem acoplar ao next/image */}
      <img src={card.src} alt={card.title} className="absolute inset-0 h-full w-full object-cover" />
      <div
        className={cn(
          "absolute inset-0 flex items-end bg-black/50 px-(--spacing-lg) py-(--spacing-2xl) transition-opacity duration-300",
          hovered === index ? "opacity-100" : "opacity-0"
        )}
      >
        <div className="bg-gradient-to-b from-neutral-50 to-neutral-200 bg-clip-text text-heading-05 font-medium text-transparent">
          {card.title}
        </div>
      </div>
    </div>
  );
});

export function FocusCards({ cards, className }: FocusCardsProps) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "mx-auto grid w-full max-w-5xl grid-cols-1 gap-(--spacing-2xl) md:grid-cols-3 md:px-(--spacing-xl)",
        className
      )}
    >
      {cards.map((card, index) => (
        <FocusCard key={card.title} card={card} index={index} hovered={hovered} setHovered={setHovered} />
      ))}
    </div>
  );
}
