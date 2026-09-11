"use client";
/**
 * RecursiveTree — árvore por composição JSX (cada nível é um `<RecursiveTree>`
 * aninhado, `contentTree` livre no lugar de um `label` string), diferente do
 * `TreeView` base (data-driven via prop `nodes`). Útil pra árvores de arquivo
 * onde cada linha quer conteúdo rico (badge, menu, link) sem um schema de
 * `TreeNode` genérico. Adaptado de cuicui.day
 * (application-ui/tree/recursive-tree), MIT.
 *
 * Adaptações:
 * - `FolderIcon`/`FolderOpenIcon` (lucide-react — nenhum outro componente do
 *   cn/ usa a lib, todos usam SVG inline `currentColor`) -> SVG inline.
 * - `text-blue-500` -> `text-patina`.
 * - `before:bg-neutral-400/10` (highlight de hover) -> `before:bg-graphite`.
 * - `dark:text-neutral-300 text-neutral-600` -> `text-muted`.
 * - `{ duration: 0.2 }` solto -> preset `transitionStandard` de `@/lib/motion`
 *   (200ms já é exatamente o token `standard`).
 * - `text-sm` cru -> `.body-callout`.
 */
import { AnimatePresence, motion } from "motion/react";
import React, { useState } from "react";

import { transitionStandard } from "@/lib/motion";

import type { RecursiveTreeProps } from "./recursive-tree.types";

const FolderIcon = ({ open }: { open: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
    className="size-4 transform-gpu text-patina transition-transform duration-300"
  >
    {open ? (
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1H3V7Zm0 3h20l-1.6 8.02A2 2 0 0 1 19.44 20H4.56a2 2 0 0 1-1.96-1.98L3 10Z" />
    ) : (
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
    )}
  </svg>
);

export function RecursiveTree({
  contentTree,
  children,
  defaultCollapsed = false,
  depth = 0,
  className,
  style,
}: RecursiveTreeProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const hasChildren = React.Children.count(children) > 0;

  return (
    <div style={style} className={className}>
      <div
        className="group relative flex min-h-8 w-full items-center before:absolute before:inset-0 before:scale-75 before:rounded-(--radius-md) before:border-(length:--border-width-hairline) before:border-rule before:bg-graphite before:opacity-0 before:transition hover:before:scale-100 hover:before:opacity-100"
        style={{ paddingLeft: `${depth}rem` }}
      >
        {hasChildren && (
          <button
            type="button"
            aria-expanded={!collapsed}
            onClick={() => setCollapsed((c) => !c)}
            className="relative m-(--spacing-3xs) inline-flex size-6 items-center justify-center outline-hidden before:absolute before:inset-0 before:scale-75 before:rounded-(--radius-md) before:bg-graphite before:opacity-0 before:transition hover:before:scale-100 hover:before:opacity-100"
          >
            <FolderIcon open={!collapsed} />
          </button>
        )}
        <span className="body-callout font-medium tracking-tight text-muted transition-transform group-hover:translate-x-0.5">
          {contentTree}
        </span>
      </div>
      {hasChildren && (
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0, x: -10 }}
              animate={{ height: "auto", opacity: 1, x: 0 }}
              exit={{ height: 0, opacity: 0, x: -10 }}
              transition={transitionStandard}
              className="overflow-hidden"
            >
              {React.Children.map(children, (child) =>
                React.isValidElement<RecursiveTreeProps>(child)
                  ? React.cloneElement(child, { depth: depth + 1 })
                  : child
              )}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
