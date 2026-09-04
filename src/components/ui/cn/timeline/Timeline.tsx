"use client";
import { motion, useScroll, useTransform } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type {
  TimelineProps,
  TimelineDefaultProps,
  TimelineStatus,
  TimelineStepStatus,
  ScrollTimelineProps,
  TimelineProgressProps,
  ActivityFeedProps,
  TimelineScrollProgressProps,
} from "./timeline.types";

/* ════════════════════════════════════════════════════════════════════════
   DEFAULT family — classic vertical timeline
   ════════════════════════════════════════════════════════════════════════ */

const CheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const ActiveIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="12" cy="12" r="5" />
  </svg>
);
const PendingIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
  </svg>
);
const ErrorIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
const WarnIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const DEFAULT_ICONS: Record<TimelineStatus, React.ReactNode> = {
  complete: <CheckIcon />,
  active: <ActiveIcon />,
  pending: <PendingIcon />,
  error: <ErrorIcon />,
  warning: <WarnIcon />,
};

const NODE_STATUS_CLS: Record<TimelineStatus, string> = {
  complete: "bg-success-soft text-success border-(length:--border-width-thin) border-success",
  active:
    "bg-patina-soft text-patina border-(length:--border-width-base) border-patina shadow-[0_0_0_4px_var(--ks-primary-soft)]",
  pending: "bg-graphite text-faint border-(length:--border-width-thin) border-dashed border-rule",
  error: "bg-danger-soft text-danger border-(length:--border-width-thin) border-danger",
  warning: "bg-warning-soft text-warning border-(length:--border-width-thin) border-warning",
};

const LINE_STATUS_CLS: Record<TimelineStatus, string> = {
  complete: "bg-success opacity-40",
  active: "bg-rule",
  pending: "bg-rule",
  error: "bg-danger opacity-30",
  warning: "bg-rule",
};

const TITLE_STATUS_CLS: Record<TimelineStatus, string> = {
  complete: "text-foreground",
  active: "text-foreground",
  pending: "text-muted",
  error: "text-foreground",
  warning: "text-foreground",
};

function DefaultTimeline({ items, variant = "default", lastLine = false, className, style }: TimelineDefaultProps) {
  const isCompact = variant === "compact";
  const isReverse = variant === "reverse";

  const nodeSz = isCompact ? "w-6 h-6 [&>svg]:w-3 [&>svg]:h-3" : "w-8 h-8 [&>svg]:w-4 [&>svg]:h-4";
  const stemW = isCompact ? "w-6" : "w-8";

  return (
    <ol className={cn("list-none p-0 m-0 flex flex-col", className)} style={style}>
      {items.map((item, i) => {
        const status: TimelineStatus = item.status ?? "pending";
        const isLast = i === items.length - 1;

        return (
          <li key={item.id ?? i} className="grid gap-x-4" style={{ gridTemplateColumns: "auto 1fr" }}>
            <div className={cn("flex flex-col items-center shrink-0", stemW)}>
              <span
                className={cn(
                  "rounded-full flex items-center justify-center shrink-0 text-body-callout relative z-[1] transition-[background] duration-[160ms]",
                  nodeSz,
                  NODE_STATUS_CLS[status]
                )}
              >
                {item.icon ?? DEFAULT_ICONS[status]}
              </span>
              {(!isLast || lastLine) && (
                <div
                  className={cn(
                    // w-[2px]: espessura de linha, fora do escopo de spacing (regra de borda ainda não definida)
                    "flex-1 w-[2px] my-(--spacing-2xs) min-h-4 transition-[background] duration-[160ms]",
                    LINE_STATUS_CLS[status]
                  )}
                />
              )}
            </div>

            <div
              className={cn(
                "min-w-0",
                // pb varia por variant (compact/default): escala própria do componente, não migra
                isLast ? "pb-0" : isCompact ? "pb-[0.875rem]" : "pb-6"
              )}
            >
              <div
                className={cn(
                  "flex items-start justify-between gap-(--spacing-md) min-h-8 pt-(--spacing-2xs)",
                  isReverse && "flex-row-reverse"
                )}
              >
                <div className="flex items-center gap-(--spacing-sm) flex-wrap min-w-0">
                  <span
                    className={cn(
                      "font-semibold leading-snug",
                      isCompact ? "text-body-callout" : "text-body-paragraph",
                      TITLE_STATUS_CLS[status]
                    )}
                  >
                    {item.title}
                  </span>
                  {item.badge && <span className="shrink-0">{item.badge}</span>}
                </div>
                {item.timestamp && (
                  <time className="text-body-caption text-faint whitespace-nowrap shrink-0 pt-[3px] tabular-nums">
                    {item.timestamp}
                  </time>
                )}
              </div>
              {item.description && (
                <div className={cn("text-muted leading-relaxed mt-(--spacing-2xs) text-body-callout")}>
                  {item.description}
                </div>
              )}
              {item.actions && (
                <div
                  // mt-[0.625rem] (10px): sem match exato na escala de spacing
                  className="flex gap-(--spacing-sm) flex-wrap mt-[0.625rem]"
                >
                  {item.actions}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   SCROLL family — absorbed from ScrollTimeline
   ════════════════════════════════════════════════════════════════════════ */

const SCROLL_INTENT_DOT: Record<string, string> = {
  primary: "border-patina text-patina",
  secondary: "border-kinpaku text-kinpaku",
  tertiary: "border-violet text-violet",
  quaternary: "border-rose text-rose",
  success: "border-success text-success",
  warning: "border-warning text-warning",
  danger: "border-danger text-danger",
  info: "border-info text-info",
};

const SCROLL_LINE_CLS: Record<string, string> = {
  alternating: "before:left-1/2 before:-translate-x-1/2",
  left: "before:left-5 before:translate-x-0",
  right: "before:right-5 before:left-auto before:translate-x-0",
};

function ScrollTimelineImpl({ events, orientation = "alternating", className, style }: ScrollTimelineProps) {
  return (
    <div
      className={cn(
        "relative py-(--spacing-sm)",
        'before:content-[""] before:absolute before:top-0 before:bottom-0 before:w-[2px] before:bg-rule',
        SCROLL_LINE_CLS[orientation] ?? SCROLL_LINE_CLS.alternating,
        className
      )}
      style={style}
      role="list"
    >
      {events.map((event, idx) => {
        const intent = event.intent ?? "neutral";
        const isOdd = idx % 2 === 0;
        const isAlt = orientation === "alternating";
        const dotCls = SCROLL_INTENT_DOT[intent] ?? "";

        return (
          <div
            key={event.id}
            className={cn(
              "flex items-start gap-(--spacing-lg) relative mb-(--spacing-2xl)",
              isAlt && isOdd && "flex-row-reverse",
              orientation === "left" && "pl-12",
              orientation === "right" && "pr-12 justify-end"
            )}
            role="listitem"
          >
            <div
              className={cn(
                "w-9 h-9 rounded-full bg-raised border-(length:--border-width-base) border-rule flex items-center justify-center flex-shrink-0 z-[1] text-body-paragraph text-muted transition-[border-color] duration-200",
                dotCls
              )}
            >
              {event.icon ?? "●"}
            </div>
            <div className="flex-1 bg-raised border border-rule rounded-(--radius-md) px-(--spacing-lg) py-(--spacing-md) min-w-0">
              <div className="text-body-caption text-muted mb-(--spacing-2xs) font-semibold uppercase tracking-[0.06em]">
                {event.date}
              </div>
              <div className="text-body-callout font-semibold text-foreground mb-(--spacing-2xs)">{event.title}</div>
              {event.description && (
                <div className="text-body-callout text-muted leading-[1.5]">{event.description}</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   PROGRESS family — absorbed from TimelineProgress
   ════════════════════════════════════════════════════════════════════════ */

const PROGRESS_STATUS_CIRCLE: Record<TimelineStepStatus, string> = {
  completed: "bg-success border-success text-success-fg",
  current: "bg-transparent border-patina text-patina ring-4 ring-patina/20",
  upcoming: "bg-transparent border-rule text-faint",
  error: "bg-danger border-danger text-danger-fg",
};
const PROGRESS_STATUS_LINE: Record<TimelineStepStatus, string> = {
  completed: "bg-success",
  current: "bg-rule",
  upcoming: "bg-rule",
  error: "bg-danger",
};

const ProgressCheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true" className="w-3 h-3">
    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ProgressXIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true" className="w-3 h-3">
    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
  </svg>
);

function TimelineProgressImpl({ steps, orientation = "horizontal", className, style }: TimelineProgressProps) {
  const isVertical = orientation === "vertical";

  return (
    <div style={style} className={cn("flex", isVertical ? "flex-col gap-0" : "items-start", className)}>
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        return (
          <div
            key={step.id}
            aria-current={step.status === "current" ? "step" : undefined}
            className={cn("flex", isVertical ? "flex-row gap-(--spacing-md)" : "flex-col items-center flex-1")}
          >
            {/* Node + connector */}
            <div className={cn(isVertical ? "flex flex-col items-center" : "flex items-center w-full")}>
              <div
                className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-full border-(length:--border-width-base) flex-shrink-0 transition-all duration-[200ms] font-semibold text-body-caption",
                  PROGRESS_STATUS_CIRCLE[step.status]
                )}
              >
                {step.icon && step.status === "upcoming" ? (
                  <span className="text-body-callout leading-none">{step.icon}</span>
                ) : step.status === "completed" ? (
                  <ProgressCheckIcon />
                ) : step.status === "error" ? (
                  <ProgressXIcon />
                ) : step.icon ? (
                  <span className="text-body-callout leading-none">{step.icon}</span>
                ) : (
                  <span>{i + 1}</span>
                )}
              </div>
              {!isLast && (
                <div
                  className={cn(
                    "transition-[background] duration-[200ms]",
                    isVertical ? "w-px h-8 mx-auto" : "flex-1 h-px mx-(--spacing-sm)",
                    PROGRESS_STATUS_LINE[step.status]
                  )}
                />
              )}
            </div>

            {/* Label */}
            <div className={cn(isVertical ? "pb-(--spacing-lg) pt-(--spacing-xs)" : "mt-(--spacing-sm) text-center")}>
              <p
                className={cn(
                  "text-body-callout font-medium",
                  step.status === "upcoming" ? "text-faint" : "text-foreground"
                )}
              >
                {step.label}
              </p>
              {step.description && <p className="text-body-caption text-faint">{step.description}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   ACTIVITY family — absorbed from ActivityFeed
   ════════════════════════════════════════════════════════════════════════ */

const ACTIVITY_INTENT_COLOR: Record<string, string> = {
  primary: "var(--ks-primary)",
  secondary: "var(--ks-kinpaku)",
  success: "var(--ks-success)",
  warning: "var(--ks-warning)",
  danger: "var(--ks-danger)",
  info: "var(--ks-info)",
  neutral: "var(--ks-text-muted)",
};

const ActivityDefaultIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
  </svg>
);

function ActivityFeedImpl({ items, compact = false, className, style }: ActivityFeedProps) {
  // pad/sz/svgSz/stemL/stemT: escala própria do componente por densidade (compact/default), não migra pra spacing genérico
  const pad = compact ? "py-2 gap-[10px]" : "py-3 gap-3";
  const sz = compact ? "w-6 h-6" : "w-[30px] h-[30px]";
  const svgSz = compact ? "[&>svg]:w-3 [&>svg]:h-3" : "[&>svg]:w-[14px] [&>svg]:h-[14px]";
  const stemL = compact ? "left-3" : "left-[15px]";
  const stemT = compact ? "top-9" : "top-11";

  return (
    <div className={cn("w-full", className)} style={style}>
      <div className="flex flex-col">
        {items.map((item, idx) => {
          const intent = item.intent ?? "primary";
          const color = ACTIVITY_INTENT_COLOR[intent] ?? "var(--ks-primary)";
          const isLast = idx === items.length - 1;

          return (
            <div key={item.id} className={cn("flex relative", pad)}>
              {!isLast && <div className={cn("absolute bottom-0 w-px bg-rule", stemL, stemT)} />}
              {item.avatar ? (
                <div
                  aria-hidden="true"
                  className={cn("rounded-full shrink-0 z-[1]", sz)}
                  style={{ backgroundImage: `url(${item.avatar})`, backgroundSize: "cover" }}
                />
              ) : item.avatarFallback ? (
                <div
                  aria-hidden="true"
                  className={cn(
                    "rounded-full shrink-0 z-[1] flex items-center justify-center bg-patina text-patina-fg text-body-caption font-bold",
                    sz
                  )}
                >
                  {item.avatarFallback[0].toUpperCase()}
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className={cn("rounded-full shrink-0 z-[1] flex items-center justify-center border", sz, svgSz)}
                  style={{
                    background: `color-mix(in srgb,${color} 15%,var(--ks-lacquer-raised))`,
                    borderColor: `color-mix(in srgb,${color} 30%,transparent)`,
                    color,
                  }}
                >
                  {item.icon ?? <ActivityDefaultIcon />}
                </div>
              )}

              <div className="flex-1 min-w-0">
                <p className="text-body-callout text-foreground leading-normal">{item.title}</p>
                {item.description && (
                  <p className="text-body-caption text-muted opacity-70 mt-[2px] leading-snug">{item.description}</p>
                )}
              </div>

              <span className="text-body-caption text-muted opacity-45 whitespace-nowrap mt-[2px] shrink-0">
                {item.time}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   SCROLL-PROGRESS family — adaptado da Aceternity UI (`Timeline`, ver
   docs/component-import/aceternity/PLAN.md). Decision-0: NÃO é componente
   novo — `variant="scroll"` já existia mas era mal nomeada (cards estáticos
   alternados, sem `useScroll` de verdade); esta variante é o que o nome
   "scroll" deveria significar: uma linha vertical que se desenha conforme o
   usuário rola a página, via `useScroll`/`useTransform` de verdade.

   Cores: `bg-white dark:bg-neutral-950` (fundo de página fixo) removido —
   diferente do original (pensado como seção de página inteira), aqui é um
   componente embutível, então não força bg própria (mesmo padrão de
   `ScrollTimelineImpl`/`ActivityFeedImpl`, que também não tem bg própria).
   `text-black dark:text-white` (heading) -> `text-foreground`.
   `text-neutral-700 dark:text-neutral-300` (description) -> `text-muted`.
   `text-neutral-500` (título de cada item) -> `text-muted`. Nó:
   `bg-white dark:bg-black` (anel externo) -> `bg-canvas`; `bg-neutral-200
   dark:bg-neutral-800 border-neutral-300 dark:border-neutral-700` (núcleo)
   -> `bg-graphite border-rule`, mesmo par usado no node "pending" do
   `DefaultTimeline`. Trilho: `via-neutral-200 dark:via-neutral-700` ->
   `via-rule`. Linha animada (progresso de scroll): `from-purple-500
   via-blue-500` -> `from-violet via-patina`, dupla de acentos de marca
   (mesmo espírito do glitch cromático usado em `Spinner
   variant="shimmer-text"`) em vez de cores livres.
   ════════════════════════════════════════════════════════════════════════ */

function ScrollProgressTimelineImpl({ items, heading, description, className, style }: TimelineScrollProgressProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    setHeight(el.getBoundingClientRect().height);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) setHeight(entry.contentRect.height);
    });
    resizeObserver.observe(el);
    return () => resizeObserver.unobserve(el);
  }, [items.length]);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 10%", "end 50%"] });
  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className={cn("w-full", className)} style={style} ref={containerRef}>
      {(heading || description) && (
        <div className="mx-auto max-w-7xl px-(--spacing-lg) pb-(--spacing-2xl)">
          {heading && <h2 className="heading-04-bold mb-(--spacing-md) max-w-4xl text-foreground">{heading}</h2>}
          {description && <p className="max-w-sm text-body-callout text-muted">{description}</p>}
        </div>
      )}

      <div ref={listRef} className="relative mx-auto max-w-7xl pb-(--spacing-2xl)">
        {items.map((item, index) => (
          <div key={index} className="flex justify-start gap-(--spacing-xl) pt-(--spacing-xl) md:pt-40">
            <div className="sticky top-40 z-40 flex max-w-xs shrink-0 flex-col items-center self-start md:w-full md:max-w-sm md:flex-row">
              <div className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-canvas">
                <div className="h-4 w-4 rounded-full border-(length:--border-width-hairline) border-rule bg-graphite p-(--spacing-sm)" />
              </div>
              <h3 className="hidden text-heading-04 font-bold text-muted md:block md:pl-20">{item.title}</h3>
            </div>

            <div className="relative w-full pr-(--spacing-lg) pl-20 md:pl-(--spacing-lg)">
              <h3 className="mb-(--spacing-lg) block text-left text-heading-05 font-bold text-muted md:hidden">
                {item.title}
              </h3>
              {item.content}
            </div>
          </div>
        ))}

        <div
          style={{ height: `${height}px` }}
          className="absolute top-0 left-8 w-[2px] overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-rule to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-violet from-[0%] via-patina via-[10%] to-transparent"
          />
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Timeline — Super component.
   `variant` dispatches the family:
     'default' | 'compact' | 'reverse'  → classic vertical timeline
     'scroll'                            → absorbed ScrollTimeline (cards estáticos alternados)
     'scroll-progress'                   → linha desenhada em tempo real via useScroll (Aceternity)
     'progress'                          → absorbed TimelineProgress
     'activity'                          → absorbed ActivityFeed
   ════════════════════════════════════════════════════════════════════════ */
export function Timeline(props: TimelineProps) {
  switch (props.variant) {
    case "scroll":
      return <ScrollTimelineImpl {...props} />;
    case "scroll-progress":
      return <ScrollProgressTimelineImpl {...props} />;
    case "progress":
      return <TimelineProgressImpl {...props} />;
    case "activity":
      return <ActivityFeedImpl {...props} />;
    default:
      return <DefaultTimeline {...props} />;
  }
}
