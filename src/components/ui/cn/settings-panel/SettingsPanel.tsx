"use client";
/**
 * SettingsPanel — bandeja de configurações compacta: pílula fechada que
 * expande num painel com abas por categoria e "Aplicar mudanças". Adaptado
 * de cuicui.day (application-ui/settings/dynamic-settings), MIT.
 *
 * Adaptações:
 * - A origem é hardcoded pra um caso específico (configurações de geração de
 *   imagem por IA: Dimensions/Aspect Ratio/Prompt com listas fixas) e usa
 *   `sonner` (toast externo, não é dependência do Kikito). Generalizado pra
 *   `categories` (id/label/content) recebidas via prop — o consumidor decide
 *   o conteúdo de cada aba e reage a `onApply` com o próprio Toast do
 *   Kikito CN (`@/components/ui/cn/toast`) se quiser, sem depender de nada
 *   externo.
 * - Paleta bruta (`bg-neutral-900`, `text-neutral-50/400/500`, destaque
 *   `yellow-200`) -> tokens: `bg-raised`/`hover:bg-graphite`/
 *   `text-foreground`/`text-muted`, destaque `warning` (mesmo mapeamento
 *   semântico "âmbar/amarelo -> warning" já usado em
 *   DynamicIslandNotification.tsx).
 * - Indicador de aba ativa via `layoutId` (mesmo mecanismo de "morphing"
 *   entre abas do `motion`, sem equivalente em preset estático) preservado.
 * - Spring `{ type: "spring", duration: 0.6 }` do container (altura/largura)
 *   não bate com nenhum preset local -> constante nomeada, mesmo critério
 *   do `ISLAND_SPRING` em DynamicIslandNotification.tsx.
 */
import { PlusIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { SettingsPanelProps } from "./settings-panel.types";

// dimensões de design próprias do componente (pílula fechada / painel
// aberto), não spacing estrutural genérico — mesmo critério de
// EXPANDED_WIDTH em DynamicIslandNotification.tsx
const COLLAPSED_SIZE = { height: 52, width: 148 };
const EXPANDED_SIZE = { height: 260, width: 340 };

// não bate com nenhum preset de @/lib/motion (springs daqui usam
// stiffness/damping, não duration) — ver nota de adaptação acima
const SETTINGS_PANEL_SPRING = { type: "spring" as const, duration: 0.6 };

export function SettingsPanel({
  categories,
  triggerLabel = "Ajustes",
  defaultOpen = false,
  applyLabel = "Aplicar mudanças",
  onApply,
  className,
}: SettingsPanelProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [selected, setSelected] = useState(categories[0]?.id ?? "");
  const activeCategory = categories.find((category) => category.id === selected);

  return (
    <motion.div
      animate={{
        height: isOpen ? EXPANDED_SIZE.height : COLLAPSED_SIZE.height,
        width: isOpen ? EXPANDED_SIZE.width : COLLAPSED_SIZE.width,
      }}
      className={cn(
        "overflow-hidden rounded-(--radius-2xl) border-(length:--border-width-hairline) border-rule bg-raised p-(--spacing-sm) text-foreground shadow-lg",
        !isOpen && "hover:bg-graphite",
        className
      )}
      transition={SETTINGS_PANEL_SPRING}
    >
      <div className="flex h-full flex-col justify-between gap-(--spacing-sm)">
        <div className="flex items-center justify-between gap-(--spacing-sm)">
          {isOpen ? (
            <nav className="flex flex-row">
              {categories.map((category) => (
                <button
                  className={cn(
                    "relative whitespace-nowrap rounded-(--radius-md) px-(--spacing-sm) py-(--spacing-2xs) body-callout font-medium text-muted transition-colors hover:text-foreground",
                    selected === category.id && "text-foreground"
                  )}
                  key={category.id}
                  onClick={() => setSelected(category.id)}
                  type="button"
                >
                  <span className="relative z-10">{category.label}</span>
                  {selected === category.id && (
                    <motion.span
                      className="absolute inset-0 z-0 rounded-(--radius-md) bg-graphite"
                      layoutId="settings-panel-active-tab"
                      transition={{ duration: MOTION_DURATION.slow, ease: "easeInOut" }}
                    />
                  )}
                </button>
              ))}
            </nav>
          ) : (
            <button
              className="body-callout font-medium text-muted transition-colors hover:text-foreground"
              onClick={() => setIsOpen(true)}
              type="button"
            >
              {triggerLabel}
            </button>
          )}
          <button
            aria-label={isOpen ? "Fechar configurações" : "Abrir configurações"}
            className="inline-grid size-8 shrink-0 place-content-center text-muted transition-colors hover:text-foreground"
            onClick={() => setIsOpen((prev) => !prev)}
            type="button"
          >
            <PlusIcon
              aria-hidden="true"
              className={cn("transition-transform duration-[300ms]", isOpen && "rotate-45")}
            />
          </button>
        </div>

        <AnimatePresence mode="wait">
          {isOpen && activeCategory && (
            <motion.div
              animate={{ opacity: 1, filter: "blur(0px)" }}
              className="flex flex-1 flex-col justify-between gap-(--spacing-lg) overflow-y-auto"
              exit={{ opacity: 0, filter: "blur(4px)" }}
              initial={{ opacity: 0, filter: "blur(4px)" }}
              key={activeCategory.id}
              transition={{ duration: MOTION_DURATION.slower }}
            >
              <div className="flex-1">{activeCategory.content}</div>
              <div className="flex items-center justify-between">
                <div className="ml-(--spacing-2xs) flex items-center gap-(--spacing-sm)">
                  <span aria-hidden="true" className="size-2 rounded-(--radius-pill) bg-warning" />
                  <p className="body-callout text-muted">Alterações</p>
                </div>
                <button
                  className="rounded-(--radius-lg) bg-warning px-(--spacing-sm) py-(--spacing-2xs) body-callout font-medium text-warning-fg"
                  onClick={() => onApply?.(activeCategory.id)}
                  type="button"
                >
                  {applyLabel}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
