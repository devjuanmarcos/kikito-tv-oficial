"use client";
/**
 * ElasticSlider — slider com efeito "elástico": arrastar além das bordas
 * estica/escala o trilho e empurra o ícone do lado correspondente, com
 * decaimento sigmoide no overflow. Adaptado de cuicui.day
 * (application-ui/sliders/elastic-slider), MIT — inspirado por
 * https://buildui.com/recipes/elastic-slider.
 *
 * Adaptações:
 * - `@radix-ui/react-slider` já é peerDep do projeto (usado por `Slider`).
 * - `text-neutral-800 dark:text-neutral-200` (ícones) -> `text-foreground`.
 * - `bg-neutral-500/40` (trilho) -> `bg-graphite-2` (mesmo tom usado pelo
 *   trilho do `Slider` base).
 * - `bg-neutral-700 dark:bg-neutral-200` (preenchimento) -> `bg-patina`.
 * - Thumb da origem não tinha estilo próprio (span invisível — o "grip" é
 *   só o próprio trilho esticando); mantido sem preenchimento visível, mas
 *   com anel de foco (`focus-visible:ring`) pra não perder acessibilidade
 *   de teclado, que a origem também não tinha.
 * - Spring de reset do overflow (`{ type: "spring", bounce: 0.5 }`) e a
 *   transição de squish do ícone (`{ duration: 0.25 }`) não batem com
 *   nenhum preset de `@/lib/motion` (springs daqui são stiffness/damping,
 *   não bounce; 0.25 fica entre `standard` 0.2 e `slow` 0.3) — preservados
 *   1:1 da origem, fora da escala de interação, como constantes nomeadas.
 */
// biome-ignore/eslint: import de namespace é o padrão oficial do pacote pra composição de subcomponentes
import * as RadixSlider from "@radix-ui/react-slider";
import { Volume2Icon, VolumeXIcon } from "lucide-react";
import { animate, motion, useMotionValue, useMotionValueEvent, useTransform } from "motion/react";
import { useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { ElasticSliderProps } from "./elastic-slider.types";

const MAX_OVERFLOW = 50;

// preservado 1:1 da origem, fora da escala de interação (spring por "bounce", não
// stiffness/damping — os presets de @/lib/motion não cobrem esse formato)
const OVERFLOW_RESET_SPRING = { type: "spring" as const, bounce: 0.5 };
// preservado 1:1 da origem, fora da escala de interação (0.25s fica entre os tokens
// standard/0.2s e slow/0.3s — squish do ícone ao atingir o fim do curso)
const ICON_SQUISH_TRANSITION = { duration: 0.25 };

function decay(value: number, max: number) {
  if (max === 0) return 0;
  const entry = value / max;
  const sigmoid = 2 * (1 / (1 + Math.exp(-entry)) - 0.5);
  return sigmoid * max;
}

export function ElasticSlider({
  value,
  defaultValue = 50,
  onChange,
  min = 0,
  max = 100,
  step = 0.01,
  label = "Value",
  className,
  style,
}: ElasticSliderProps) {
  const controlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const current = controlled ? value ?? defaultValue : internal;

  const ref = useRef<HTMLSpanElement>(null);
  const [region, setRegion] = useState<"left" | "middle" | "right">("middle");
  const clientX = useMotionValue(0);
  const overflow = useMotionValue(0);
  const scale = useMotionValue(1);

  useMotionValueEvent(clientX, "change", (latest) => {
    if (!ref.current) return;
    const { left, right } = ref.current.getBoundingClientRect();
    let newValue: number;
    if (latest < left) {
      setRegion("left");
      newValue = left - latest;
    } else if (latest > right) {
      setRegion("right");
      newValue = latest - right;
    } else {
      setRegion("middle");
      newValue = 0;
    }
    overflow.jump(decay(newValue, MAX_OVERFLOW));
  });

  function handleChange(next: number) {
    if (!controlled) setInternal(next);
    onChange?.(next);
  }

  return (
    <div style={style} className={cn("flex w-48 flex-col items-center justify-center gap-(--spacing-lg)", className)}>
      <motion.div
        className="flex w-full touch-none select-none items-center justify-center gap-(--spacing-md)"
        onHoverEnd={() => animate(scale, 1)}
        onHoverStart={() => animate(scale, 1.2)}
        onTouchEnd={() => animate(scale, 1)}
        onTouchStart={() => animate(scale, 1.2)}
        style={{ scale, opacity: useTransform(scale, [1, 1.2], [0.7, 1]) }}
      >
        <motion.div
          animate={{ scale: region === "left" ? [1, 1.4, 1] : 1, transition: ICON_SQUISH_TRANSITION }}
          style={{ x: useTransform(() => (region === "left" ? -overflow.get() / scale.get() : 0)) }}
        >
          <VolumeXIcon className="size-5 text-foreground" />
        </motion.div>

        <RadixSlider.Root
          className="relative flex w-full max-w-[200px] grow cursor-grab touch-none select-none items-center py-(--spacing-md) active:cursor-grabbing"
          onLostPointerCapture={() => animate(overflow, 0, OVERFLOW_RESET_SPRING)}
          onPointerMove={(e) => {
            if (e.buttons > 0) clientX.jump(e.clientX);
          }}
          onValueChange={([v]) => handleChange(Math.round(v * 100) / 100)}
          ref={ref}
          min={min}
          max={max}
          step={step}
          value={[current]}
          aria-label={label}
        >
          <motion.div
            className="flex grow"
            style={{
              scaleX: useTransform(() => {
                if (!ref.current) return 1;
                const { width } = ref.current.getBoundingClientRect();
                return 1 + overflow.get() / width;
              }),
              scaleY: useTransform(overflow, [0, MAX_OVERFLOW], [1, 0.8]),
              transformOrigin: useTransform(() => {
                if (!ref.current) return "left";
                const { left, width } = ref.current.getBoundingClientRect();
                return clientX.get() < left + width / 2 ? "right" : "left";
              }),
              height: useTransform(scale, [1, 1.2], [6, 12]),
              marginTop: useTransform(scale, [1, 1.2], [0, -3]),
              marginBottom: useTransform(scale, [1, 1.2], [0, -3]),
            }}
          >
            <RadixSlider.Track className="relative isolate h-full grow overflow-hidden rounded-(--radius-pill) bg-graphite-2">
              <RadixSlider.Range className="absolute h-full rounded-(--radius-pill) bg-patina" />
            </RadixSlider.Track>
          </motion.div>
          <RadixSlider.Thumb className="block size-4 rounded-(--radius-pill) bg-transparent focus:outline-none focus-visible:ring-(length:--border-width-base) focus-visible:ring-patina" />
        </RadixSlider.Root>

        <motion.div
          animate={{ scale: region === "right" ? [1, 1.4, 1] : 1, transition: ICON_SQUISH_TRANSITION }}
          style={{ x: useTransform(() => (region === "right" ? overflow.get() / scale.get() : 0)) }}
        >
          <Volume2Icon className="size-5 text-foreground" />
        </motion.div>
      </motion.div>
      <p className="-translate-y-4 absolute body-caption font-medium text-faint tracking-tighter tabular-nums">
        {Math.round(current)}
      </p>
    </div>
  );
}
