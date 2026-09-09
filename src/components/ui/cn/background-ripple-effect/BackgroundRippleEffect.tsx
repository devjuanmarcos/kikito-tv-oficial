"use client";
/**
 * BackgroundRippleEffect — grade de células que, ao clicar numa, propaga um
 * flash de opacidade/escala em onda pras vizinhas (delay proporcional à
 * distância). Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "backgrounds". Keyframe `cell-ripple` adicionado a `tailwind.config.ts`
 * (não existia, precisa pro `animate-cell-ripple`).
 *
 * Adaptações:
 * - `--cell-border-color`/`--cell-fill-color`/`--cell-shadow-color`
 *   (`var(--color-neutral-300/700)` com bloco `dark:` duplicado pra
 *   inverter) -> `var(--ks-rule)`/`var(--ks-lacquer-raised)`/
 *   `var(--ks-text-muted)` — já reagem ao tema sozinhos (são vars que já
 *   apontam pro par claro/escuro certo), então o bloco `dark:[...]`
 *   inteiro da origem virou desnecessário e foi removido.
 * - `opacity-600` (classe inválida, fora da escala 0-100 do Tailwind,
 *   virava no-op) removida.
 * - `const ref = useRef<any>(null)` no componente raiz nunca era lido em
 *   lugar nenhum (dead code) — removido.
 */
import type React from "react";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";

import type { BackgroundRippleEffectProps } from "./background-ripple-effect.types";

type CellStyle = React.CSSProperties & { "--delay"?: string; "--duration"?: string };

interface DivGridProps {
  className?: string;
  rows: number;
  cols: number;
  cellSize: number;
  clickedCell: { row: number; col: number } | null;
  onCellClick: (row: number, col: number) => void;
}

function DivGrid({ className, rows, cols, cellSize, clickedCell, onCellClick }: DivGridProps) {
  const cells = useMemo(() => Array.from({ length: rows * cols }, (_, idx) => idx), [rows, cols]);

  const gridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
    gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
    width: cols * cellSize,
    height: rows * cellSize,
    marginInline: "auto",
  };

  return (
    <div className={cn("relative z-[3]", className)} style={gridStyle}>
      {cells.map((idx) => {
        const rowIdx = Math.floor(idx / cols);
        const colIdx = idx % cols;
        const distance = clickedCell ? Math.hypot(clickedCell.row - rowIdx, clickedCell.col - colIdx) : 0;
        const delay = clickedCell ? Math.max(0, distance * 55) : 0;
        const duration = 200 + distance * 80;
        const style: CellStyle = clickedCell ? { "--delay": `${delay}ms`, "--duration": `${duration}ms` } : {};

        return (
          <button
            key={idx}
            type="button"
            aria-label={`Célula ${rowIdx}, ${colIdx}`}
            className={cn(
              // border-[0.5px]: sub-hairline (abaixo do --border-width-hairline de 1px) — a malha
              // de células precisa de uma linha mais fina que o contorno normal pra não virar grade
              // pesada; fora da escala de --border-width-* por design, ver CLAUDE.md §Bordas.
              "cell relative border-[0.5px] border-rule bg-raised opacity-40 transition-opacity duration-150 will-change-transform hover:opacity-80 dark:shadow-[0px_0px_40px_1px_var(--ks-text-muted)_inset]",
              clickedCell && "animate-cell-ripple [animation-fill-mode:none]"
            )}
            style={style}
            onClick={() => onCellClick(rowIdx, colIdx)}
          />
        );
      })}
    </div>
  );
}

export function BackgroundRippleEffect({ rows = 8, cols = 27, cellSize = 56 }: BackgroundRippleEffectProps) {
  const [clickedCell, setClickedCell] = useState<{ row: number; col: number } | null>(null);
  const [rippleKey, setRippleKey] = useState(0);

  return (
    <div className="absolute inset-0 h-full w-full">
      <div className="relative h-auto w-auto overflow-hidden">
        <DivGrid
          key={`base-${rippleKey}`}
          className="mask-radial-from-20% mask-radial-at-top"
          rows={rows}
          cols={cols}
          cellSize={cellSize}
          clickedCell={clickedCell}
          onCellClick={(row, col) => {
            setClickedCell({ row, col });
            setRippleKey((k) => k + 1);
          }}
        />
      </div>
    </div>
  );
}
