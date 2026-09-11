"use client";
/**
 * SlideInOnScroll — desliza e esmaece `children` pra dentro enquanto o
 * elemento atravessa o viewport, usando `animation-timeline: view()` nativo
 * do CSS (scroll-driven animation contínua, ligada à posição de scroll de
 * verdade) em vez de disparar uma vez via `IntersectionObserver`. Adaptado
 * de cuicui.day (`other/transition-wrappers/slide-in-on-scroll`), MIT.
 *
 * Absorvido por `scroll-reveal` (grupo "layout") — mesma família "revela
 * conteúdo ao rolar", mas técnica deliberadamente diferente: `ScrollReveal`
 * é `IntersectionObserver` + transição CSS de duração fixa, dispara uma vez
 * (ou toda entrada/saída se `once=false`); este componente é
 * `animation-timeline: view()`, a animação fica LIGADA ao progresso do
 * scroll (anima pra frente E pra trás conforme o usuário rola, sem JS
 * nenhum em runtime). Suporte de browser ainda é parcial (Chrome/Edge;
 * fallback abaixo).
 *
 * Adaptações:
 * - Seletor de classe global `.card` fixo na origem (colidiria se 2
 *   instâncias renderizassem juntas, e é um nome genérico demais pra virar
 *   classe global de verdade) → classe escopada por `useId()`, cada
 *   instância injeta seu próprio `@keyframes`/regra.
 * - `@supports (animation-timeline: view())` mantido da origem — browsers
 *   sem suporte (Safari/Firefox no momento desta leva) simplesmente
 *   ignoram a regra e o conteúdo renderiza estático, sem quebrar nada
 *   (comportamento de "progressive enhancement", documentado aqui porque
 *   não há `fallback` de JS pra scroll-driven animation nativa).
 * - `prefers-reduced-motion` já é coberto pelo reset global existente em
 *   `kikitocn-tokens.css` pra `@keyframes`/`transition-*` (ver seção
 *   "Animação" do CLAUDE.md) — nenhum tratamento extra necessário aqui.
 */
import { useId } from "react";

import { cn } from "@/lib/utils";

import type { SlideInOnScrollProps } from "./slide-in-on-scroll.types";

export function SlideInOnScroll({ children, className }: SlideInOnScrollProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const scopeClass = `ks-slide-in-scroll-${rawId}`;
  const keyframeName = `ks-slide-in-scroll-kf-${rawId}`;

  return (
    <>
      <style>{`
        @keyframes ${keyframeName} {
          from {
            opacity: 0;
            box-shadow: none;
            transform: scale(0.8) translateY(15vh);
          }
        }
        @media (prefers-reduced-motion: no-preference) {
          @supports (animation-timeline: view()) {
            .${scopeClass} {
              animation: ${keyframeName} both;
              animation-timeline: view();
              animation-range: contain 0% contain 50%;
            }
          }
        }
      `}</style>
      <div className={cn(scopeClass, className)}>{children}</div>
    </>
  );
}
