"use client";
/**
 * BottomBlurOut — scrim de blur progressivo na borda inferior de um
 * container, pra "esmaecer" conteúdo que transborda (lista longa, carrossel,
 * texto truncado) sem cortar tudo de uma vez num blur único. Empilha N
 * camadas de `backdrop-filter: blur()` crescente, cada uma mascarada numa
 * faixa horizontal diferente via `mask-image` — resultado é um gradiente de
 * nitidez → borrado contínuo, mais suave que 1 blur uniforme. Adaptado de
 * cuicui.day (`other/creative-effects/bottom-blur-out`), MIT. Componente
 * novo, grupo "display" (decisão CLAUDE.md/PLAN.md: overlay utilitário pra
 * usar em cima de QUALQUER container, não arte decorativa de seção — por
 * isso "display", não "backgrounds").
 *
 * Adaptações:
 * - Origem era `fixed` (assume viewport inteira, uso único por página) →
 *   `absolute inset-x-0 bottom-0` (o pai precisa de `position: relative`),
 *   pra funcionar como overlay reutilizável em qualquer card/container, não
 *   só na página inteira.
 * - Contagem de camadas e altura do scrim eram hardcoded (5 camadas, `h-[7%]`,
 *   percentuais de máscara fixos) → `layers`/`height`/`maxBlurPx` viram
 *   props; máscaras geradas em runtime a partir de `layers` (mesma fórmula
 *   da origem, generalizada pra N).
 * - `<style>` global com seletor `.gradient-blur` (colidiria se 2 instâncias
 *   renderizassem juntas) → classe escopada por `useId()`, cada instância
 *   gera seu próprio nome de classe.
 * - `WebkitBackdropFilter` mantido (Safari ainda exige o prefixo pra
 *   `backdrop-filter` em alguns casos) — comentário porque é exceção
 *   deliberada, não esquecida.
 */
import { useId } from "react";

import { cn } from "@/lib/utils";

import type { BottomBlurOutProps } from "./bottom-blur-out.types";

export function BottomBlurOut({ height = "7%", layers = 5, maxBlurPx = 32, className }: BottomBlurOutProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const scopeClass = `ks-bbo-${rawId}`;

  // Cada camada cobre uma faixa vertical do scrim (0% no topo/nítido -> 100% na base/borrado);
  // fórmula generalizada da origem cuicui.day (que tinha 5 camadas fixas em 12.5% cada).
  const step = 100 / (layers + 1);
  const maskFor = (index: number) => {
    const start = step * index;
    const midA = step * (index + 1);
    const midB = step * (index + 2);
    const end = step * (index + 3);
    return `linear-gradient(180deg, transparent ${start}%, #000 ${midA}%, #000 ${midB}%, transparent ${Math.min(end, 100)}%)`;
  };

  return (
    <div
      aria-hidden="true"
      className={cn(scopeClass, "pointer-events-none absolute inset-x-0 bottom-0 z-10", className)}
      style={{ height }}
    >
      <style>{`
        .${scopeClass}::before { content: ""; position: absolute; inset: 0; z-index: 1; -webkit-backdrop-filter: blur(0.5px); backdrop-filter: blur(0.5px); mask-image: ${maskFor(-1)}; -webkit-mask-image: ${maskFor(-1)}; }
        .${scopeClass}::after { content: ""; position: absolute; inset: 0; -webkit-backdrop-filter: blur(${maxBlurPx}px); backdrop-filter: blur(${maxBlurPx}px); mask-image: ${maskFor(layers - 2)}; -webkit-mask-image: ${maskFor(layers - 2)}; }
      `}</style>
      {Array.from({ length: layers }).map((_, index) => (
        <div
          key={`${scopeClass}-layer-${index}`}
          className="absolute inset-0"
          style={{
            zIndex: index + 2,
            // biome-friendly: blur dobra por camada (1px, 2px, 4px, ...), tampado em maxBlurPx.
            backdropFilter: `blur(${Math.min(2 ** index, maxBlurPx)}px)`,
            WebkitBackdropFilter: `blur(${Math.min(2 ** index, maxBlurPx)}px)`,
            maskImage: maskFor(index - 1),
            WebkitMaskImage: maskFor(index - 1),
          }}
        />
      ))}
    </div>
  );
}
