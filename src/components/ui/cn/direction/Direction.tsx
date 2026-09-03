"use client";
/**
 * DirectionProvider / useDirection — contexto de direção de texto (LTR/RTL),
 * equivalente ao `Direction` do shadcn/ui (gap real achado na varredura de
 * 2026-09-03).
 *
 * Fina camada sobre `@radix-ui/react-direction` (já dependência do projeto —
 * qualquer primitivo Radix usado no dashboard, ex. Select/Dialog, já lê esse
 * mesmo contexto pra inverter navegação por teclado em RTL automaticamente).
 * Não reimplementa nada: só re-exporta com nomes/convenções da Kikito CN e
 * soma o atributo `dir` nativo no DOM (o pacote Radix só fornece o contexto
 * React — sem o atributo `dir`, CSS logical properties (`ms-*`/`me-*`/
 * `text-start`/`text-end`, já usados em vários componentes de `cn/`, ex.
 * `Form`) e a bidi nativa do browser continuariam se comportando como LTR).
 *
 * Escopo deliberadamente igual ao da origem shadcn: isto é o PROVEDOR de
 * direção, não uma auditoria de RTL de toda a `cn/`. Vários componentes da
 * lib ainda usam `left`/`right` físico em vez de lógico (`start`/`end`) e
 * não vão inverter sozinhos só por isto existir — mesma limitação documentada
 * pelo próprio shadcn/ui (o componente de origem também não reescreve o
 * resto da lib).
 */
import {
  DirectionProvider as RadixDirectionProvider,
  useDirection as useRadixDirection,
} from "@radix-ui/react-direction";

import type { Direction, DirectionProviderProps } from "./direction.types";

export function DirectionProvider({ dir, children }: DirectionProviderProps) {
  return (
    <RadixDirectionProvider dir={dir}>
      <div dir={dir}>{children}</div>
    </RadixDirectionProvider>
  );
}

/** Lê a direção do `DirectionProvider` mais próximo (default "ltr" se nenhum existir acima). */
export function useDirection(): Direction {
  return useRadixDirection() ?? "ltr";
}
