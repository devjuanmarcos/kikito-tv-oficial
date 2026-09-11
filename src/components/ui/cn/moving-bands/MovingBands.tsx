/**
 * MovingBands — faixas diagonais em movimento contínuo, camada decorativa
 * `absolute inset-0` pro container do pai (mesmo contrato dos outros
 * componentes do grupo "backgrounds": StarsBackground, ShootingStars).
 * Adaptado de cuicui.day (other/patterns/moving-bands), MIT.
 *
 * Diferente em espécie do GridPattern (padrão SVG estático repetido):
 * aqui o gradiente listrado se desloca via `background-position` animado,
 * produzindo um efeito de movimento contínuo — não cabe como `type` a mais
 * do GridPattern (ver comentário no cn-registry.tsx sobre o que foi/não foi
 * absorvido na leva cuicui-other-01).
 *
 * Adaptações:
 * - `rgb(126,126,126,alpha)` hardcoded → `color-mix(in srgb, ${color} X%, transparent)`
 *   sobre o token `--ks-patina` por padrão — mantém o gradiente reativo ao tema
 *   sem cor crua. `color-mix()` é a única forma de variar alpha em runtime sobre
 *   um valor de cor arbitrário (token ou não) sem duplicar a paleta em rgba.
 * - Delay/nome do keyframe prefixado (`ks-moving-bands`) pra não colidir com
 *   outros componentes que também injetam `<style>` local (mesmo padrão já
 *   usado em `DynamicSquareBackground.tsx`).
 */
import { cn } from "@/lib/utils";

import type { MovingBandsProps } from "./moving-bands.types";

// Duração de um ciclo completo do deslocamento do gradiente — loop ambiente de
// fundo, fora da escala de `--ks-motion-*` (essa cobre micro-interações de UI
// na casa dos 80-500ms, não loops decorativos de segundos). Constante de módulo
// documentada, mesmo padrão já usado em TILE_ANIMATION_DURATION
// (DynamicSquareBackground.tsx).
const BAND_ANIMATION_DURATION_S = 4;

function bandStop(color: string, alphaPercent: number): string {
  return `color-mix(in srgb, ${color} ${alphaPercent}%, transparent)`;
}

export function MovingBands({ size = 20, color = "var(--ks-patina)", className, style }: MovingBandsProps) {
  return (
    <>
      <style>{`
        @keyframes ks-moving-bands {
          0% { background-position: 0 0; }
          100% { background-position: ${size}px ${size}px; }
        }
      `}</style>
      <div
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-0", className)}
        style={{
          background: `linear-gradient(135deg, ${bandStop(color, 30)} 25%, ${bandStop(color, 10)} 25%, ${bandStop(color, 10)} 50%, ${bandStop(color, 30)} 50%, ${bandStop(color, 30)} 75%, ${bandStop(color, 10)} 75%, ${bandStop(color, 10)} 100%)`,
          backgroundSize: `${size}px ${size}px`,
          animationName: "ks-moving-bands",
          animationDuration: `${BAND_ANIMATION_DURATION_S}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          ...style,
        }}
      />
    </>
  );
}
