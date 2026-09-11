/**
 * ClassicPulseSkeleton — preset "avatar circular + N linhas de texto" pra
 * loading state de perfil/lista, composto em cima do próprio `Skeleton`
 * (que já tem `animate-pulse` embutido — daí "classic pulse"). Variante de
 * `skeleton`: não é um primitivo novo, é uma composição pronta do primitivo
 * existente. Adaptado de cuicui.day
 * (common-ui/skeletons/classic-pulse), MIT.
 *
 * Adaptações:
 * - Skeleton próprio (`bg-neutral-500/30 rounded-xl`) → reaproveita
 *   `<Skeleton shape="circle|rounded" />` do Kikito CN em vez de duplicar a
 *   implementação (mesmo token `bg-graphite` + pulse, zero código repetido).
 * - `space-x-4` / `space-y-2` → `gap-(--spacing-md)` / `gap-(--spacing-sm)`.
 */
import { Skeleton } from "@/components/ui/cn/skeleton/Skeleton";
import { cn } from "@/lib/utils";

import type { ClassicPulseSkeletonProps } from "./classic-pulse.types";

export function ClassicPulseSkeleton({ avatarSize = 48, lines = [250, 200], className }: ClassicPulseSkeletonProps) {
  return (
    <div className={cn("flex items-center gap-(--spacing-md)", className)}>
      <Skeleton width={avatarSize} height={avatarSize} shape="circle" />
      <div className="flex flex-col gap-(--spacing-sm)">
        {lines.map((width, i) => (
          // biome/eslint: índice é estável aqui — `lines` é uma lista de larguras
          // fixas passada como prop, não reordenada/filtrada em runtime.
          // eslint-disable-next-line react/no-array-index-key
          <Skeleton key={i} width={width} height={16} shape="rounded" />
        ))}
      </div>
    </div>
  );
}
