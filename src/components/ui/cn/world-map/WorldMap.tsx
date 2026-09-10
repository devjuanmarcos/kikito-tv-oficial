"use client";
/**
 * WorldMap — mapa-múndi pontilhado (SVG gerado pelo `dotted-map`) com arcos
 * animados entre pares de coordenadas e pontos pulsantes nas pontas.
 * Adaptado da Aceternity UI, origem `world-map` (ver
 * `docs/component-import/aceternity-heavy/PLAN.md`). Componente novo, grupo
 * "display" — nenhum componente CN desenha mapa (o `globe`/`3d-globe` são
 * globo 3D, coisa diferente).
 *
 * Adaptações:
 * - `useTheme` de `next-themes` — mantido (já é dep do projeto, usado em
 *   `cn-header`/`cn-theme-toggle`).
 * - Container `bg-white dark:bg-black` → `bg-canvas`; `rounded-lg` →
 *   `rounded-(--radius-lg)`.
 * - `lineColor` default `#0ea5e9` → `var(--ks-info)` (entra em `<stop>` e
 *   `<circle fill>`, que resolvem CSS var).
 * - `map.getSVG({ backgroundColor: black/white })` → `"transparent"` (o
 *   mapa passa a compor sobre `bg-canvas`).
 * - `new DottedMap(...)` e `getSVG(...)` movidos pra `useMemo` (a origem
 *   recriava a cada render).
 * - Arco `motion.path` `duration: 1` → const `ARC_DRAW` (acima do teto de
 *   `--ks-motion-*`, é revelação deliberada, timing de origem 1:1).
 * - EXCEÇÃO documentada: `color` do `dotted-map` (`#FFFFFF40`/`#00000040`
 *   por tema) fica hex literal — é embutido num SVG data-URI gerado em
 *   string, não alcança CSS var (mesma classe do `fillStyle` de canvas
 *   2D). São os neutros de contorno por tema, equivalem a `--ks-rule`.
 * - `<img>` do data-URI: `next/image` não serve data-URI de SVG dinâmico —
 *   `eslint-disable` documentado.
 */
import DottedMap from "dotted-map";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { useMemo } from "react";

import { cn } from "@/lib/utils";

import type { WorldMapProps } from "./world-map.types";

// revelação do arco — 1s, timing de origem (Aceternity) 1:1; acima do teto de
// --ks-motion-* (0.5s), é desenho deliberado ponta a ponta, não micro-interação.
const ARC_DRAW = { duration: 1, ease: "easeOut" } as const;

const projectPoint = (lat: number, lng: number) => ({
  x: (lng + 180) * (800 / 360),
  y: (90 - lat) * (400 / 180),
});

const createCurvedPath = (start: { x: number; y: number }, end: { x: number; y: number }) => {
  const midX = (start.x + end.x) / 2;
  const midY = Math.min(start.y, end.y) - 50;
  return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
};

export function WorldMap({ dots = [], lineColor = "var(--ks-info)", className }: WorldMapProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const svgMap = useMemo(() => {
    const map = new DottedMap({ height: 100, grid: "diagonal" });
    return map.getSVG({
      radius: 0.22,
      // exceção: cor embutida em SVG data-URI gerado em string, não alcança CSS var;
      // neutros de contorno por tema, equivalem a --ks-rule
      color: isDark ? "#FFFFFF40" : "#00000040",
      shape: "circle",
      backgroundColor: "transparent",
    });
  }, [isDark]);

  return (
    <div className={cn("relative aspect-[2/1] w-full rounded-(--radius-lg) bg-canvas font-sans", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- data-URI de SVG dinâmico, next/image não serve */}
      <img
        src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`}
        className="pointer-events-none h-full w-full [mask-image:linear-gradient(to_bottom,transparent,white_10%,white_90%,transparent)] select-none"
        alt="Mapa-múndi pontilhado"
        height="495"
        width="1056"
        draggable={false}
      />
      <svg viewBox="0 0 800 400" className="pointer-events-none absolute inset-0 h-full w-full select-none">
        {dots.map((dot, i) => {
          const startPoint = projectPoint(dot.start.lat, dot.start.lng);
          const endPoint = projectPoint(dot.end.lat, dot.end.lng);
          return (
            <motion.path
              key={`arc-${i}`}
              d={createCurvedPath(startPoint, endPoint)}
              fill="none"
              stroke="url(#ks-worldmap-arc)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...ARC_DRAW, delay: 0.5 * i }}
            />
          );
        })}

        <defs>
          <linearGradient id="ks-worldmap-arc" x1="0%" y1="0%" x2="100%" y2="0%">
            {/* fade pras pontas — stopOpacity 0, a cor em si é irrelevante */}
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="5%" stopColor={lineColor} stopOpacity="1" />
            <stop offset="95%" stopColor={lineColor} stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>

        {dots.map((dot, i) => {
          const s = projectPoint(dot.start.lat, dot.start.lng);
          const e = projectPoint(dot.end.lat, dot.end.lng);
          return (
            <g key={`points-${i}`}>
              {[s, e].map((p, j) => (
                <g key={j}>
                  <circle cx={p.x} cy={p.y} r="2" fill={lineColor} />
                  <circle cx={p.x} cy={p.y} r="2" fill={lineColor} opacity="0.5">
                    <animate attributeName="r" from="2" to="8" dur="1.5s" begin="0s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="0.5" to="0" dur="1.5s" begin="0s" repeatCount="indefinite" />
                  </circle>
                </g>
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
