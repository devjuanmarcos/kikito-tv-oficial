/**
 * GlowText — brilho estático (halo em camadas de `drop-shadow`), sem
 * animação, diferente do sweep animado de `TextShine` (gradiente correndo
 * via `background-position`). Adaptado de cuicui.day
 * (`other/font-effects/glow-text`), MIT. Absorvido por `text-shine` (grupo
 * "display") — mesma família "efeito de luz sobre texto", mecânica CSS
 * genuinamente diferente (filter estático vs. gradiente animado), então vira
 * variante própria em vez de reescrever `TextShine`.
 *
 * Adaptações:
 * - Cada camada de `drop-shadow` usava uma cor branca literal
 *   (`hsl(0 0% 100% / opacity)`) — halo sempre branco, independente do tema
 *   e da cor do texto. Trocado por `currentColor` em todas as camadas: o
 *   brilho herda a cor do texto (via `className`/token do consumidor, ex.
 *   `text-patina`), então nenhuma cor fica hardcoded e o efeito já nasce
 *   theme-aware. A queda de intensidade entre camadas vem só do blur
 *   crescente (sem variar opacidade, já que `currentColor` não carrega
 *   canal alfa próprio).
 * - `var(--active, 100)` (hook pra intensidade controlada por JS externo,
 *   nunca setado neste arquivo isolado da origem) removido — os 5
 *   `drop-shadow` viram valores fixos, mesmo resultado visual sem a
 *   indireção morta.
 * - `select-none` removido — não há razão pro texto ficar não-selecionável
 *   por padrão; fica a critério do consumidor via `className`.
 */
import { cn } from "@/lib/utils";

import type { GlowTextProps } from "./glow-text.types";

const GLOW_DROP_SHADOWS = [
  "drop-shadow(0 0 5px currentColor)",
  "drop-shadow(0 0 10px currentColor)",
  "drop-shadow(0 6px 15px currentColor)",
  "drop-shadow(0 8px 20px currentColor)",
  "drop-shadow(0 10px 30px currentColor)",
].join(" ");

export function GlowText({ children, className, style }: GlowTextProps) {
  return (
    <span className={cn("font-medium", className)} style={{ ...style, filter: GLOW_DROP_SHADOWS }}>
      {children}
    </span>
  );
}
