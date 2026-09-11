"use client";
/**
 * CodeSnippet — chip clicável em formato de pílula que copia o próprio
 * conteúdo pra área de transferência (ex.: comando `npm install`).
 * Adaptado de cuicui.day (application-ui/code/code-snippet, `CommandCode`),
 * MIT.
 *
 * Adaptações:
 * - `bg-amber-300/20 text-amber-800 dark:text-amber-400` -> `bg-warning-soft
 *   text-warning-soft-fg` (par -soft/-soft-fg pré-validado AA, mesmo papel
 *   visual do âmbar de destaque da origem).
 * - `toast.success(...)` (sonner) + hook `useCopyToClipboard` próprio da
 *   cuicui removidos — estado local `copied` (mesmo padrão já usado no
 *   `CodeBlock.tsx` irmão), sem depender de um provider de toast montado.
 * - `ClipboardIcon` (lucide-react) -> SVG inline `currentColor`.
 */
import { useState } from "react";

import { cn } from "@/lib/utils";

import type { CodeSnippetProps } from "./code-snippet.types";

const ClipboardIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
  </svg>
);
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

export function CodeSnippet({ children, onCopy, className, style }: CodeSnippetProps) {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard.writeText(children).then(() => {
      setCopied(true);
      onCopy?.(children);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <button
      type="button"
      onClick={copy}
      style={style}
      aria-label={copied ? "Copied!" : "Copy command"}
      aria-live="polite"
      className={cn(
        "group flex items-center justify-between gap-(--spacing-xl) rounded-(--radius-pill) bg-warning-soft px-(--spacing-xl) py-(--spacing-md) text-warning-soft-fg tracking-tighter transition-all hover:opacity-80 active:scale-95",
        className
      )}
    >
      <code className="overflow-hidden text-ellipsis whitespace-nowrap text-left font-mono text-body-callout">
        {children}
      </code>
      <span className="shrink-0 [&>svg]:h-[1.125rem] [&>svg]:w-[1.125rem]">
        {copied ? <CheckIcon /> : <ClipboardIcon />}
      </span>
    </button>
  );
}
