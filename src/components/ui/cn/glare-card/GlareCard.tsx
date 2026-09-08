"use client";
/**
 * GlareCard — cartão "holográfico" (efeito foil de card de coleção): tilt
 * leve no ponteiro + camadas de rainbow / diagonal / shade que reagem à
 * posição do cursor via CSS vars. Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display" — não tem primo no CN (nem `tilt-card` nem `glass-card` fazem
 * o brilho iridescente).
 *
 * Adaptações:
 * - A paleta do foil (rainbow rgb, `#0e152e`, `hsl(180,10%,60%)`, o SVG
 *   `--foil-svg`, os brancos de `--shade`/glare) fica LITERAL: é o efeito
 *   holográfico em si, não superfície de UI — mesma exceção de
 *   "glare/reflexo literal independente do tema" do CLAUDE.md.
 * - Corpo do card `bg-slate-950` → `bg-graphite` (superfície escura
 *   tokenizada). `border-slate-800` → `border-rule`.
 * - `--radius: 48px` mantido (acima do teto da escala CN = 28px;
 *   `above scale maximum` — é a estética de trading-card, raio grande de
 *   propósito).
 * - `console.log(state.current)` dentro de `updateStyles` (debug esquecido
 *   na origem) removido.
 * - `containerStyle`/`backgroundStyle` tipados com `React.CSSProperties`
 *   em vez de `as any`.
 */
import type React from "react";
import { useRef } from "react";

import { cn } from "@/lib/utils";

import type { GlareCardProps } from "./glare-card.types";

// Todos os literais abaixo são o efeito foil holográfico — no token equivalent.
const CONTAINER_STYLE = {
  "--m-x": "50%",
  "--m-y": "50%",
  "--r-x": "0deg",
  "--r-y": "0deg",
  "--bg-x": "50%",
  "--bg-y": "50%",
  "--duration": "300ms",
  "--foil-size": "100%",
  "--opacity": "0",
  "--radius": "48px",
  "--easing": "ease",
  "--transition": "var(--duration) var(--easing)",
} as React.CSSProperties;

const BACKGROUND_STYLE = {
  "--step": "5%",
  "--foil-svg":
    "url(\"data:image/svg+xml,%3Csvg width='26' height='26' viewBox='0 0 26 26' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2.99994 3.419C2.99994 3.419 21.6142 7.43646 22.7921 12.153C23.97 16.8695 3.41838 23.0306 3.41838 23.0306' stroke='white' stroke-width='5' stroke-miterlimit='3.86874' stroke-linecap='round' style='mix-blend-mode:darken'/%3E%3C/svg%3E\")",
  "--pattern": "var(--foil-svg) center/100% no-repeat",
  "--rainbow":
    "repeating-linear-gradient( 0deg,rgb(255,119,115) calc(var(--step) * 1),rgba(255,237,95,1) calc(var(--step) * 2),rgba(168,255,95,1) calc(var(--step) * 3),rgba(131,255,247,1) calc(var(--step) * 4),rgba(120,148,255,1) calc(var(--step) * 5),rgb(216,117,255) calc(var(--step) * 6),rgb(255,119,115) calc(var(--step) * 7) ) 0% var(--bg-y)/200% 700% no-repeat",
  "--diagonal":
    "repeating-linear-gradient( 128deg,#0e152e 0%,hsl(180,10%,60%) 3.8%,hsl(180,10%,60%) 4.5%,hsl(180,10%,60%) 5.2%,#0e152e 10%,#0e152e 12% ) var(--bg-x) var(--bg-y)/300% no-repeat",
  "--shade":
    "radial-gradient( farthest-corner circle at var(--m-x) var(--m-y),rgba(255,255,255,0.1) 12%,rgba(255,255,255,0.15) 20%,rgba(255,255,255,0.25) 120% ) var(--bg-x) var(--bg-y)/300% no-repeat",
  backgroundBlendMode: "hue, hue, hue, overlay",
} as React.CSSProperties;

export function GlareCard({ children, className }: GlareCardProps) {
  const isPointerInside = useRef(false);
  const refElement = useRef<HTMLDivElement>(null);
  const state = useRef({
    glare: { x: 50, y: 50 },
    background: { x: 50, y: 50 },
    rotate: { x: 0, y: 0 },
  });

  const updateStyles = () => {
    if (!refElement.current) return;
    const { background, rotate, glare } = state.current;
    refElement.current.style.setProperty("--m-x", `${glare.x}%`);
    refElement.current.style.setProperty("--m-y", `${glare.y}%`);
    refElement.current.style.setProperty("--r-x", `${rotate.x}deg`);
    refElement.current.style.setProperty("--r-y", `${rotate.y}deg`);
    refElement.current.style.setProperty("--bg-x", `${background.x}%`);
    refElement.current.style.setProperty("--bg-y", `${background.y}%`);
  };

  return (
    <div
      style={CONTAINER_STYLE}
      className="relative isolate [aspect-ratio:17/21] w-[320px] transition-transform delay-[var(--delay)] duration-[var(--duration)] ease-[var(--easing)] will-change-transform [contain:layout_style] [perspective:600px]"
      ref={refElement}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const position = { x: event.clientX - rect.left, y: event.clientY - rect.top };
        const percentage = { x: (100 / rect.width) * position.x, y: (100 / rect.height) * position.y };
        const delta = { x: percentage.x - 50, y: percentage.y - 50 };

        const { background, rotate, glare } = state.current;
        background.x = 50 + percentage.x / 4 - 12.5;
        background.y = 50 + percentage.y / 3 - 16.67;
        rotate.x = -(delta.x / 3.5) * 0.4;
        rotate.y = (delta.y / 2) * 0.4;
        glare.x = percentage.x;
        glare.y = percentage.y;
        updateStyles();
      }}
      onPointerEnter={() => {
        isPointerInside.current = true;
        setTimeout(() => {
          if (isPointerInside.current) refElement.current?.style.setProperty("--duration", "0s");
        }, 300);
      }}
      onPointerLeave={() => {
        isPointerInside.current = false;
        refElement.current?.style.removeProperty("--duration");
        refElement.current?.style.setProperty("--r-x", "0deg");
        refElement.current?.style.setProperty("--r-y", "0deg");
      }}
    >
      <div className="grid h-full origin-center [transform:rotateY(var(--r-x))_rotateX(var(--r-y))] overflow-hidden rounded-[var(--radius)] border border-rule transition-transform delay-[var(--delay)] duration-[var(--duration)] ease-[var(--easing)] will-change-transform hover:filter-none hover:[--duration:200ms] hover:[--easing:linear] hover:[--opacity:0.6]">
        <div className="grid h-full w-full mix-blend-soft-light [clip-path:inset(0_0_0_0_round_var(--radius))] [grid-area:1/1]">
          <div className={cn("h-full w-full bg-graphite", className)}>{children}</div>
        </div>
        <div className="transition-background will-change-background grid h-full w-full opacity-[var(--opacity)] mix-blend-soft-light transition-opacity delay-[var(--delay)] duration-[var(--duration)] ease-[var(--easing)] [background:radial-gradient(farthest-corner_circle_at_var(--m-x)_var(--m-y),_rgba(255,255,255,0.8)_10%,_rgba(255,255,255,0.65)_20%,_rgba(255,255,255,0)_90%)] [clip-path:inset(0_0_1px_0_round_var(--radius))] [grid-area:1/1]" />
        <div
          className="will-change-background relative grid h-full w-full opacity-[var(--opacity)] mix-blend-color-dodge transition-opacity [background:var(--pattern),_var(--rainbow),_var(--diagonal),_var(--shade)] [background-blend-mode:hue_hue_hue_overlay] [clip-path:inset(0_0_1px_0_round_var(--radius))] [grid-area:1/1] after:bg-[inherit] after:[background-size:var(--foil-size),_200%_400%,_800%,_200%] after:[background-position:center,_0%_var(--bg-y),_calc(var(--bg-x)*_-1)_calc(var(--bg-y)*_-1),_var(--bg-x)_var(--bg-y)] after:[background-blend-mode:soft-light,_hue,_hard-light] after:mix-blend-exclusion after:content-['']"
          style={BACKGROUND_STYLE}
        />
      </div>
    </div>
  );
}
