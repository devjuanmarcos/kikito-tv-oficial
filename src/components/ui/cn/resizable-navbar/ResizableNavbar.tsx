"use client";
/**
 * ResizableNavbar — navbar que "encolhe" no scroll: passando de 100px a
 * barra ganha blur de fundo, sombra de vidro, desce 20px e reduz a
 * largura (40% no desktop, 90% no mobile) com spring. Conjunto de
 * subcomponentes composáveis (Navbar / NavBody / NavItems / MobileNav /
 * MobileNavHeader / MobileNavMenu / MobileNavToggle / NavbarLogo /
 * NavbarButton). Adaptado da Aceternity UI, origem `resizable-navbar`
 * (ver `docs/component-import/aceternity/PLAN.md`). Componente novo,
 * grupo "layout".
 *
 * Adaptações de token (motion/spring/scroll preservados 1:1):
 * - `@tabler/icons-react` (`IconMenu2`/`IconX`) → SVG inline.
 * - `bg-white/80 dark:bg-neutral-950/80` → `bg-raised/80`.
 * - `bg-white dark:bg-neutral-950` (menu mobile) → `bg-raised`.
 * - `text-zinc-600 / text-neutral-600 dark:text-neutral-300` → `text-muted`;
 *   hover `text-zinc-800` → `text-foreground`.
 * - pílula de hover `bg-gray-100 dark:bg-neutral-800` → `bg-float`.
 * - ícones do toggle `text-black dark:text-white` → `text-foreground`.
 * - `text-sm` → `text-body-callout`. `rounded-md`/`rounded-lg` → tokens.
 * - `NavbarButton` variantes: base `bg-white text-black` → `bg-raised
 *   text-foreground`; classe solta `button` e `bg-white` duplicado
 *   (bug de copy-paste na origem) removidos. `dark` → `bg-graphite
 *   text-foreground`. `gradient` `from-blue-500 to-blue-700` → marca
 *   `from-patina to-patina-hover text-patina-fg`.
 * - `NavbarLogo`: `<img>` de asset externo da Aceternity → marca inline
 *   neutra (quadrado `bg-patina`) + rótulo.
 * - EXCEÇÃO documentada: `boxShadow` animado inline (glow de vidro,
 *   `rgba(34,42,53,…)`) mantido literal — é valor animado via `motion`
 *   (não pode ser classe) e não há token de sombra no sistema.
 *   `minWidth: 800px` / `borderRadius` animado idem (structural).
 */
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import React, { useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type {
  MobileNavHeaderProps,
  MobileNavMenuProps,
  MobileNavProps,
  MobileNavToggleProps,
  NavBodyProps,
  NavbarButtonProps,
  NavbarProps,
  NavItemsProps,
} from "./resizable-navbar.types";

// glow de vidro — sem token de sombra no sistema; valor animado inline
// encolhimento da navbar no scroll — spring de origem (Aceternity) preservado 1:1.
const RESIZE_SPRING = { type: "spring" as const, stiffness: 200, damping: 50 };

const GLASS_SHADOW =
  "0 0 24px rgba(34, 42, 53, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.04), 0 0 4px rgba(34, 42, 53, 0.08), 0 16px 68px rgba(47, 48, 55, 0.05), 0 1px 0 rgba(255, 255, 255, 0.1) inset";

export function Navbar({ children, className }: NavbarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 100);
  });

  return (
    <motion.div
      ref={ref}
      // troque para `fixed` se quiser a navbar fixa na viewport
      className={cn("sticky inset-x-0 top-20 z-40 w-full", className)}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child as React.ReactElement<{ visible?: boolean }>, { visible })
          : child
      )}
    </motion.div>
  );
}

export function NavBody({ children, className, visible }: NavBodyProps) {
  return (
    <motion.div
      animate={{
        backdropFilter: visible ? "blur(10px)" : "none",
        boxShadow: visible ? GLASS_SHADOW : "none",
        width: visible ? "40%" : "100%",
        y: visible ? 20 : 0,
      }}
      transition={RESIZE_SPRING}
      style={{ minWidth: "800px" }}
      className={cn(
        "relative z-[60] mx-auto hidden w-full max-w-7xl flex-row items-center justify-between self-start rounded-full bg-transparent px-4 py-2 lg:flex",
        visible && "bg-raised/80",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export function NavItems({ items, className, onItemClick }: NavItemsProps) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <motion.div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "absolute inset-0 hidden flex-1 flex-row items-center justify-center space-x-2 text-body-callout font-medium text-muted transition duration-200 hover:text-foreground lg:flex lg:space-x-2",
        className
      )}
    >
      {items.map((item, idx) => (
        <a
          onMouseEnter={() => setHovered(idx)}
          onClick={onItemClick}
          className="relative px-4 py-2 text-muted"
          key={`link-${idx}`}
          href={item.link}
        >
          {hovered === idx && (
            <motion.div layoutId="hovered" className="absolute inset-0 h-full w-full rounded-full bg-float" />
          )}
          <span className="relative z-20">{item.name}</span>
        </a>
      ))}
    </motion.div>
  );
}

export function MobileNav({ children, className, visible }: MobileNavProps) {
  return (
    <motion.div
      animate={{
        backdropFilter: visible ? "blur(10px)" : "none",
        boxShadow: visible ? GLASS_SHADOW : "none",
        width: visible ? "90%" : "100%",
        paddingRight: visible ? "12px" : "0px",
        paddingLeft: visible ? "12px" : "0px",
        borderRadius: visible ? "4px" : "2rem",
        y: visible ? 20 : 0,
      }}
      transition={RESIZE_SPRING}
      className={cn(
        "relative z-50 mx-auto flex w-full max-w-[calc(100vw-2rem)] flex-col items-center justify-between bg-transparent px-0 py-2 lg:hidden",
        visible && "bg-raised/80",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export function MobileNavHeader({ children, className }: MobileNavHeaderProps) {
  return <div className={cn("flex w-full flex-row items-center justify-between", className)}>{children}</div>;
}

export function MobileNavMenu({ children, className, isOpen }: MobileNavMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ boxShadow: GLASS_SHADOW }}
          className={cn(
            "absolute inset-x-0 top-16 z-50 flex w-full flex-col items-start justify-start gap-4 rounded-(--radius-lg) bg-raised px-4 py-8",
            className
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function MobileNavToggle({ isOpen, onClick }: MobileNavToggleProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
      className="text-foreground"
    >
      {isOpen ? (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      ) : (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      )}
    </button>
  );
}

export function NavbarLogo() {
  return (
    // eslint-disable-next-line jsx-a11y/anchor-is-valid -- logo placeholder; consumidor troca o href pela home real
    <a
      href="#"
      className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-body-callout font-normal text-foreground"
    >
      <span className="size-[1.875rem] rounded-(--radius-sm) bg-patina" aria-hidden />
      <span className="font-medium text-foreground">Startup</span>
    </a>
  );
}

export function NavbarButton({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "primary",
  ...props
}: NavbarButtonProps) {
  const baseStyles =
    "px-4 py-2 rounded-(--radius-md) bg-raised text-foreground text-body-callout font-bold relative cursor-pointer hover:-translate-y-0.5 transition duration-200 inline-block text-center";

  const variantStyles: Record<NonNullable<NavbarButtonProps["variant"]>, string> = {
    primary: "shadow-sm",
    secondary: "bg-transparent shadow-none",
    dark: "bg-graphite text-foreground shadow-sm",
    gradient: "bg-gradient-to-b from-patina to-patina-hover text-patina-fg",
  };

  return (
    <Tag href={href || undefined} className={cn(baseStyles, variantStyles[variant], className)} {...props}>
      {children}
    </Tag>
  );
}
