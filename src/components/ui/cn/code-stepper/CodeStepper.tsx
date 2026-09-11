"use client";
/**
 * CodeStepper — lista vertical estática de passos numerados com trilho
 * conectando os círculos e um bloco de código por passo (sem estado
 * ativo/concluído — é sempre "estático", ao contrário do `Stepper` base).
 * Adaptado de cuicui.day (application-ui/static-steppers/code), MIT.
 *
 * Adaptações:
 * - `border-neutral-400/20 bg-neutral-100 text-neutral-700 dark:border-neutral-400/10
 *   dark:bg-neutral-800 dark:text-neutral-50` (círculo) -> `border-rule bg-graphite
 *   text-foreground`.
 * - `bg-neutral-200 dark:bg-neutral-700` (trilho vertical) -> `bg-rule`.
 * - `text-neutral-700 dark:text-neutral-50 text-lg font-medium` (título) ->
 *   `text-foreground .body-title font-medium` (1.25rem — mais próximo de
 *   1.125rem/`text-lg` da origem do que `.body-paragraph`, 1rem).
 * - `border-neutral-400/20 bg-neutral-100 dark:border-neutral-400/10
 *   dark:bg-neutral-800 dark:hover:bg-neutral-800/80` (bloco de código) ->
 *   `border-rule bg-graphite hover:bg-graphite-2` (hover adicionado nos dois
 *   temas — a origem só escurecia no hover em dark mode).
 * - `text-neutral-500 dark:text-neutral-300 text-sm` (código) -> `text-muted
 *   .body-callout` (0.875rem — mesmo tamanho de `text-sm`).
 * - `gap-6`(24px)/`my-2`(8px)/`py-3`(12px)/`mb-4`(16px)/`ml-1`(4px)/`p-4`(16px)
 *   batem exato na escala de spacing -> `gap-(--spacing-xl)`/`my-(--spacing-sm)`/
 *   `py-(--spacing-md)`/`mb-(--spacing-lg)`/`ml-(--spacing-2xs)`/`p-(--spacing-lg)`.
 * - `px-5`(20px): sem match exato na escala de spacing (entre lg/16px e xl/24px)
 *   — mantido cru, mesmo padrão de exceção documentado em `Slider.tsx`.
 */
import { cn } from "@/lib/utils";

import type { CodeStepperProps } from "./code-stepper.types";

export function CodeStepper({ steps, className, style }: CodeStepperProps) {
  return (
    <div style={style} className={cn("w-full max-w-2xl p-(--spacing-lg)", className)}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <div key={step.title} className="flex gap-(--spacing-xl)">
            <div className="flex flex-col items-center">
              <p className="flex size-8 flex-none select-none items-center justify-center rounded-(--radius-pill) border-(length:--border-width-hairline) border-rule bg-graphite body-callout font-medium text-foreground">
                {index + 1}
              </p>
              {!isLast && <div className="relative my-(--spacing-sm) h-full w-px rounded-(--radius-pill) bg-rule" />}
            </div>
            <div className="mb-(--spacing-lg) w-full">
              <h6 className="mb-(--spacing-lg) ml-(--spacing-2xs) body-title font-medium tracking-tight text-foreground">
                {step.title}
              </h6>
              {/* px-5 (20px): sem match exato na escala de spacing */}
              <div className="h-fit w-full rounded-(--radius-lg) border-(length:--border-width-hairline) border-rule bg-graphite px-5 py-(--spacing-md) transition-colors duration-[300ms] hover:bg-graphite-2">
                <code className="whitespace-pre-wrap body-callout text-muted">{step.code}</code>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
