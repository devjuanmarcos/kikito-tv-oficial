/**
 * MacDock — dock de apps com magnificação discreta via CSS `group-hover`:
 * cada ícone escala individualmente ao passar o mouse, sem interpolação
 * contínua nem influência sobre os vizinhos. Adaptado de cuicui.day
 * (`common-ui/navigation/mac-dock`) — MIT.
 *
 * Absorvido por `dock` (grupo layout) — leitura obrigatória antes de portar:
 * `dock/Dock.tsx` já implementa o algoritmo REAL de magnificação do macOS
 * (curva de cosseno + rastreamento contínuo da posição do mouse via
 * `requestAnimationFrame`, ver comentário no topo daquele arquivo). Portar a
 * origem cuicui 1:1 seria redundante — ela também se chama "mac dock" mas na
 * prática só faz `group-hover:scale` por ícone (CSS puro, sem JS de
 * posicionamento, sem influência entre vizinhos). Mantido aqui como variante
 * deliberadamente mais simples: mecanismo diferente (`:hover` CSS discreto
 * por ícone vs. proximidade contínua do mouse), sem custo de RAF loop, pra
 * quando o "pop" discreto já é suficiente.
 *
 * Adaptações:
 * - `icon: string` (URL de imagem hotlinked de terceiros) -> `icon: ReactNode`,
 *   mesmo ajuste já feito em `dock/Dock.tsx` — evita depender de imagens
 *   externas e domínios não configurados em `next.config`.
 * - `bg-gray-200/60 dark:bg-gray-800/60` (trilho) -> `bg-float/90`.
 * - `border-gray-200/60 dark:border-gray-600/60` -> `border-rule`.
 * - `bg-white dark:bg-gray-800` (fundo do ícone) -> `bg-raised`.
 * - `rounded-3xl`/`rounded-2xl` -> `rounded-(--radius-2xl)`/`rounded-(--radius-xl)`.
 * - `shadow-2xs` -> `shadow-sm`.
 * - `duration-200` — CSS puro (`transition-*` do Tailwind, não prop do
 *   pacote `motion`), mantido como classe nativa; valor bate com
 *   `--ks-motion-standard` (200ms) por escolha deliberada, não é magic
 *   number arbitrário.
 */
import { cn } from "@/lib/utils";

import type { MacDockApp, MacDockProps } from "./mac-dock.types";

export function MacDock({ apps, className, style }: MacDockProps) {
  return (
    <div className={cn("relative w-fit", className)} style={style}>
      <div className="pointer-events-none absolute inset-0 rounded-(--radius-2xl) border border-rule bg-float/90 shadow-sm" />
      <div className="relative flex items-end gap-(--spacing-sm) px-(--spacing-md) py-(--spacing-sm)">
        {apps.map((app) => (
          <MacDockIcon key={app.id} app={app} />
        ))}
      </div>
    </div>
  );
}

function MacDockIcon({ app }: { app: MacDockApp }) {
  const content = (
    <div className="group flex cursor-pointer flex-col items-center gap-(--spacing-3xs)">
      <div
        className={cn(
          "flex size-14 items-center justify-center overflow-hidden rounded-(--radius-xl) bg-raised shadow-sm transition-transform duration-200",
          "group-hover:scale-125"
        )}
      >
        <span className="flex size-full items-center justify-center [&>svg]:size-7">{app.icon}</span>
      </div>
      <span className="text-body-caption text-muted opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        {app.label}
      </span>
    </div>
  );

  if (app.href) {
    return (
      <a href={app.href} target="_blank" rel="noreferrer" aria-label={app.label}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" aria-label={app.label} className="appearance-none border-none bg-transparent p-0">
      {content}
    </button>
  );
}
