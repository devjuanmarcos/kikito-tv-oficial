"use client";
/**
 * Equalizer — curva de resposta de frequência de um equalizador de áudio,
 * com pontos SVG arrastáveis (ponteiro) que ajustam o ganho (dB) de cada
 * banda; a curva é uma spline suave (Bézier cúbica) entre os pontos.
 * Adaptado de cuicui.day (other/equalizer/equalizer), MIT. Componente novo,
 * grupo "display" — diferente de `audio-waveform` (visualização estática de
 * onda), aqui é um controle interativo de EQ.
 *
 * Adaptações:
 * - Fonte separava estado (`points`/`setPoints` "furados" de fora, dono no
 *   pai) da lógica de render. Aqui o componente é autocontido — estado
 *   interno via `useState(defaultBands)`, com `onChange` opcional pra quem
 *   consumir precisar ler o valor (mesmo padrão dos outros componentes
 *   "novo" deste batch, ex. `cookie-banner`/`battery-indicator`). O botão
 *   "Reset" que a origem só tinha na página de exemplo (`.variant.tsx`)
 *   virou prop opcional `showReset` no componente de verdade.
 * - `rgb(34, 197, 94)` (verde cru da curva/gradiente) -> `var(--ks-primary)`
 *   (fallback CSS var, mesmo padrão já usado em `AreaChart`/`AudioWaveform`
 *   pra cor de traço/gradiente dentro de `<svg>`).
 * - `stroke="currentColor" strokeOpacity={0.1}` (linhas de grade) ->
 *   `var(--ks-rule)` explícito, evitando depender de herdar `currentColor`
 *   de um ancestral.
 * - `fill="white"` (bolinhas arrastáveis) -> `var(--ks-lacquer-deep)` (a
 *   mesma CSS var que `bg-canvas` resolve, ver token de Cores no
 *   CLAUDE.md; miolo) +
 *   contorno `var(--ks-primary)` — mantém o contraste do ponto em qualquer
 *   tema em vez de fixar branco.
 * - `className="text-xs fill-muted-foreground"` em `<text>` (vocabulário
 *   shadcn, não existe em `cn/`) -> `fill="var(--ks-text-faint)"` +
 *   `fontSize` explícito batendo com `--text-body-caption` (12px).
 * - Labels de frequência fora do SVG: `text-xs text-muted-foreground` ->
 *   `.body-caption text-muted`.
 * - Botão "Reset": `rounded-full border border-neutral-500/20
 *   hover:bg-neutral-400/20 py-2 px-4` -> `rounded-(--radius-pill)
 *   border-(length:--border-width-hairline) border-rule hover:bg-raised
 *   py-(--spacing-sm) px-(--spacing-lg)` + `.body-callout`.
 */
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

import { cn } from "@/lib/utils";

import type { EqualizerBand, EqualizerProps } from "./equalizer.types";

const DEFAULT_BANDS: EqualizerBand[] = [
  { freq: 60, gain: 0 },
  { freq: 150, gain: 0 },
  { freq: 400, gain: 0 },
  { freq: 1000, gain: 0 },
  { freq: 2400, gain: 0 },
  { freq: 15000, gain: 0 },
];

// padding interno do SVG (px) — espaço reservado pros rótulos de dB/frequência
const PADDING = 40;

type RenderPoint = EqualizerBand & { x: number; y: number };

function formatFreqLabel(freq: number): string {
  return freq >= 1000 ? `${freq / 1000}KHz` : `${freq}Hz`;
}

export function Equalizer({
  defaultBands = DEFAULT_BANDS,
  maxDb = 12,
  minDb = -12,
  onChange,
  showReset = true,
  className,
}: EqualizerProps) {
  const [bands, setBands] = useState<EqualizerBand[]>(defaultBands);
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [activePoint, setActivePoint] = useState<number | null>(null);

  useEffect(() => {
    const updateDimensions = () => {
      if (!containerRef.current) return;
      const { width } = containerRef.current.getBoundingClientRect();
      setDimensions({ width, height: width / 2 });
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const totalRange = maxDb - minDb;
  const yRange = dimensions.height - PADDING * 2;

  const renderPoints: RenderPoint[] = bands.map((band, i) => {
    const x = PADDING + ((dimensions.width - PADDING * 2) * i) / Math.max(bands.length - 1, 1);
    const ratio = (band.gain - minDb) / totalRange;
    const y = PADDING + (1 - ratio) * yRange;
    return { ...band, x, y };
  });

  const updateGainFromPointerY = (index: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const y = Math.max(PADDING, Math.min(rect.height - PADDING, clientY - rect.top));
    const ratio = 1 - (y - PADDING) / yRange;
    const newGain = Math.min(maxDb, Math.max(minDb, ratio * totalRange + minDb));

    setBands((current) => {
      const next = current.map((band, i) => (i === index ? { ...band, gain: newGain } : band));
      onChange?.(next);
      return next;
    });
  };

  const handlePointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (activePoint === null) return;
    updateGainFromPointerY(activePoint, e.clientY);
  };

  const handleReset = () => {
    setBands((current) => {
      const next = current.map((band) => ({ ...band, gain: 0 }));
      onChange?.(next);
      return next;
    });
  };

  const curvePath = renderPoints.length
    ? `M ${renderPoints[0].x} ${renderPoints[0].y} ${renderPoints
        .map((point, i) => {
          if (i === 0) return "";
          const prev = renderPoints[i - 1];
          const cx1 = prev.x + (point.x - prev.x) / 3;
          const cx2 = point.x - (point.x - prev.x) / 3;
          return `C ${cx1} ${prev.y} ${cx2} ${point.y} ${point.x} ${point.y}`;
        })
        .join(" ")}`
    : "";

  const lastPoint = renderPoints.at(-1);
  const gradientPath =
    curvePath && lastPoint
      ? `${curvePath} L ${lastPoint.x} ${dimensions.height} L ${renderPoints[0].x} ${dimensions.height} Z`
      : "";

  return (
    <div className={cn("h-full w-full space-y-(--spacing-lg) select-none", className)}>
      {showReset && (
        <div className="flex items-center justify-center">
          <button
            className="body-callout rounded-(--radius-pill) border-(length:--border-width-hairline) border-rule px-(--spacing-lg) py-(--spacing-sm) transition-colors hover:bg-raised"
            onClick={handleReset}
            type="button"
          >
            Reset
          </button>
        </div>
      )}
      <div className="relative" ref={containerRef} style={{ height: `${dimensions.height}px` }}>
        <svg
          className="h-full w-full"
          height={dimensions.height}
          onPointerLeave={() => setActivePoint(null)}
          onPointerMove={handlePointerMove}
          onPointerUp={() => setActivePoint(null)}
          ref={svgRef}
          width={dimensions.width}
        >
          <title>Equalizador</title>
          {renderPoints.map((point) => (
            <line
              key={`grid-${point.freq}`}
              stroke="var(--ks-rule)"
              x1={point.x}
              x2={point.x}
              y1={PADDING}
              y2={dimensions.height}
            />
          ))}

          <defs>
            <linearGradient id="equalizer-curve-gradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--ks-primary)" stopOpacity="0.2" />
              <stop offset="100%" stopColor="var(--ks-primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={gradientPath} fill="url(#equalizer-curve-gradient)" />
          <path d={curvePath} fill="none" stroke="var(--ks-primary)" strokeWidth={2} />

          {renderPoints.map((point, i) => (
            <circle
              cursor="pointer"
              cx={point.x}
              cy={point.y}
              fill="var(--ks-lacquer-deep)"
              key={point.freq}
              onPointerDown={() => setActivePoint(i)}
              r={5}
              stroke="var(--ks-primary)"
              strokeWidth={2}
            />
          ))}

          <text fill="var(--ks-text-faint)" fontSize={12} x="0" y="16">
            +{maxDb}dB
          </text>
          <text fill="var(--ks-text-faint)" fontSize={12} x="0" y={dimensions.height - 4}>
            {minDb}dB
          </text>
        </svg>

        <div className="absolute right-0 bottom-0 left-0 flex translate-y-(--spacing-lg) justify-between px-[40px]">
          {bands.map((band) => (
            <span className="body-caption text-muted" key={band.freq}>
              {formatFreqLabel(band.freq)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
