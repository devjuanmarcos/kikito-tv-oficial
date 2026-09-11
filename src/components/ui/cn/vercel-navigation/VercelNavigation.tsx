"use client";
/**
 * VercelNavigation — navegação horizontal com uma "pílula" de fundo que
 * desliza entre os itens via `layoutId` compartilhado (mesmo padrão de
 * vercel.com). Adaptado de cuicui.day (`common-ui/navigation/vercel-navigation`)
 * — MIT, unificando as duas variantes da origem (`variant1` hover /
 * `variant2` clique com estado persistente) numa única prop `trigger`.
 *
 * Absorvido por `navigation-menu` (grupo layout): `NavigationMenu.tsx` cobre
 * itens com ícone/badge/submenu em dropdown; este componente cobre o caso
 * mais simples de tabs/links planos com indicador deslizante — sem dropdown,
 * dois modos de disparo.
 *
 * Adaptações:
 * - `text-neutral-500` -> `text-muted`; hover `dark:hover:text-neutral-400`
 *   -> `hover:text-foreground`.
 * - `bg-neutral-200 dark:bg-neutral-800` (pílula) -> `bg-graphite`.
 * - `rounded-xs` (botão) já bate com o token; `rounded-md` (pílula) ->
 *   `rounded-(--radius-base)`.
 * - `text-sm` -> `.body-callout`.
 * - `transition={{ duration: 0.2 }}` (variant1) -> preset `transitionStandard`;
 *   `transition={{ duration: 0.3, ease: "easeInOut" }}` (variant2) -> preset
 *   `transitionSlow` (300ms, curva padrão do design system em vez de uma
 *   curva `easeInOut` avulsa).
 * - `layoutId="focused-element"` fixo -> `useId()` namespaced, pra suportar
 *   mais de uma instância na mesma página sem colidir a animação.
 * - `-z-10` na pílula (origem): com `<a>`/`<button>` só em `position: relative`
 *   (sem `z-index` próprio) isso NÃO cria stacking context — o z-index
 *   negativo escapa pro ancestral positionado mais próximo e a pílula some
 *   atrás do fundo opaco do `Frame` do showcase. Achado real ao verificar
 *   visualmente nesta sessão (bug de origem, não introduzido aqui). Corrigido
 *   com a ordem de DOM já usada em `resizable-navbar/ResizableNavbar.tsx`
 *   (`layoutId="hovered"`): pílula ANTES do texto (sem z-index negativo),
 *   label com `relative z-10` por cima.
 */
import { AnimatePresence, motion, type Transition } from "motion/react";
import { useId, useState } from "react";

import { transitionSlow, transitionStandard } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { VercelNavigationItem, VercelNavigationProps } from "./vercel-navigation.types";

export function VercelNavigation({
  items,
  trigger = "hover",
  defaultActiveIndex,
  className,
  style,
}: VercelNavigationProps) {
  const layoutId = useId();
  const [hovered, setHovered] = useState<number | null>(null);
  const [active, setActive] = useState<number | null>(trigger === "click" ? defaultActiveIndex ?? 0 : null);

  const focused = trigger === "hover" ? hovered : active;
  const transition = trigger === "hover" ? transitionStandard : transitionSlow;

  return (
    <nav
      style={style}
      className={cn("flex flex-col sm:flex-row", className)}
      onMouseLeave={trigger === "hover" ? () => setHovered(null) : undefined}
    >
      {items.map((item, index) => (
        <VercelNavigationTab
          key={item.label}
          item={item}
          focused={focused === index}
          layoutId={layoutId}
          transition={transition}
          onHover={trigger === "hover" ? () => setHovered(index) : undefined}
          onActivate={trigger === "click" ? () => setActive(index) : undefined}
        />
      ))}
    </nav>
  );
}

function VercelNavigationTab({
  item,
  focused,
  layoutId,
  transition,
  onHover,
  onActivate,
}: {
  item: VercelNavigationItem;
  focused: boolean;
  layoutId: string;
  transition: Transition;
  onHover?: () => void;
  onActivate?: () => void;
}) {
  const className =
    "relative inline-flex w-fit whitespace-nowrap rounded-xs px-(--spacing-sm) py-(--spacing-2xs) text-body-callout font-medium text-muted transition-colors hover:text-foreground";
  const pill = (
    <AnimatePresence>
      {focused && (
        <motion.div
          layout
          layoutId={layoutId}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={transition}
          className="absolute inset-0 rounded-(--radius-base) bg-graphite"
        />
      )}
    </AnimatePresence>
  );

  if (item.href) {
    return (
      <a href={item.href} onMouseEnter={onHover} onClick={onActivate} className={className}>
        {pill}
        <span className="relative z-10">{item.label}</span>
      </a>
    );
  }

  return (
    <button type="button" onMouseEnter={onHover} onClick={onActivate} className={className}>
      {pill}
      <span className="relative z-10">{item.label}</span>
    </button>
  );
}
