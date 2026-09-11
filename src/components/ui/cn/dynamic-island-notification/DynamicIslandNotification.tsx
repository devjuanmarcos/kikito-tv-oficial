"use client";
/**
 * DynamicIslandNotification — notificação estilo "Dynamic Island" da Apple:
 * uma pílula fechada no canto (ícone de sino + indicador pulsante) que
 * expande pra um cartão com título/mensagem/ação ao clicar. Adaptado de
 * cuicui.day (application-ui/notification/dynamic-island-notification), MIT.
 *
 * Adaptações:
 * - `useMeasure` da origem (`@/cuicui/hooks/use-measure`) -> hook já
 *   portado em `@/hooks/cn/use-measure`, mesmo formato de retorno
 *   (`[ref, { width, height }]`).
 * - `dark:bg-neutral-900 bg-neutral-50` -> `bg-raised`; `border-neutral-400/15`
 *   -> `border-rule`; `dark:hover:bg-neutral-800 hover:bg-neutral-100` ->
 *   `hover:bg-graphite`.
 * - `text-neutral-50` (cor base do container) -> `text-foreground`.
 * - `dark:text-neutral-400 text-neutral-600` (ícone) -> `text-muted`;
 *   `dark:hover:text-neutral-300 hover:text-neutral-700` -> `hover:text-foreground`.
 * - `after:bg-amber-500` (ponto pulsante) -> `after:bg-warning`;
 *   `before:border-amber-500` (anel de ping) -> `before:border-warning`
 *   — mapeamento semântico direto (âmbar = warning).
 * - `bg-amber-500 dark:bg-amber-200 ... text-neutral-100 dark:text-neutral-800`
 *   (botão Fechar) -> `bg-warning text-warning-fg` (par semântico já
 *   definido pelo design system).
 * - `rounded-2xl` -> `rounded-(--radius-2xl)` (28px — mais redondo que os
 *   16px da origem, mas o estado fechado (52×52) fica mais perto de um
 *   círculo de verdade, o que serve melhor a metáfora "Dynamic Island").
 * - `top-6 right-6`(24px)/`gap-4`(16px)/`p-2`(8px)/`px-2 py-1`(8px/4px) batem
 *   exato na escala de spacing -> tokens correspondentes. Os offsets finos
 *   do ponto/anel pulsante (`top-3 right-4`, `top-2.5 right-3.5`) são
 *   calibração decorativa própria do indicador, não spacing estrutural —
 *   mantidos como estão (parte deles nem bate na escala: passos de 0.5rem).
 * - `transition={{ type: "spring", duration: 0.6 }}` não bate com nenhum
 *   preset de `@/lib/motion` (springs daqui são stiffness/damping, não
 *   duration) — preservado 1:1 da origem, fora da escala de interação,
 *   como constante nomeada (`ISLAND_SPRING`).
 * - Posicionamento: `absolute` (a origem assume um contêiner `relative` do
 *   tamanho da viewport/seção) — o consumidor deve envolver num elemento
 *   `relative`, ver demo em `_showcase.tsx`.
 */
import { BellIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { useMeasure } from "@/hooks/cn/use-measure";
import { cn } from "@/lib/utils";

import type { DynamicIslandNotificationProps } from "./dynamic-island-notification.types";

// componente é a própria janela expandida — largura de design própria, não um
// token de spacing genérico
const EXPANDED_WIDTH = 360;

// preservado 1:1 da origem, fora da escala de interação (spring com `duration`
// explícita, maior que o teto de 500ms da escala — dá o peso "elástico" certo
// pra expansão/colapso da ilha)
const ISLAND_SPRING = { type: "spring" as const, duration: 0.6 };

export function DynamicIslandNotification({
  open,
  onClose,
  title,
  message,
  className,
}: DynamicIslandNotificationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [ref, { height: viewHeight }] = useMeasure();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          exit={{ y: -190, filter: "blur(8px)", opacity: 0, scale: 0 }}
          animate={{
            height: isOpen ? viewHeight ?? 0 : 52,
            width: isOpen ? EXPANDED_WIDTH : 52,
          }}
          transition={ISLAND_SPRING}
          className={cn(
            "absolute z-50 top-(--spacing-xl) right-(--spacing-xl) overflow-hidden rounded-(--radius-2xl) border-(length:--border-width-hairline) border-rule bg-raised text-foreground shadow-lg",
            !isOpen &&
              "after:pointer-events-none after:absolute after:top-3 after:right-4 after:size-2 after:rounded-(--radius-pill) after:bg-warning",
            !isOpen &&
              "before:pointer-events-none before:absolute before:top-2.5 before:right-3.5 before:size-3 before:animate-ping before:rounded-(--radius-pill) before:border-(length:--border-width-hairline) before:border-warning",
            !isOpen && "hover:bg-graphite",
            className
          )}
        >
          <AnimatePresence initial={false} mode="popLayout">
            {!isOpen && (
              <motion.button
                key="icon-button"
                className="absolute right-0 top-0 inline-grid size-full transform-gpu place-content-center text-muted transition-colors duration-[300ms] hover:text-foreground"
                onClick={() => setIsOpen((prev) => !prev)}
                type="button"
                aria-label="Abrir notificação"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <BellIcon className="pointer-events-none transform-gpu transition duration-[300ms]" />
              </motion.button>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {isOpen && (
              <motion.div
                key="content"
                ref={ref}
                initial={{ opacity: 0, filter: "blur(4px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(4px)" }}
                transition={ISLAND_SPRING}
                className="flex flex-col gap-(--spacing-lg) p-(--spacing-sm)"
                style={{ width: EXPANDED_WIDTH }}
              >
                <div className="p-(--spacing-sm)">
                  <h6 className="body-callout font-medium tracking-tight text-muted">{title}</h6>
                  <p className="body-paragraph leading-5 text-muted">{message}</p>
                </div>
                <button
                  className="rounded-(--radius-lg) bg-warning px-(--spacing-sm) py-(--spacing-2xs) body-callout font-medium text-warning-fg"
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onClose();
                  }}
                >
                  Fechar
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
