"use client";
/**
 * FloatingGrowingBanner — pílula compacta que expande num campo de e-mail
 * ao passar o mouse (ou focar via teclado). Adaptado de cuicui.day
 * (application-ui/banners/floating-growing-banner), MIT.
 *
 * Decisão de destino (item 3 do batch cuicui-app-01): absorvido por `banner`,
 * não por `sticky-banner` — o comportamento é hover-to-grow, não
 * slide-in-on-scroll (não reage a scroll, não tem `position: sticky`).
 *
 * Adaptações:
 * - `fixed inset-x-0 top-0` da origem removido — vira um bloco inline
 *   autocontido; posicionamento fixo no viewport é decisão do consumidor
 *   via `className`, mesmo padrão já usado no `Banner`/`StickyBanner`.
 * - `bg-indigo-600 text-white` -> `bg-patina text-patina-fg` (accent
 *   primário do design system, mesmo papel visual do indigo na origem).
 * - `bg-indigo-200/30` (fundo do input) -> `bg-patina-fg/15` (tint sobre o
 *   próprio texto-em-cima-do-patina, em vez de reintroduzir uma cor fixa).
 * - `border-white/20` / `shadow-[...rgba(248,248,248,0.2)...]`: mantidos
 *   literais — glare/brilho decorativo sobre um fundo sólido, independente
 *   de tema (mesma exceção documentada no CLAUDE.md pra reflexos de luz).
 * - `toast.success(...)` (sonner) removido — dependência externa a menos;
 *   vira callback `onSubmit(email)`, o consumidor decide como tratar.
 * - Adicionado `group-focus-within` ao lado de `group-hover` (a11y — expande
 *   também ao tabular pro campo, não só no hover do mouse).
 * - Duração das transições (700/1000ms, CSS puro `transition-*` do
 *   Tailwind) mantida 1:1 da origem — fora do escopo dos presets de
 *   `@/lib/motion`, que cobrem só a prop `transition` da lib `motion`.
 * - `blur-0` (usado na origem) -> `blur-none`: achado real testando no
 *   navegador — `blur-0`/`group-hover:blur-0` não geram NENHUMA regra CSS
 *   neste Tailwind v4 (a escala de `blur` não tem step "0"), então o filtro
 *   ficava travado em `blur-md` mesmo em hover. `blur-none` é o step real
 *   da escala que reseta pra `filter: none`.
 */
import { useState } from "react";

import { cn } from "@/lib/utils";

import type { FloatingGrowingBannerProps } from "./floating-growing-banner.types";

const SendIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m3 3 3 9-3 9 19-9Z" />
    <path d="M6 12h16" />
  </svg>
);

export function FloatingGrowingBanner({
  label = "Subscribe to the newsletter",
  inputLabel = "Enter your email",
  placeholder = "email@example.com",
  onSubmit,
  className,
  style,
}: FloatingGrowingBannerProps) {
  const [value, setValue] = useState("");

  function submit() {
    if (!value) return;
    onSubmit?.(value);
    setValue("");
  }

  return (
    <div
      style={style}
      className={cn(
        "group relative flex h-8 w-full max-w-[280px] items-center justify-center overflow-hidden text-nowrap rounded-(--radius-2xl) border border-patina-fg/20 bg-patina text-patina-fg shadow-lg transition-all duration-700 hover:h-12 hover:max-w-[380px] hover:border-patina-fg/30",
        // glare decorativo: reflexo de luz precisa ficar branco/literal
        // independente do tema — sem token equivalente (CLAUDE.md, exceções)
        "shadow-[2px_4px_16px_0px_rgba(248,248,248,0.2)_inset]",
        className
      )}
    >
      <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-body-callout font-medium tracking-tight opacity-100 blur-none transition-all duration-700 group-hover:-translate-y-12 group-hover:opacity-0 group-hover:blur-md group-focus-within:-translate-y-12 group-focus-within:opacity-0 group-focus-within:blur-md">
        {label}
      </p>
      <label
        htmlFor="floating-growing-banner-email"
        className="absolute top-1/2 left-(--spacing-lg) -translate-y-1/2 text-body-caption font-medium tracking-tighter opacity-0 blur-md transition-all duration-1000 group-hover:opacity-100 group-hover:blur-none group-focus-within:opacity-100 group-focus-within:blur-none"
      >
        {inputLabel}
      </label>
      <input
        id="floating-growing-banner-email"
        type="email"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setValue("");
          if (e.key === "Enter") submit();
        }}
        placeholder={placeholder}
        className={cn(
          "absolute top-1/2 right-(--spacing-sm) w-56 -translate-y-1/2 rounded-(--radius-sm) bg-patina-fg/15 px-(--spacing-sm) py-(--spacing-2xs) text-body-callout text-patina-fg tracking-tighter opacity-0 blur-md outline-hidden ring-0 transition-all duration-1000 placeholder:text-patina-fg/60 group-hover:opacity-100 group-hover:blur-none group-focus-within:opacity-100 group-focus-within:blur-none",
          value && "mr-6"
        )}
      />
      <button
        type="button"
        onClick={submit}
        aria-label="Enviar"
        className={cn(
          "absolute top-1/2 right-(--spacing-xs) -translate-y-1/2 border-none bg-transparent p-0 text-patina-fg transition-all delay-500 duration-1000 hover:scale-110 [&>svg]:h-5 [&>svg]:w-5",
          value ? "opacity-100 blur-none" : "opacity-0 blur-md"
        )}
      >
        <SendIcon />
      </button>
    </div>
  );
}
