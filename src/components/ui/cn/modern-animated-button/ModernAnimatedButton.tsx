/**
 * ModernAnimatedButton — pill com uma luz cônica girando em looping infinito
 * ao redor da borda (técnica CSS pura via `@property` + `conic-gradient`
 * animado), estilo Raycast. Adaptado de cuicui.day
 * (common-ui/buttons/modern-animated-button), MIT.
 *
 * Adaptações:
 * - Paleta rosa/vermelha crua da origem (`#eca5a7`, `#782a2b`, `#452324`,
 *   `#120d0e`, `rgba(245,48,107,…)`) -> `--ks-rose` (`oklch(50% 0.22 0)`,
 *   mesma família cromática vermelho-rosada) via `color-mix()`.
 * - `hue-rotate-[190deg] invert dark:hue-rotate-0 dark:invert-0` (hack CSS
 *   pra simular dark mode invertendo a paleta) removido — os tokens já
 *   resolvem por tema sozinhos, sem precisar inverter cor.
 * - `background: conic-gradient(...), #452324` — o `#452324` (cor base atrás
 *   do gradiente) virou `var(--ks-graphite)`; mantido como CSS var (não
 *   classe Tailwind) porque está dentro de um `background` shorthand
 *   combinado com o gradiente animado — Tailwind não alcança esse ponto,
 *   mesma exceção documentada no CLAUDE.md pra `style=`.
 * - Pill interno (`bg-[#120d0e]`) -> `bg-graphite-2` (classe Tailwind normal,
 *   já que é um elemento próprio sem gradiente).
 * - Divisor vertical (`bg-neutral-700/50`) -> `bg-rule`.
 * - `text-sm`/`text-xs` -> `.body-callout`/`.body-caption`.
 * - `@property`/`@keyframes` via `<style>` inline seguem o mesmo padrão já
 *   usado em `TextShine.tsx` (nomes prefixados `ks-mab-` pra não colidir
 *   globalmente com outros componentes).
 * - `px-3 py-1 gap-2` (pill interno) -> spacing tokens estruturais; `h-7` e
 *   `p-px` (espessura da borda-gradiente) mantidos crus — calibração própria
 *   do componente, fora do eixo estrutural genérico.
 * - `rounded-full` -> `rounded-(--radius-pill)`.
 */
import { cn } from "@/lib/utils";

import type { ModernAnimatedButtonProps } from "./modern-animated-button.types";

export function ModernAnimatedButton({
  children = "Advanced button",
  hint = "Hover me",
  className,
  style,
  ...props
}: ModernAnimatedButtonProps) {
  return (
    <>
      <style>{`
        @property --ks-mab-r {
          syntax: "<angle>";
          inherits: false;
          initial-value: 0deg;
        }
        @property --ks-mab-x {
          syntax: "<length>";
          inherits: false;
          initial-value: 20px;
        }
        @keyframes ks-mab-rotate {
          0%       { --ks-mab-r: 0deg; }
          32.8228% { --ks-mab-r: 0deg; }
          50%      { --ks-mab-r: 180deg; }
          82.8228% { --ks-mab-r: 180deg; }
          100%     { --ks-mab-r: 360deg; }
        }
        @keyframes ks-mab-translate {
          0%       { --ks-mab-x: 20px; }
          32.8228% { --ks-mab-x: 180px; }
          50%      { --ks-mab-x: 180px; }
          82.8228% { --ks-mab-x: 20px; }
          100%     { --ks-mab-x: 20px; }
        }
        .ks-mab {
          animation: ks-mab-rotate -0.64s linear 3s infinite, ks-mab-translate -0.64s linear 3s infinite;
        }
      `}</style>
      <button
        type="button"
        className={cn(
          "ks-mab relative transform-gpu cursor-pointer rounded-(--radius-pill) p-px",
          "shadow-[0_0_20px_0_color-mix(in_oklch,var(--ks-rose)_20%,transparent)] transition-all",
          "hover:shadow-[0_0_20px_3px_color-mix(in_oklch,var(--ks-rose)_35%,transparent)]",
          className
        )}
        style={{
          // CSS var fallback: background shorthand combina o gradiente animado com a cor
          // base — Tailwind não alcança dentro desse valor composto (ver comentário acima).
          background:
            "conic-gradient(from calc(var(--ks-mab-r) - 80deg) at var(--ks-mab-x) 15px, transparent 0, color-mix(in oklch, var(--ks-rose) 55%, white) 20%, transparent 25%), var(--ks-graphite)",
          ...style,
        }}
        {...props}
      >
        <span className="pointer-events-none flex h-7 flex-nowrap items-center gap-(--spacing-sm) rounded-(--radius-pill) bg-graphite-2 px-(--spacing-md) py-(--spacing-2xs) body-callout font-medium text-rose tracking-tighter">
          <span>{children}</span>
          {hint != null && (
            <>
              <span className="h-5/6 w-px bg-rule" />
              <span className="body-caption text-muted">{hint}</span>
            </>
          )}
        </span>
      </button>
    </>
  );
}
