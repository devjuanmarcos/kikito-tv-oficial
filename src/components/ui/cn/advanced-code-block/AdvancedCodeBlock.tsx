"use client";
/**
 * AdvancedCodeBlock — bloco de código com syntax highlighting real via
 * Shiki, nome de arquivo e botão de copiar. Adaptado de cuicui.day
 * (application-ui/code/advanced-code-block), MIT.
 *
 * Adaptações:
 * - Origem era um Server Component async (`ShikiCode`) — vira client
 *   component com highlight sob demanda (`useEffect`) pra poder ser
 *   importado de qualquer lugar (inclusive árvore client-only, como o
 *   showcase do CN), mesmo trade-off já aceito no `KkCodeBlock.tsx` do
 *   dashboard (que É Server Component, mas ali o consumo é diferente).
 * - `bg-neutral-200/70 dark:bg-[rgb(33,33,38)]` -> paleta fixa
 *   `#0d1117`/`#161b22`/`#8b949e`, o mesmo par já usado no `KkCodeBlock.tsx`
 *   do dashboard pro tema "github-dark" — cor exigida pra casar com o fundo
 *   do tema Shiki escolhido, sem token equivalente (o texto sintático vem
 *   colorido pelo próprio tema, não dá pra recolorir via token sem
 *   reescrever o tema inteiro).
 * - `CopyToClipboard` próprio -> reaproveita o `Button` do CN (mesmo padrão
 *   já usado no `CodeBlock` irmão).
 */
import { useEffect, useState } from "react";
import { codeToHtml } from "shiki";

import { Button } from "@/components/ui/cn/button/Button";
import { cn } from "@/lib/utils";

import type { AdvancedCodeBlockProps } from "./advanced-code-block.types";

const CopyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="h-3.5 w-3.5">
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);
const CheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    aria-hidden="true"
    className="h-3.5 w-3.5 text-success"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export function AdvancedCodeBlock({
  code,
  filename,
  language = "typescript",
  theme = "github-dark",
  className,
  style,
}: AdvancedCodeBlockProps) {
  const [html, setHtml] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    codeToHtml(code, { lang: language, theme }).then((result) => {
      if (!cancelled) setHtml(result);
    });
    return () => {
      cancelled = true;
    };
  }, [code, language, theme]);

  function copy() {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <figure
      style={style}
      className={cn(
        "relative flex w-full flex-col overflow-hidden rounded-(--radius-lg) border border-rule bg-[#0d1117] font-mono text-body-callout",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-rule bg-[#161b22] px-(--spacing-lg) py-(--spacing-sm)">
        <figcaption className="truncate text-body-caption font-medium text-[#8b949e]">
          {filename ?? language}
        </figcaption>
        <Button
          type="button"
          variant="ghost"
          intent="neutral"
          size="xs"
          aria-label={copied ? "Copied!" : "Copy code"}
          aria-live="polite"
          onClick={copy}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          <span>{copied ? "Copied!" : "Copy"}</span>
        </Button>
      </div>
      <div className="overflow-auto p-(--spacing-lg) [&_code]:!bg-transparent [&_pre]:m-0 [&_pre]:!bg-transparent [&_pre]:leading-6">
        {html ? (
          <div dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <pre className="m-0 whitespace-pre-wrap text-[#8b949e]">{code}</pre>
        )}
      </div>
    </figure>
  );
}
