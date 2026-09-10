"use client";
/**
 * PlaceholdersAndVanishInput — campo de busca cujo texto "se dissolve" em
 * pixels ao enviar: o valor é rasterizado num `<canvas>` off-screen, cada
 * pixel vira uma partícula que anda em random-walk e encolhe até sumir.
 * Placeholder rotativo (troca a cada 3s) com blur/slide. Adaptado da
 * Aceternity UI, origem `placeholders-and-vanish-input` (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "inputs".
 *
 * Adaptações de token (motion/canvas preservados 1:1):
 * - `bg-white dark:bg-zinc-800` → `bg-raised`; estado com valor
 *   `bg-gray-50` → `bg-base`.
 * - `shadow-[0px_2px_3px…,0px_0px_0px_1px…]` (sombra + hairline ring
 *   literais) → `shadow-sm ring-1 ring-rule`.
 * - input `text-black dark:text-white` → `text-foreground`;
 *   `text-sm sm:text-base` → `text-body-callout sm:text-body-paragraph`.
 * - botão `bg-black dark:bg-zinc-900 disabled:bg-gray-100` → accent de
 *   marca `bg-patina text-patina-fg`, desabilitado `bg-raised text-faint`.
 * - placeholder `text-neutral-500 dark:text-zinc-500` → `text-muted`.
 * - `rounded-full` mantido (pill).
 * - EXCEÇÃO documentada: `ctx.fillStyle = "#FFF"` — a API 2D do canvas não
 *   aceita CSS var. O texto é desenhado branco e o `<canvas>` leva
 *   `[filter:invert(1)] dark:[filter:invert(0)]`, então as partículas
 *   ficam escuras no tema claro e claras no escuro (acompanha o
 *   foreground sem poder ler o token).
 */
import { AnimatePresence, motion } from "motion/react";
import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { PlaceholdersAndVanishInputProps, VanishParticle } from "./placeholders-and-vanish-input.types";

export function PlaceholdersAndVanishInput({ placeholders, onChange, onSubmit }: PlaceholdersAndVanishInputProps) {
  const [currentPlaceholder, setCurrentPlaceholder] = useState(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startAnimation = () => {
    intervalRef.current = setInterval(() => {
      setCurrentPlaceholder((prev) => (prev + 1) % placeholders.length);
    }, 3000);
  };
  const handleVisibilityChange = () => {
    if (document.visibilityState !== "visible" && intervalRef.current) {
      clearInterval(intervalRef.current); // pausa o rodízio quando a aba não está visível
      intervalRef.current = null;
    } else if (document.visibilityState === "visible") {
      startAnimation();
    }
  };

  useEffect(() => {
    startAnimation();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [placeholders]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const newDataRef = useRef<VanishParticle[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [animating, setAnimating] = useState(false);

  const draw = useCallback(() => {
    if (!inputRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 800;
    canvas.height = 800;
    ctx.clearRect(0, 0, 800, 800);
    const computedStyles = getComputedStyle(inputRef.current);

    const fontSize = parseFloat(computedStyles.getPropertyValue("font-size"));
    ctx.font = `${fontSize * 2}px ${computedStyles.fontFamily}`;
    // exceção: canvas 2D não aceita CSS var; branco + invert no <canvas> (ver docstring)
    ctx.fillStyle = "#FFF";
    ctx.fillText(value, 16, 40);

    const imageData = ctx.getImageData(0, 0, 800, 800);
    const pixelData = imageData.data;
    const newData: { x: number; y: number; color: number[] }[] = [];

    for (let t = 0; t < 800; t++) {
      const i = 4 * t * 800;
      for (let n = 0; n < 800; n++) {
        const e = i + 4 * n;
        if (pixelData[e] !== 0 && pixelData[e + 1] !== 0 && pixelData[e + 2] !== 0) {
          newData.push({
            x: n,
            y: t,
            color: [pixelData[e], pixelData[e + 1], pixelData[e + 2], pixelData[e + 3]],
          });
        }
      }
    }

    newDataRef.current = newData.map(({ x, y, color }) => ({
      x,
      y,
      r: 1,
      color: `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${color[3]})`,
    }));
  }, [value]);

  useEffect(() => {
    draw();
  }, [value, draw]);

  const animate = (start: number) => {
    const animateFrame = (pos: number = 0) => {
      requestAnimationFrame(() => {
        const newArr: VanishParticle[] = [];
        for (let i = 0; i < newDataRef.current.length; i++) {
          const current = newDataRef.current[i];
          if (current.x < pos) {
            newArr.push(current);
          } else {
            if (current.r <= 0) {
              current.r = 0;
              continue;
            }
            current.x += Math.random() > 0.5 ? 1 : -1;
            current.y += Math.random() > 0.5 ? 1 : -1;
            current.r -= 0.05 * Math.random();
            newArr.push(current);
          }
        }
        newDataRef.current = newArr;
        const ctx = canvasRef.current?.getContext("2d");
        if (ctx) {
          ctx.clearRect(pos, 0, 800, 800);
          newDataRef.current.forEach((t) => {
            const { x: n, y: i, r: s, color } = t;
            if (n > pos) {
              ctx.beginPath();
              ctx.rect(n, i, s, s);
              ctx.fillStyle = color;
              ctx.strokeStyle = color;
              ctx.stroke();
            }
          });
        }
        if (newDataRef.current.length > 0) {
          animateFrame(pos - 8);
        } else {
          setValue("");
          setAnimating(false);
        }
      });
    };
    animateFrame(start);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !animating) vanishAndSubmit();
  };

  const vanishAndSubmit = () => {
    setAnimating(true);
    draw();
    const currentValue = inputRef.current?.value || "";
    if (currentValue && inputRef.current) {
      const maxX = newDataRef.current.reduce((prev, current) => (current.x > prev ? current.x : prev), 0);
      animate(maxX);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    vanishAndSubmit();
    onSubmit?.(e);
  };

  return (
    <form
      className={cn(
        "relative mx-auto h-12 w-full max-w-xl overflow-hidden rounded-full bg-raised shadow-sm ring-1 ring-rule transition duration-200",
        value && "bg-base"
      )}
      onSubmit={handleSubmit}
    >
      <canvas
        className={cn(
          "pointer-events-none absolute top-[20%] left-2 origin-top-left scale-50 transform pr-20 text-body-paragraph [filter:invert(1)] sm:left-8 dark:[filter:invert(0)]",
          !animating ? "opacity-0" : "opacity-100"
        )}
        ref={canvasRef}
      />
      <input
        onChange={(e) => {
          if (!animating) {
            setValue(e.target.value);
            onChange?.(e);
          }
        }}
        onKeyDown={handleKeyDown}
        ref={inputRef}
        value={value}
        type="text"
        className={cn(
          "relative z-50 h-full w-full rounded-full border-none bg-transparent pr-20 pl-4 text-body-callout text-foreground focus:ring-0 focus:outline-none sm:pl-10 sm:text-body-paragraph",
          animating && "text-transparent"
        )}
      />

      <button
        disabled={!value}
        type="submit"
        aria-label="Enviar"
        className="absolute top-1/2 right-2 z-50 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-patina text-patina-fg transition duration-200 disabled:bg-raised disabled:text-faint"
      >
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <motion.path
            d="M5 12l14 0"
            initial={{ strokeDasharray: "50%", strokeDashoffset: "50%" }}
            animate={{ strokeDashoffset: value ? 0 : "50%" }}
            transition={{ duration: MOTION_DURATION.slow, ease: "linear" }}
          />
          <path d="M13 18l6 -6" />
          <path d="M13 6l6 6" />
        </motion.svg>
      </button>

      <div className="pointer-events-none absolute inset-0 flex items-center rounded-full">
        <AnimatePresence mode="wait">
          {!value && (
            <motion.p
              initial={{ y: 5, opacity: 0 }}
              key={`current-placeholder-${currentPlaceholder}`}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ duration: MOTION_DURATION.slow, ease: "linear" }}
              className="w-[calc(100%-2rem)] truncate pl-4 text-left text-body-callout font-normal text-muted sm:pl-12 sm:text-body-paragraph"
            >
              {placeholders[currentPlaceholder]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
