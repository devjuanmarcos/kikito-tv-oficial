"use client";
/**
 * variant="bounce-dots"|"slide-dots"|"morph-arrow"|"shimmer-text"|"pulse-text":
 * adaptados da Aceternity UI (`LoaderOne`..`LoaderFive`, ver
 * `docs/component-import/aceternity/PLAN.md`). Decision-0: NÃO viram
 * componente novo — são só mais formas visuais de "indicador de
 * carregamento", exatamente o conceito que `Spinner` já cobre
 * (`ring`/`orbital`); um `LoaderComponent` separado duplicaria a API
 * (size/intent/label) que o Spinner já tem.
 *
 * Cores: `border-neutral-300 bg-gradient-to-b from-neutral-400 to-neutral-300`
 * (dots) -> `bg-current` + `border-current/30`, reaproveitando os 4 tons de
 * intent já definidos em `ORBITAL_INTENT_CLS`. `stroke-neutral-500 ...
 * dark:stroke-neutral-100` (seta) -> `stroke-current` via as mesmas classes
 * `text-*`. `--fill-initial/--fill-final` (yellow-300/500) -> `var(--ks-lacquer)`
 * / `var(--ks-patina)` (preenchimento parte do fundo, termina na cor de marca).
 * `text-[#00e571]/50` / `text-[#8b00ff]/50` (glitch cromático do texto) ->
 * `text-success/50` / `text-violet/50`, mesma dupla de acentos usada alhures
 * pra duplicidade visual sem introduzir hex novo. `--shadow-color`
 * (neutral-500/neutral-100) -> `var(--ks-text)` (já reage ao tema sozinho).
 */
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

import type { SpinnerIntent, SpinnerProps, SpinnerSize, SpinnerVariant } from "./spinner.types";

// border-[2.5px] (lg): fora da escala de --border-width-* (só cobre 1/1.5/2/3/4px) —
// exceção rara demais pra token próprio, ver CLAUDE.md §Bordas.
const SIZE_CLS: Record<SpinnerSize, string> = {
  xs: "w-3 h-3 border-(length:--border-width-thin)",
  sm: "w-4 h-4 border-(length:--border-width-base)",
  md: "w-5 h-5 border-(length:--border-width-base)",
  lg: "w-7 h-7 border-[2.5px]",
  xl: "w-10 h-10 border-(length:--border-width-thick)",
};

// opacidade no border: sem token dedicado pra "trilho" (trough) de um anel giratório —
// border-*-soft não existe (os pares soft são bg/text, não border), então a trilha
// esmaecida por trás do arco ativo precisa ser mesmo opacidade ad-hoc
const INTENT_CLS: Record<SpinnerIntent, string> = {
  primary: "border-patina/25 border-t-patina",
  secondary: "border-kinpaku/25 border-t-kinpaku",
  neutral: "border-faint/20 border-t-faint",
  current: "border-current/20 border-t-current",
};

// variant="orbital": mesmo wrapper de tamanho de SIZE_CLS, sem borda (dots via bg-current,
// não anel) — origem: spinner-07.tsx do shadcndashboard (núcleo pulsante + satélite orbitando).
const ORBITAL_WRAP_SIZE: Record<SpinnerSize, string> = {
  xs: "w-3 h-3",
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-7 h-7",
  xl: "w-10 h-10",
};

// bg-current em vez de border-*: dots sólidos precisam de cor de preenchimento, não de borda —
// mesmas 4 cores de INTENT_CLS, só como text-* pra bg-current herdar certo.
const ORBITAL_INTENT_CLS: Record<SpinnerIntent, string> = {
  primary: "text-patina",
  secondary: "text-kinpaku",
  neutral: "text-faint",
  current: "text-current",
};

// bounce-dots / slide-dots: diâmetro do dot + gap por tamanho, escala própria
// do componente (não é spacing estrutural genérico, ver CLAUDE.md §Spacing).
const DOTS_SIZE_CLS: Record<SpinnerSize, { dot: string; gap: string }> = {
  xs: { dot: "w-1.5 h-1.5", gap: "gap-1" },
  sm: { dot: "w-2 h-2", gap: "gap-1.5" },
  md: { dot: "w-3 h-3", gap: "gap-2" },
  lg: { dot: "w-4 h-4", gap: "gap-2.5" },
  xl: { dot: "w-5 h-5", gap: "gap-3" },
};

// morph-arrow: SVG precisa de dimensão própria por tamanho (não reaproveita
// SIZE_CLS/ORBITAL_WRAP_SIZE — a seta é bem maior que os outros variants).
const ARROW_SIZE_CLS: Record<SpinnerSize, string> = {
  xs: "w-8 h-8",
  sm: "w-10 h-10",
  md: "w-14 h-14",
  lg: "w-16 h-16",
  xl: "w-20 h-20",
};

// shimmer-text / pulse-text: o "tamanho" aqui é a escala tipográfica do
// texto animado, não um ícone — mapeado pra tokens de tipografia (nunca text-[Npx]).
const TEXT_SIZE_CLS: Record<SpinnerSize, string> = {
  xs: "text-body-caption",
  sm: "text-body-callout",
  md: "text-body-paragraph",
  lg: "text-body-title",
  xl: "text-heading-05",
};

function bounceDotsTransition(index: number) {
  return { duration: 1, repeat: Infinity, repeatType: "loop" as const, delay: index * 0.2, ease: "easeInOut" as const };
}

function BounceDotsSpinner({ size, intent }: { size: SpinnerSize; intent: SpinnerIntent }) {
  const { dot, gap } = DOTS_SIZE_CLS[size];
  return (
    <span className={cn("inline-flex items-center", gap, ORBITAL_INTENT_CLS[intent])} aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          initial={{ y: 0 }}
          animate={{ y: [0, "50%", 0] }}
          transition={bounceDotsTransition(i)}
          className={cn("rounded-full border-(length:--border-width-thin) border-current/40 bg-current", dot)}
        />
      ))}
    </span>
  );
}

function slideDotsTransition(delay: number) {
  return { duration: 2, repeat: Infinity, repeatType: "loop" as const, delay, ease: "easeInOut" as const };
}

function SlideDotsSpinner({ size, intent }: { size: SpinnerSize; intent: SpinnerIntent }) {
  const { dot } = DOTS_SIZE_CLS[size];
  return (
    <span className={cn("inline-flex items-center", ORBITAL_INTENT_CLS[intent])} aria-hidden="true">
      {[0, 0.4, 0.8].map((delay, i) => (
        <motion.span
          key={delay}
          initial={{ x: 0 }}
          animate={{ x: [0, "150%", 0] }}
          transition={slideDotsTransition(delay)}
          className={cn("rounded-full bg-current shadow-md", dot, i > 0 && "-ml-1")}
        />
      ))}
    </span>
  );
}

function MorphArrowSpinner({ size, intent }: { size: SpinnerSize; intent: SpinnerIntent }) {
  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        ARROW_SIZE_CLS[size],
        ORBITAL_INTENT_CLS[intent],
        "stroke-current [--fill-final:var(--ks-patina)] [--fill-initial:var(--ks-lacquer)]"
      )}
      aria-hidden="true"
    >
      <motion.path
        initial={{ pathLength: 0, fill: "var(--fill-initial)" }}
        animate={{ pathLength: 1, fill: "var(--fill-final)" }}
        transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
        d="M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11"
      />
    </motion.svg>
  );
}

const SHIMMER_GLOW_TRANSITION = {
  duration: 0.5,
  repeat: Infinity,
  repeatType: "reverse" as const,
  ease: "linear" as const,
  times: [0, 0.2, 0.5, 0.8, 1],
};

function ShimmerTextSpinner({ text, size }: { text: string; size: SpinnerSize }) {
  return (
    <div
      className={cn("relative font-bold text-foreground [perspective:1000px]", TEXT_SIZE_CLS[size])}
      role="status"
      aria-label={text}
    >
      <motion.span
        animate={{ skewX: [0, -40, 0], scaleX: [1, 2, 1] }}
        transition={{
          duration: 0.05,
          repeat: Infinity,
          repeatType: "reverse",
          repeatDelay: 2,
          ease: "linear",
          times: [0, 0.2, 0.5, 0.8, 1],
        }}
        className="relative z-20 inline-block"
      >
        {text}
      </motion.span>
      <motion.span
        className="absolute inset-0 text-success/50 blur-[0.5px]"
        animate={{ x: [-2, 4, -3, 1.5, -2], y: [-2, 4, -3, 1.5, -2], opacity: [0.3, 0.9, 0.4, 0.8, 0.3] }}
        transition={SHIMMER_GLOW_TRANSITION}
        aria-hidden="true"
      >
        {text}
      </motion.span>
      <motion.span
        className="absolute inset-0 text-violet/50"
        animate={{ x: [0, 1, -1.5, 1.5, -1, 0], y: [0, -1, 1.5, -0.5, 0], opacity: [0.4, 0.8, 0.3, 0.9, 0.4] }}
        transition={{ ...SHIMMER_GLOW_TRANSITION, duration: 0.8, times: [0, 0.3, 0.6, 0.8, 1] }}
        aria-hidden="true"
      >
        {text}
      </motion.span>
    </div>
  );
}

function PulseTextSpinner({ text, size }: { text: string; size: SpinnerSize }) {
  return (
    <div
      className={cn("font-bold [--shadow-color:var(--ks-text)]", TEXT_SIZE_CLS[size])}
      role="status"
      aria-label={text}
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          className="inline-block text-foreground"
          initial={{ scale: 1, opacity: 0.5 }}
          animate={{
            scale: [1, 1.1, 1],
            textShadow: ["0 0 0 var(--shadow-color)", "0 0 1px var(--shadow-color)", "0 0 0 var(--shadow-color)"],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            repeatType: "loop",
            delay: i * 0.05,
            ease: "easeInOut",
            repeatDelay: 2,
          }}
          aria-hidden="true"
        >
          {char === " " ? " " : char}
        </motion.span>
      ))}
    </div>
  );
}

function RingSpinner({ size, intent }: { size: SpinnerSize; intent: SpinnerIntent }) {
  return (
    <span
      className={cn("rounded-full animate-spin motion-reduce:animate-none", SIZE_CLS[size], INTENT_CLS[intent])}
      aria-hidden="true"
    />
  );
}

function OrbitalSpinner({ size, intent }: { size: SpinnerSize; intent: SpinnerIntent }) {
  return (
    <span
      className={cn("relative inline-block", ORBITAL_WRAP_SIZE[size], ORBITAL_INTENT_CLS[intent])}
      aria-hidden="true"
    >
      {/* núcleo — pulsa via animate-pulse nativo do Tailwind, sem keyframe custom */}
      <span
        className="absolute inset-0 m-auto rounded-full bg-current animate-pulse motion-reduce:animate-none"
        style={{ width: "42%", height: "42%" }}
      />
      {/* satélite — o CONTAINER gira (animate-spin), o dot fica fixo na borda superior dele,
          então o giro do pai é o que produz a órbita, não o dot se movendo sozinho */}
      <span className="absolute inset-0 animate-spin motion-reduce:animate-none" style={{ animationDuration: "1.4s" }}>
        <span
          className="absolute top-0 left-1/2 -translate-x-1/2 rounded-full bg-current"
          style={{ width: "24%", height: "24%" }}
        />
      </span>
    </span>
  );
}

export function Spinner({
  size = "md",
  intent = "primary",
  variant = "ring" as SpinnerVariant,
  label,
  text,
  className,
  style,
}: SpinnerProps) {
  // shimmer-text/pulse-text: o texto animado É o indicador (não um ícone
  // separado com legenda embaixo) — role/aria-label ficam no próprio texto.
  if (variant === "shimmer-text" || variant === "pulse-text") {
    const resolvedText = text ?? "Carregando...";
    return (
      <span className={cn("inline-flex", className)} style={style}>
        {variant === "shimmer-text" ? (
          <ShimmerTextSpinner text={resolvedText} size={size} />
        ) : (
          <PulseTextSpinner text={resolvedText} size={size} />
        )}
      </span>
    );
  }

  return (
    <span
      className={cn("inline-flex flex-col items-center gap-(--spacing-sm)", className)}
      style={style}
      role="status"
      aria-label={label ?? "Loading"}
    >
      {variant === "orbital" && <OrbitalSpinner size={size} intent={intent} />}
      {variant === "bounce-dots" && <BounceDotsSpinner size={size} intent={intent} />}
      {variant === "slide-dots" && <SlideDotsSpinner size={size} intent={intent} />}
      {variant === "morph-arrow" && <MorphArrowSpinner size={size} intent={intent} />}
      {variant === "ring" && <RingSpinner size={size} intent={intent} />}
      {label && <span className="text-body-caption text-faint">{label}</span>}
    </span>
  );
}
