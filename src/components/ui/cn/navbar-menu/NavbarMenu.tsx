"use client";
/**
 * NavbarMenu — barra de navegação com mega-menu que abre no hover, painel
 * com física de mola e `layoutId` compartilhado pra transição suave entre
 * itens. API composta: `<Menu><MenuItem>…<ProductItem/>…</MenuItem></Menu>`.
 * Adaptado da Aceternity UI, origem `navbar-menu` (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "layout" — diferente de `navigation-menu` do CN (`items`-driven, abre
 * no clique).
 *
 * Adaptações:
 * - `bg-white dark:bg-black`, `border-black/[0.2] dark:border-white/[0.2]`
 *   → `bg-raised border-rule` (tokens reativos).
 * - `shadow-input` (util Aceternity, não existe no CN) → `shadow-md`.
 * - `rounded-2xl` → `rounded-(--radius-xl)`.
 * - `text-black dark:text-white` → `text-foreground`;
 *   `text-neutral-700 dark:text-neutral-*` → `text-muted`.
 * - `text-xl`/`text-sm` do `ProductItem` → `text-body-title`/
 *   `text-body-callout`.
 * - `layoutId="active"` → `"ks-navbar-menu-active"` (namespaced). Continua
 *   compartilhado entre os `MenuItem` do mesmo `Menu` (é o que faz o painel
 *   deslizar de um item pro outro). Duas navs abertas ao mesmo tempo na
 *   mesma página compartilhariam o slide — edge case aceitável, igual à
 *   origem.
 * - `HoveredLink` props `any` → `React.AnchorHTMLAttributes`.
 * - `<img>` do `ProductItem` mantido (galeria) com `alt` + eslint-disable
 *   documentado.
 */
import { motion } from "motion/react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { HoveredLinkProps, MenuItemProps, MenuProps, ProductItemProps } from "./navbar-menu.types";

const transition = {
  type: "spring" as const,
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
  restDelta: 0.001,
  restSpeed: 0.001,
};

export function MenuItem({ setActive, active, item, children }: MenuItemProps) {
  return (
    <div onMouseEnter={() => setActive(item)} className="relative">
      <motion.p
        transition={{ duration: MOTION_DURATION.slow }}
        className="cursor-pointer text-foreground hover:opacity-90"
      >
        {item}
      </motion.p>
      {active !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={transition}
        >
          {active === item && (
            <div className="absolute top-[calc(100%_+_1.2rem)] left-1/2 -translate-x-1/2 transform pt-4">
              <motion.div
                transition={transition}
                layoutId="ks-navbar-menu-active"
                className="overflow-hidden rounded-(--radius-xl) border border-rule bg-raised shadow-md backdrop-blur-sm"
              >
                <motion.div layout className="h-full w-max p-4">
                  {children}
                </motion.div>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}

export function Menu({ setActive, children, className }: MenuProps) {
  return (
    <nav
      onMouseLeave={() => setActive(null)}
      className={cn(
        "relative flex justify-center space-x-4 rounded-full border border-rule bg-raised px-8 py-6 shadow-md",
        className
      )}
    >
      {children}
    </nav>
  );
}

export function ProductItem({ title, description, href, src }: ProductItemProps) {
  return (
    <a href={href} className="flex space-x-2">
      {/* galeria — <img> de propósito */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} width={140} height={70} alt={title} className="shrink-0 rounded-(--radius-sm) shadow-2xl" />
      <div>
        <h4 className="mb-1 text-body-title font-bold text-foreground">{title}</h4>
        <p className="max-w-[10rem] text-body-callout text-muted">{description}</p>
      </div>
    </a>
  );
}

export function HoveredLink({ children, className, ...rest }: HoveredLinkProps) {
  return (
    <a {...rest} className={cn("text-muted hover:text-foreground", className)}>
      {children}
    </a>
  );
}
