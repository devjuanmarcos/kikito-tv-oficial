"use client";
/**
 * ActionMenu — action menu estilo bottom-sheet: uma pílula fechada que
 * expande verticalmente num painel com grupos de ações. Adaptado de
 * cuicui.day (application-ui/action-menu/advanced-bottom-action-menu), MIT.
 *
 * Adaptações:
 * - A pasta de origem tinha duas implementações conflitantes: o arquivo
 *   "real" do menu (`advanced-bottom-action-menu.tsx`, exportando
 *   `MenuRoot`/`MenuTrigger`/`MenuContent` com a animação collapsed↔expanded
 *   por altura/largura) e o preview (`default.variant.tsx`), que na verdade
 *   renderiza um `Tabs` do Radix sem relação com o menu — provável iteração
 *   abandonada no repo original, com a lógica real do menu comentada.
 *   Reconstruído a partir do padrão real (`MenuRoot`), consolidado num único
 *   componente `ActionMenu` (grupos via prop, sem context/subcomponentes).
 * - `rounded-[30px] border bg-black dark:bg-white` (superfície sempre
 *   invertida) -> `bg-raised`/`border-rule` (mesmo tratamento de superfície
 *   usado em Toast/DynamicIslandNotification, consistente com o resto do
 *   design system).
 * - `text-white` (conteúdo expandido) -> `text-foreground`; hover do trigger
 *   -> `hover:bg-graphite`.
 * - `transition={{ duration: 0.5, ease: "circInOut" }}` do container: a
 *   duração já bate com o teto da escala (`MOTION_DURATION.slower` = 500ms);
 *   `circInOut` não tem preset equivalente em `MOTION_EASE` (easings daqui
 *   são cubic-bezier, não named easings) — mantido como easing nomeado do
 *   próprio `motion`, documentado aqui (mesmo critério do `ISLAND_SPRING`
 *   em DynamicIslandNotification.tsx).
 * - Entrada dos itens usa `staggerContainer`/`slideInUp` de `@/lib/motion`
 *   em vez da fonte original (que não tinha stagger nos itens, só fade no
 *   container de conteúdo).
 */
import { ChevronUpIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { MOTION_DURATION, slideInUp, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { ActionMenuItem, ActionMenuProps } from "./action-menu.types";

// dimensões de design próprias do componente (pílula fechada / painel
// aberto), não spacing estrutural genérico — mesmo critério de
// EXPANDED_WIDTH em DynamicIslandNotification.tsx
const COLLAPSED_SIZE = { height: 56, width: 220 };
const EXPANDED_SIZE = { height: 420, width: 380 };

// duração já bate com um token (`slower`); o easing nomeado não tem preset
// equivalente em `@/lib/motion` — ver nota de adaptação acima
const ACTION_MENU_TRANSITION = { duration: MOTION_DURATION.slower, ease: "circInOut" as const };

export function ActionMenu({
  groups,
  triggerLabel = "Menu",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  closeOnSelect = true,
  className,
}: ActionMenuProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const isOpen = isControlled ? openProp : internalOpen;

  function setOpen(next: boolean) {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  }

  function handleSelect(item: ActionMenuItem) {
    item.onSelect?.();
    if (closeOnSelect) setOpen(false);
  }

  return (
    <motion.div
      animate={isOpen ? "expanded" : "collapsed"}
      initial="collapsed"
      variants={{
        collapsed: { height: COLLAPSED_SIZE.height, width: COLLAPSED_SIZE.width },
        expanded: { height: EXPANDED_SIZE.height, width: EXPANDED_SIZE.width },
      }}
      transition={ACTION_MENU_TRANSITION}
      className={cn(
        "relative overflow-hidden rounded-(--radius-2xl) border-(length:--border-width-hairline) border-rule bg-raised text-foreground shadow-lg",
        className
      )}
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="content"
            animate="animate"
            className="flex h-full flex-col gap-(--spacing-xl) overflow-y-auto px-(--spacing-xl) pt-(--spacing-xl) pb-[76px]"
            exit="exit"
            initial="initial"
            variants={staggerContainer(0.04)}
          >
            {groups.map((group) => (
              <div className="flex flex-col gap-(--spacing-sm)" key={group.label}>
                <p className="body-caption font-semibold uppercase tracking-[0.08em] text-faint">{group.label}</p>
                <ul className="flex flex-col gap-(--spacing-2xs)">
                  {group.items.map((item) => (
                    <motion.li key={item.label} variants={slideInUp}>
                      <button
                        className="flex w-full items-center gap-(--spacing-sm) rounded-(--radius-md) px-(--spacing-sm) py-(--spacing-xs) body-callout text-foreground transition-colors hover:bg-graphite"
                        onClick={() => handleSelect(item)}
                        type="button"
                      >
                        {item.icon && <item.icon aria-hidden="true" className="size-4 text-muted" />}
                        {item.label}
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        aria-expanded={isOpen}
        className="absolute inset-x-0 bottom-0 mx-auto flex h-[56px] w-fit cursor-pointer items-center gap-(--spacing-sm) px-(--spacing-2xl) body-callout font-medium text-foreground transition-colors hover:bg-graphite"
        onClick={() => setOpen(!isOpen)}
        type="button"
      >
        {triggerLabel}
        <ChevronUpIcon
          aria-hidden="true"
          className={cn("size-4 text-muted transition-transform", isOpen && "rotate-180")}
        />
      </button>
    </motion.div>
  );
}
