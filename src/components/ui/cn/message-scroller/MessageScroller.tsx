"use client";
/**
 * MessageScroller — scroller de transcrição de chat com comportamento de
 * "seguir a borda ao vivo" (auto-scroll pro fim enquanto chega conteúdo
 * novo streamado, só enquanto o leitor não rolou pra cima) + botão de
 * pular pro fim/início. Parte do kit de chat (gap real achado na varredura
 * de 2026-09-03). Equivalente ao `MessageScroller` do shadcn/ui.
 *
 * Nenhum componente de `cn/` cobria isso — `scroll-area/ScrollArea` é um
 * scroll container genérico (thumb estilizado), sem NENHUMA lógica de
 * "seguir o fim enquanto está no fim" nem botão de pular, que é o
 * comportamento inteiro que dá nome a este componente. Componente novo,
 * não variant.
 *
 * Escopo desta implementação — simplificações DOCUMENTADAS em relação à
 * origem (real, não escondido):
 * - Detecção de "está no fim" via `scrollTop`/`scrollHeight` + `ResizeObserver`
 *   no conteúdo (dispara reflow → auto-scroll), não `IntersectionObserver`
 *   por item. Cobre o caso de uso real (seguir streaming) com uma fração da
 *   complexidade.
 * - `useMessageScrollerVisibility()` (currentAnchorId/visibleMessageIds via
 *   IntersectionObserver por linha) NÃO foi implementado — exigiria
 *   registrar TODO `MessageScrollerItem` num observer próprio; escopo maior
 *   que o valor real pra este pacote (ninguém pediu "saber qual mensagem
 *   está visível", o pedido real era "acompanhar o streaming"). `scrollAnchor`
 *   em `MessageScrollerItem` fica documentado/aceito na API mas não afeta
 *   o scroll ainda — ponto de extensão futuro.
 * - `defaultScrollPosition="last-anchor"` tratado como `"end"`.
 * - `preserveScrollOnPrepend`/`scrollPreviousItemPeek` não implementados
 *   (preservar posição ao inserir histórico ACIMA do scroll — feature real,
 *   mas o caso comum de "conversa cresce pra baixo" já está coberto).
 */
import * as React from "react";

import { Button } from "@/components/ui/cn/button";
import { cn } from "@/lib/utils";

import type {
  MessageScrollerButtonProps,
  MessageScrollerContentProps,
  MessageScrollerItemProps,
  MessageScrollerProps,
  MessageScrollerProviderProps,
  MessageScrollerViewportProps,
} from "./message-scroller.types";

const AT_EDGE_THRESHOLD = 24;

interface MessageScrollerContextValue {
  viewportRef: React.RefObject<HTMLDivElement | null>;
  /** Observado (ResizeObserver) pra saber quando conteúdo novo chegou — precisa ser o elemento
   *  que CRESCE (a transcrição), não o viewport, que tem altura fixa (`flex-1`) e nunca redimensiona
   *  sozinho por causa de overflow interno. Achado real: apontar o observer pro viewport nunca
   *  disparava o auto-scroll, porque o viewport nunca muda de tamanho quando o conteúdo transborda. */
  contentRef: React.RefObject<HTMLDivElement | null>;
  atBottom: boolean;
  atTop: boolean;
  handleScroll: (e: React.UIEvent<HTMLDivElement>) => void;
  scrollToEnd: (opts?: { smooth?: boolean }) => void;
  scrollToStart: (opts?: { smooth?: boolean }) => void;
}

const MessageScrollerContext = React.createContext<MessageScrollerContextValue | null>(null);

function useMessageScrollerCtx(hookName: string) {
  const ctx = React.useContext(MessageScrollerContext);
  if (!ctx) throw new Error(`${hookName} deve ser usado dentro de <MessageScrollerProvider>`);
  return ctx;
}

/** Controles de navegação: pular pro início/fim da transcrição. */
export function useMessageScroller() {
  const ctx = useMessageScrollerCtx("useMessageScroller");
  return { scrollToEnd: ctx.scrollToEnd, scrollToStart: ctx.scrollToStart };
}

/** `{ start, end }` — true quando ainda dá pra rolar mais naquela direção (o oposto de "já está na borda"). */
export function useMessageScrollerScrollable() {
  const ctx = useMessageScrollerCtx("useMessageScrollerScrollable");
  return { start: !ctx.atTop, end: !ctx.atBottom };
}

export function MessageScrollerProvider({
  autoScroll = true,
  defaultScrollPosition = "end",
  children,
}: MessageScrollerProviderProps) {
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [atBottom, setAtBottom] = React.useState(true);
  const [atTop, setAtTop] = React.useState(true);

  const scrollToEnd = React.useCallback((opts?: { smooth?: boolean }) => {
    const el = viewportRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: opts?.smooth === false ? "auto" : "smooth" });
  }, []);
  const scrollToStart = React.useCallback((opts?: { smooth?: boolean }) => {
    const el = viewportRef.current;
    if (!el) return;
    el.scrollTo({ top: 0, behavior: opts?.smooth === false ? "auto" : "smooth" });
  }, []);

  const handleScroll = React.useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    setAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight < AT_EDGE_THRESHOLD);
    setAtTop(el.scrollTop < AT_EDGE_THRESHOLD);
  }, []);

  // posição inicial ao montar ("last-anchor" tratado como "end" -- ver comentário no topo do arquivo)
  React.useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    el.scrollTop = defaultScrollPosition === "start" ? 0 : el.scrollHeight;
    // roda só na montagem -- reposicionar a cada render quebraria a leitura do usuário
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // segue o fim automaticamente enquanto chega conteúdo novo E o leitor já estava lá --
  // observa o CONTEÚDO (contentRef), não o viewport (ver comentário no tipo do contexto acima).
  React.useEffect(() => {
    const viewportEl = viewportRef.current;
    const contentEl = contentRef.current;
    if (!viewportEl || !contentEl || !autoScroll) return;
    const ro = new ResizeObserver(() => {
      if (atBottom) viewportEl.scrollTop = viewportEl.scrollHeight;
    });
    ro.observe(contentEl);
    return () => ro.disconnect();
  }, [autoScroll, atBottom]);

  const value = React.useMemo(
    () => ({ viewportRef, contentRef, atBottom, atTop, handleScroll, scrollToEnd, scrollToStart }),
    [atBottom, atTop, handleScroll, scrollToEnd, scrollToStart]
  );

  return <MessageScrollerContext.Provider value={value}>{children}</MessageScrollerContext.Provider>;
}

export function MessageScroller({ children, className, style }: MessageScrollerProps) {
  return (
    <div style={style} className={cn("relative flex flex-col min-h-0 w-full", className)}>
      {children}
    </div>
  );
}

export function MessageScrollerViewport({ children, className }: MessageScrollerViewportProps) {
  const { viewportRef, handleScroll } = useMessageScrollerCtx("MessageScrollerViewport");
  return (
    <div
      ref={viewportRef}
      onScroll={handleScroll}
      className={cn("flex-1 min-h-0 overflow-y-auto overscroll-contain", className)}
    >
      {children}
    </div>
  );
}

export function MessageScrollerContent({ children, className }: MessageScrollerContentProps) {
  const { contentRef } = useMessageScrollerCtx("MessageScrollerContent");
  return (
    <div
      ref={contentRef}
      role="log"
      aria-live="polite"
      className={cn("flex flex-col gap-(--spacing-md) p-(--spacing-md)", className)}
    >
      {children}
    </div>
  );
}

export function MessageScrollerItem({ scrollAnchor, children, className }: MessageScrollerItemProps) {
  return (
    <div data-scroll-anchor={scrollAnchor || undefined} className={className}>
      {children}
    </div>
  );
}

const ChevronDownIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);
const ChevronUpIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
  >
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

/** Só aparece quando o leitor NÃO está na borda correspondente (ex.: "end" some quando já está no fim). */
export function MessageScrollerButton({ side = "end", children, className }: MessageScrollerButtonProps) {
  const { scrollToEnd, scrollToStart } = useMessageScroller();
  const { start, end } = useMessageScrollerScrollable();
  const visible = side === "end" ? end : start;

  if (!visible) return null;

  return (
    <Button
      type="button"
      variant="solid"
      intent="neutral"
      size="sm"
      rounded="full"
      iconOnly={!children}
      iconLeft={side === "end" ? <ChevronDownIcon /> : <ChevronUpIcon />}
      onClick={() => (side === "end" ? scrollToEnd() : scrollToStart())}
      aria-label={side === "end" ? "Ir para o fim da conversa" : "Ir para o início da conversa"}
      className={cn(
        "absolute left-1/2 -translate-x-1/2 shadow-[0_4px_16px_oklch(0%_0_0/0.3)] z-10",
        side === "end" ? "bottom-(--spacing-md)" : "top-(--spacing-md)",
        className
      )}
    >
      {children}
    </Button>
  );
}
