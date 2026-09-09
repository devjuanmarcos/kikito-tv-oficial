"use client";
/**
 * MultiStepLoader — overlay de tela cheia mostrando uma sequência de
 * etapas de carregamento, avançando sozinho (ou controlado via `loading`),
 * com fade radial no rodapé. Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo — diferente
 * de `progress-steps`/`stepper` (navegação de wizard, nunca em overlay
 * bloqueante de tela cheia), grupo "feedback".
 *
 * `fixed inset-0` é intencional (não é a mesma categoria de problema do
 * popup de erro do `webcam-pixel-grid`): aqui é EXATAMENTE o propósito do
 * componente — um overlay bloqueante disparado pelo consumidor via
 * `loading=true` (ex.: durante o submit de um formulário longo), não algo
 * que se auto-injeta na página sem intenção.
 *
 * Cores: `text-black dark:text-white` -> `text-foreground` (fundo é
 * `bg-canvas`, reage ao tema normalmente, diferente do chassi de hardware
 * dos outros componentes desta leva). `text-lime-500` (etapa ativa) ->
 * `text-success`, mesmo papel semântico ("em andamento/concluindo").
 */
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { LoadingState, MultiStepLoaderProps } from "./multi-step-loader.types";

const CheckIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className={cn("h-6 w-6", className)}
  >
    <path d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
  </svg>
);
const CheckFilled = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={cn("h-6 w-6", className)}>
    <path
      fillRule="evenodd"
      d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z"
      clipRule="evenodd"
    />
  </svg>
);

function LoaderCore({ loadingStates, value = 0 }: { loadingStates: LoadingState[]; value?: number }) {
  return (
    <div className="relative mx-auto mt-40 flex max-w-xl flex-col justify-start">
      {loadingStates.map((loadingState, index) => {
        const distance = Math.abs(index - value);
        const opacity = Math.max(1 - distance * 0.2, 0);
        const isActive = value === index;

        return (
          <motion.div
            key={index}
            className="mb-(--spacing-md) flex gap-(--spacing-sm) text-left"
            initial={{ opacity: 0, y: -(value * 40) }}
            animate={{ opacity, y: -(value * 40) }}
            transition={{ duration: MOTION_DURATION.slower }}
          >
            <div>
              {index > value && <CheckIcon className="text-foreground" />}
              {index <= value && (
                <CheckFilled className={cn("text-foreground", isActive && "text-success opacity-100")} />
              )}
            </div>
            <span className={cn("text-foreground", isActive && "text-success opacity-100")}>{loadingState.text}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

export function MultiStepLoader({ loadingStates, loading, duration = 2000, loop = true }: MultiStepLoaderProps) {
  const [currentState, setCurrentState] = useState(0);

  useEffect(() => {
    if (!loading) {
      setCurrentState(0);
      return;
    }
    const timeout = setTimeout(() => {
      setCurrentState((prev) =>
        loop ? (prev === loadingStates.length - 1 ? 0 : prev + 1) : Math.min(prev + 1, loadingStates.length - 1)
      );
    }, duration);
    return () => clearTimeout(timeout);
  }, [currentState, loading, loop, loadingStates.length, duration]);

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex h-full w-full items-center justify-center backdrop-blur-2xl"
        >
          <div className="relative h-96">
            <LoaderCore value={currentState} loadingStates={loadingStates} />
          </div>
          <div className="absolute inset-x-0 bottom-0 z-20 h-full bg-canvas [mask-image:radial-gradient(900px_at_center,transparent_30%,white)]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
