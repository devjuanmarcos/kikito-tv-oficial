/**
 * SimpleWithCta — navbar compacta em formato de pílula com um item de
 * destaque (CTA). Adaptado de cuicui.day (`common-ui/navbar/simple-with-cta`)
 * — MIT.
 *
 * Absorvido por `navbar-menu` (grupo layout): `NavbarMenu.tsx` já cobre o
 * padrão de mega-menu com hover e painel de mola; este componente cobre o
 * padrão mais simples de barra de links + botão de destaque, sem submenu.
 *
 * Adaptações:
 * - `bg-neutral-100/50 dark:bg-neutral-800/50` -> `bg-raised/80`.
 * - `border-neutral-400/10` -> `border-rule`.
 * - `shadow-xl shadow-black/5` -> `shadow-md` (mesmo nível usado no `Menu` de
 *   `navbar-menu`).
 * - `rounded-2xl` (container) -> `rounded-(--radius-xl)`; `rounded-[14px]`
 *   (link ativo/cta) -> `rounded-(--radius-lg)` (14px, match exato).
 * - Link CTA com gradiente `from-violet-500 to-violet-600` cru -> `bg-patina`
 *   sólido (accent primário — mesmo papel semântico de "ação principal").
 * - `text-neutral-800 dark:text-neutral-300` -> `text-foreground`; hover
 *   `before:bg-neutral-500/20` -> `before:bg-graphite`.
 * - `text-sm` -> `.body-callout`.
 */
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import type { SimpleWithCtaItem, SimpleWithCtaProps } from "./simple-with-cta.types";

export function SimpleWithCta({ items, className, style }: SimpleWithCtaProps) {
  return (
    <nav
      style={style}
      className={cn(
        "relative flex w-fit items-center rounded-(--radius-xl) border border-rule bg-raised/80 p-(--spacing-3xs) shadow-md backdrop-blur-md",
        className
      )}
    >
      <ul className="flex w-fit items-center justify-between gap-(--spacing-sm)">
        {items.map((item) => (
          <li key={item.href}>
            <SimpleWithCtaLink href={item.href} cta={item.cta}>
              {item.label}
            </SimpleWithCtaLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function SimpleWithCtaLink({
  children,
  href,
  cta,
  ...props
}: { cta?: SimpleWithCtaItem["cta"] } & ComponentProps<"a">) {
  return (
    <a
      href={href}
      className={cn(
        "relative inline-flex h-11 w-28 items-center justify-center whitespace-nowrap text-body-callout tracking-tight",
        cta
          ? "rounded-(--radius-lg) bg-patina text-patina-fg shadow-md transition-transform hover:scale-105"
          : "text-foreground before:absolute before:inset-0 before:scale-50 before:rounded-(--radius-lg) before:bg-graphite before:opacity-0 before:transition hover:before:scale-100 hover:before:opacity-100"
      )}
      {...props}
    >
      {children}
    </a>
  );
}
