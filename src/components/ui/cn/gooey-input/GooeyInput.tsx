"use client";
/**
 * GooeyInput — botão de busca que expande num input, com um filtro SVG
 * "goo" (`feGaussianBlur` + `feColorMatrix`) que funde visualmente a bolha
 * do ícone destacado ao campo enquanto ele cresce. Adaptado da Aceternity
 * UI (ver `docs/component-import/aceternity/PLAN.md`). Componente novo,
 * grupo "inputs".
 *
 * Adaptações:
 * - A origem foi escrita com tokens shadcn (`bg-foreground text-background`,
 *   `ring-border`, `ring-ring`, `ring-offset-background`) → tokens CN:
 *   `bg-foreground` + `text-[var(--ks-canvas)]` (superfície invertida —
 *   não há token de texto pra isso, valor arbitrário documentado),
 *   `ring-rule`, `ring-patina`, `ring-offset-[var(--ks-canvas)]`.
 * - `text-sm` → `text-body-callout`. `filterId`/`layoutId` já usavam
 *   `useId()` sanitizado. Toda a máquina de expand/collapse controlado/
 *   não-controlado preservada 1:1.
 */
import { motion } from "motion/react";
import { type ChangeEvent, useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

import { MOTION_DURATION } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { GooeyInputProps } from "./gooey-input.types";

const transition = { duration: MOTION_DURATION.deliberate, type: "spring" as const, bounce: 0.25 };
const iconBubbleVariants = { collapsed: { scale: 0, opacity: 0 }, expanded: { scale: 1, opacity: 1 } };
// superfície invertida — não há token de texto pra fundo escuro sólido
const SURFACE = "bg-foreground text-[var(--ks-canvas)] shadow-sm ring-1 ring-rule";

function GooeyFilter({ filterId, blur }: { filterId: string; blur: number }) {
  return (
    <svg className="absolute hidden h-0 w-0" aria-hidden>
      <defs>
        <filter id={filterId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation={blur} result="blur" />
          <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
  );
}

function SearchIcon({ layoutId }: { layoutId: string }) {
  return (
    <motion.svg
      layoutId={layoutId}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      className="size-4 shrink-0"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </motion.svg>
  );
}

export function GooeyInput({
  placeholder = "Buscar…",
  className,
  classNames,
  collapsedWidth = 115,
  expandedWidth = 200,
  expandedOffset = 50,
  gooeyBlur = 5,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onOpenChange,
  disabled = false,
}: GooeyInputProps) {
  const safeId = useId().replace(/:/g, "");
  const filterId = `ks-gooey-filter-${safeId}`;
  const iconLayoutId = `ks-gooey-icon-${safeId}`;
  const inputLayoutId = `ks-gooey-field-${safeId}`;

  const inputRef = useRef<HTMLInputElement>(null);
  const prevExpandedRef = useRef(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [uncontrolled, setUncontrolled] = useState(defaultValue);

  const isControlled = valueProp !== undefined;
  const searchText = isControlled ? valueProp : uncontrolled;

  const setSearchText = useCallback(
    (next: string) => {
      if (!isControlled) setUncontrolled(next);
      onValueChange?.(next);
    },
    [isControlled, onValueChange]
  );

  const setExpanded = useCallback(
    (next: boolean) => {
      setIsExpanded(next);
      onOpenChange?.(next);
    },
    [onOpenChange]
  );

  useEffect(() => {
    if (isExpanded) inputRef.current?.focus();
    else if (prevExpandedRef.current) setSearchText("");
    prevExpandedRef.current = isExpanded;
  }, [isExpanded, setSearchText]);

  const buttonVariants = useMemo(
    () => ({
      collapsed: { width: collapsedWidth, marginLeft: 0 },
      expanded: { width: expandedWidth, marginLeft: expandedOffset },
    }),
    [collapsedWidth, expandedWidth, expandedOffset]
  );

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => setSearchText(e.target.value),
    [setSearchText]
  );
  const handleBlur = useCallback(() => {
    if (!searchText) setExpanded(false);
  }, [searchText, setExpanded]);

  return (
    <div className={cn("relative flex items-center justify-center", className, classNames?.root)}>
      <GooeyFilter filterId={filterId} blur={gooeyBlur} />
      <div
        className={cn("relative flex h-10 items-center justify-center", classNames?.filterWrap)}
        style={{ filter: `url(#${filterId})` }}
      >
        <motion.div
          className={cn("flex h-10 items-center justify-center", classNames?.buttonRow)}
          variants={buttonVariants}
          initial="collapsed"
          animate={isExpanded ? "expanded" : "collapsed"}
          transition={transition}
        >
          <button
            type="button"
            disabled={disabled}
            onClick={() => !disabled && setExpanded(true)}
            className={cn(
              "flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-body-callout font-medium outline-none transition-[color,box-shadow] focus-visible:ring-2 focus-visible:ring-patina focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ks-canvas)] disabled:pointer-events-none disabled:opacity-50",
              SURFACE,
              classNames?.trigger
            )}
          >
            {!isExpanded && <SearchIcon layoutId={iconLayoutId} />}
            <motion.input
              layoutId={inputLayoutId}
              ref={inputRef}
              type="search"
              enterKeyHint="search"
              autoComplete="off"
              value={searchText}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={disabled || !isExpanded}
              placeholder={placeholder}
              className={cn(
                "h-full min-w-0 flex-1 bg-transparent text-body-callout text-[var(--ks-canvas)] outline-none",
                isExpanded
                  ? "placeholder:text-[var(--ks-canvas)]/50"
                  : "pointer-events-none placeholder:text-[var(--ks-canvas)]/80",
                classNames?.input
              )}
            />
          </button>
        </motion.div>

        <motion.div
          className={cn(
            "absolute top-1/2 left-0 flex size-10 -translate-y-1/2 items-center justify-center",
            classNames?.bubble
          )}
          variants={iconBubbleVariants}
          initial="collapsed"
          animate={isExpanded ? "expanded" : "collapsed"}
          transition={transition}
        >
          <div
            className={cn("flex size-10 items-center justify-center rounded-full", SURFACE, classNames?.bubbleSurface)}
          >
            <SearchIcon layoutId={iconLayoutId} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
