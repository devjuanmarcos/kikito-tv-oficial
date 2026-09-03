"use client";
/**
 * Attachment — card de arquivo/imagem anexado numa conversa (com estado de
 * upload, ações, e modo de grupo com scroll horizontal), parte do kit de
 * chat (gap real achado na varredura de 2026-09-03). Equivalente ao
 * `Attachment` do shadcn/ui.
 *
 * Decisão novo-vs-variant vs. `cn/file-upload` (já existente): aquele é o
 * WIDGET DE UPLOAD (dropzone, seleção de arquivo, lista de progresso da
 * sessão de upload). `Attachment` é a representação de 1 arquivo JÁ
 * anexado/enviado dentro de uma mensagem de chat — contexto de uso
 * diferente (dropzone vs. card read-only numa bolha), API incompatível
 * (`file-upload` opera sobre `File[]` do browser; `Attachment` é puramente
 * apresentacional, o estado de upload é só uma prop de exibição).
 *
 * `state` cascata via Context pra `AttachmentTitle` saber quando aplicar o
 * shimmer (`uploading`/`processing`) sem o consumidor repetir a prop.
 * Shimmer usa o keyframe `--animate-shimmer` já definido em
 * `kikitocn-tokens.css` (`animate-shimmer`) — existia no token layer sem
 * nenhum consumidor real ainda; barra de destaque translada por cima do
 * texto esmaecido, técnica clássica de "texto carregando".
 *
 * `size`/`orientation` também cascatam (mesmo Context) — controlam o
 * tamanho do slot de mídia e a direção do layout interno.
 */
import { Slot } from "@radix-ui/react-slot";
import * as React from "react";

import { Spinner } from "@/components/ui/cn/spinner";
import { cn } from "@/lib/utils";

import type {
  AttachmentActionProps,
  AttachmentActionsProps,
  AttachmentContentProps,
  AttachmentDescriptionProps,
  AttachmentGroupProps,
  AttachmentMediaProps,
  AttachmentOrientation,
  AttachmentProps,
  AttachmentSize,
  AttachmentState,
  AttachmentTitleProps,
  AttachmentTriggerProps,
} from "./attachment.types";

interface AttachmentContextValue {
  state: AttachmentState;
  size: AttachmentSize;
  orientation: AttachmentOrientation;
}
const AttachmentContext = React.createContext<AttachmentContextValue>({
  state: "done",
  size: "default",
  orientation: "horizontal",
});
function useAttachmentCtx() {
  return React.useContext(AttachmentContext);
}

const MEDIA_SIZE: Record<AttachmentSize, string> = {
  default: "w-10 h-10",
  sm: "w-8 h-8",
  xs: "w-6 h-6",
};
const PADDING_SIZE: Record<AttachmentSize, string> = {
  default: "p-(--spacing-sm)",
  sm: "p-(--spacing-xs)",
  xs: "p-(--spacing-2xs)",
};
const TITLE_SIZE: Record<AttachmentSize, string> = {
  default: "text-body-callout",
  sm: "text-body-caption",
  xs: "text-body-caption",
};

const ErrorIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

export function Attachment({
  state = "done",
  size = "default",
  orientation = "horizontal",
  children,
  className,
  style,
}: AttachmentProps) {
  return (
    <AttachmentContext.Provider value={{ state, size, orientation }}>
      <div
        style={style}
        className={cn(
          "relative flex bg-raised border border-rule rounded-(--radius-md) gap-(--spacing-sm)",
          PADDING_SIZE[size],
          orientation === "vertical" ? "flex-col items-start" : "flex-row items-center",
          state === "error" && "border-danger",
          className
        )}
      >
        {children}
      </div>
    </AttachmentContext.Provider>
  );
}

export function AttachmentMedia({ variant = "icon", children, className }: AttachmentMediaProps) {
  const { state, size } = useAttachmentCtx();
  return (
    <div
      className={cn(
        "shrink-0 flex items-center justify-center rounded-(--radius-sm) overflow-hidden",
        variant === "icon" && "bg-graphite text-faint [&>svg]:w-4 [&>svg]:h-4",
        MEDIA_SIZE[size],
        className
      )}
    >
      {state === "uploading" || state === "processing" ? (
        <Spinner size="xs" intent="current" />
      ) : state === "error" ? (
        <span className="text-danger">
          <ErrorIcon />
        </span>
      ) : (
        children
      )}
    </div>
  );
}

export function AttachmentContent({ children, className }: AttachmentContentProps) {
  return <div className={cn("flex flex-col gap-(--spacing-3xs) min-w-0 flex-1", className)}>{children}</div>;
}

export function AttachmentTitle({ children, className }: AttachmentTitleProps) {
  const { state, size } = useAttachmentCtx();
  const shimmering = state === "uploading" || state === "processing";
  return (
    <div className={cn("font-medium text-foreground truncate", TITLE_SIZE[size], className)}>
      {shimmering ? (
        <span className="relative inline-block overflow-hidden">
          <span className="opacity-50">{children}</span>
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-foreground/50 to-transparent [mix-blend-mode:overlay]"
          />
        </span>
      ) : (
        children
      )}
    </div>
  );
}

export function AttachmentDescription({ children, className }: AttachmentDescriptionProps) {
  return <div className={cn("text-body-caption text-faint truncate", className)}>{children}</div>;
}

export function AttachmentActions({ children, className }: AttachmentActionsProps) {
  // z-10: fica ACIMA do AttachmentTrigger (z-0, cobre o card inteiro) pra continuar clicável.
  return (
    <div className={cn("relative z-10 flex items-center gap-(--spacing-2xs) shrink-0", className)}>{children}</div>
  );
}

export function AttachmentAction({ className, ...props }: AttachmentActionProps) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center w-6 h-6 rounded-(--radius-sm) text-faint hover:bg-graphite hover:text-foreground transition-colors duration-[100ms] [&>svg]:w-3.5 [&>svg]:h-3.5",
        className
      )}
      {...props}
    />
  );
}

/** Overlay cobrindo o card inteiro — ex.: abrir o arquivo num viewer. Fica ATRÁS das ações (z-index menor) pra não capturar o clique delas. */
export function AttachmentTrigger({ asChild = false, children, className, ...props }: AttachmentTriggerProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      type={asChild ? undefined : "button"}
      className={cn("absolute inset-0 z-0 rounded-(--radius-md)", className)}
      {...props}
    >
      {asChild ? children : <span className="sr-only">{children}</span>}
    </Comp>
  );
}

/** Container com scroll horizontal + fade nas bordas (mask-image) pra grupos de anexos. */
export function AttachmentGroup({ children, className }: AttachmentGroupProps) {
  return (
    <div
      className={cn(
        "flex gap-(--spacing-sm) overflow-x-auto py-(--spacing-2xs) [scrollbar-width:none]",
        "[mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%-16px),transparent)]",
        className
      )}
    >
      {children}
    </div>
  );
}
