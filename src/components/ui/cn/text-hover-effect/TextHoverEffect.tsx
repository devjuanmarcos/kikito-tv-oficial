"use client";
/**
 * TextHoverEffect — texto vetorial em 3 camadas: contorno estático, contorno
 * que se "desenha" (stroke-dash) na montagem, e preenchimento em gradiente
 * revelado só sob uma máscara radial que segue o cursor. Adaptado da
 * Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`). Componente
 * novo, grupo "display" — mecanismo (SVG stroke + máscara radial por
 * ponteiro) não tem primo em `text-shine`/`text-gradient` (ambos CSS
 * `background-clip`).
 *
 * Adaptações:
 * - `id`s fixos (`textGradient`/`revealMask`/`textMask`) colidiam entre
 *   múltiplas instâncias na mesma página → `useId()`.
 * - `stroke-neutral-200 dark:stroke-neutral-800` → `var(--ks-rule)` (token
 *   de borda, reativo ao tema — o bloco `dark:` da origem some).
 * - Stops do gradiente (`#eab308 #ef4444 #3b82f6 #06b6d4 #8b5cf6`) →
 *   accent tokens da marca (kinpaku/danger/info/patina/violet) via
 *   `var(--ks-*)`, mesma paleta multi-tom já usada noutros efeitos.
 * - `font-[helvetica] text-7xl` → `fontSize` no espaço do `viewBox`
 *   (prop, default 56). Não é tipografia de página — é calibração ao
 *   espaço de coordenadas do SVG, documentada como escala própria.
 * - `cursor.x/y` iniciados em `{0,0}` e comparados com `!== null` (nunca
 *   nulos) → estado só atualiza a máscara quando `hovered`.
 */
import { motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { TextHoverEffectProps } from "./text-hover-effect.types";

// desenho do contorno do texto — loop de 4s, timing de origem (Aceternity) 1:1;
// acima do teto de --ks-motion-* (0.5s), é animação ambiente contínua.
const STROKE_DRAW = { duration: 4, ease: "easeInOut" } as const;

export function TextHoverEffect({ text, duration = 0, fontSize = 56, className }: TextHoverEffectProps) {
  const uid = useId().replace(/[:]/g, "");
  const gradientId = `ks-the-grad-${uid}`;
  const maskGradientId = `ks-the-mask-grad-${uid}`;
  const maskId = `ks-the-mask-${uid}`;

  const svgRef = useRef<SVGSVGElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" });

  useEffect(() => {
    if (!svgRef.current || !hovered) return;
    const rect = svgRef.current.getBoundingClientRect();
    const cx = ((cursor.x - rect.left) / rect.width) * 100;
    const cy = ((cursor.y - rect.top) / rect.height) * 100;
    setMaskPosition({ cx: `${cx}%`, cy: `${cy}%` });
  }, [cursor, hovered]);

  const textProps = {
    x: "50%",
    y: "50%",
    textAnchor: "middle" as const,
    dominantBaseline: "middle" as const,
    strokeWidth: 0.3,
    style: { fontSize, fontWeight: 700 },
  };

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox="0 0 300 100"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className={cn("select-none", className)}
    >
      <defs>
        <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" cx="50%" cy="50%" r="25%">
          {hovered && (
            <>
              <stop offset="0%" stopColor="var(--ks-kinpaku)" />
              <stop offset="25%" stopColor="var(--ks-danger)" />
              <stop offset="50%" stopColor="var(--ks-info)" />
              <stop offset="75%" stopColor="var(--ks-patina)" />
              <stop offset="100%" stopColor="var(--ks-violet)" />
            </>
          )}
        </linearGradient>

        <motion.radialGradient
          id={maskGradientId}
          gradientUnits="userSpaceOnUse"
          r="20%"
          initial={{ cx: "50%", cy: "50%" }}
          animate={maskPosition}
          transition={{ duration, ease: "easeOut" }}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>
        <mask id={maskId}>
          <rect x="0" y="0" width="100%" height="100%" fill={`url(#${maskGradientId})`} />
        </mask>
      </defs>

      <text
        {...textProps}
        className="fill-transparent [stroke:var(--ks-rule)]"
        style={{ ...textProps.style, opacity: hovered ? 0.7 : 0 }}
      >
        {text}
      </text>
      <motion.text
        {...textProps}
        className="fill-transparent [stroke:var(--ks-rule)]"
        initial={{ strokeDashoffset: 1000, strokeDasharray: 1000 }}
        animate={{ strokeDashoffset: 0, strokeDasharray: 1000 }}
        transition={STROKE_DRAW}
      >
        {text}
      </motion.text>
      <text {...textProps} stroke={`url(#${gradientId})`} mask={`url(#${maskId})`} className="fill-transparent">
        {text}
      </text>
    </svg>
  );
}
