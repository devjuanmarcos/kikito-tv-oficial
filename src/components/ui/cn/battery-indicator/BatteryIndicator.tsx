"use client";
/**
 * BatteryIndicator — leitura do nível de bateria do dispositivo (Battery
 * Status API). Adaptado de cuicui.day (application-ui/battery/battery-
 * indicator), MIT.
 *
 * Adaptações:
 * - A origem reimplementava a leitura da API dentro do próprio componente,
 *   recebendo `level`/`isCharging`/`chargingTime`/`dischargingTime` como
 *   props "furadas" de fora. Aqui o componente consome `useBattery()` de
 *   `@/hooks/cn/use-battery` (já portado no batch cuicui-hooks-01)
 *   diretamente — sem reimplementar a lógica de leitura, e sem props pra
 *   isso: é um componente autocontido.
 * - `useBattery().level` vem como fração 0-1 (mesmo valor cru da Battery
 *   API) — convertido pra percentual aqui.
 * - Paleta bruta (emerald/lime/yellow/red/blue/orange) -> tokens: `success`
 *   (nível >= 50%), `warning` (20-49%), `danger` (< 20%), `info`
 *   (carregando — sobrepõe o tier de nível), `muted` (indisponível/carregando
 *   o próprio estado do hook).
 * - `bg-white dark:bg-neutral-500/20` / `border-neutral-400/10` ->
 *   `bg-raised` / `border-rule`; `rounded-2xl` -> `rounded-(--radius-2xl)`;
 *   `text-sm`/`text-xs` -> `.body-callout`/`.body-caption`.
 */
import {
  type LucideIcon,
  BatteryChargingIcon,
  BatteryFullIcon,
  BatteryIcon,
  BatteryLowIcon,
  BatteryMediumIcon,
  BatteryWarningIcon,
  InfinityIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { useBattery } from "@/hooks/cn/use-battery";
import { cn } from "@/lib/utils";

import type { BatteryIndicatorProps } from "./battery-indicator.types";

function formatTime(seconds: number | null): ReactNode {
  if (seconds === null) return null;
  if (!Number.isFinite(seconds)) {
    return <InfinityIcon aria-label="tempo indefinido" className="inline size-3" />;
  }
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 23) return ">1d";
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

// separado do render pra manter a complexidade cognitiva do componente
// dentro do limite do lint — cada tier (carregando/nível) é um retorno direto
function getBatteryIcon(percent: number | null, isCharging: boolean | null): LucideIcon {
  if (isCharging) return BatteryChargingIcon;
  if (percent === null) return BatteryIcon;
  if (percent >= 90) return BatteryFullIcon;
  if (percent >= 50) return BatteryMediumIcon;
  if (percent >= 20) return BatteryLowIcon;
  return BatteryWarningIcon;
}

function getBatteryTone(percent: number | null, isCharging: boolean | null): string {
  if (isCharging) return "text-info";
  if (percent === null) return "text-muted";
  if (percent >= 50) return "text-success";
  if (percent >= 20) return "text-warning";
  return "text-danger";
}

export function BatteryIndicator({ className }: BatteryIndicatorProps) {
  const { isSupported, isLoading, level, isCharging, chargingTime, dischargingTime } = useBattery();
  const percent = level !== null ? Math.round(level * 100) : null;

  const Icon = getBatteryIcon(percent, isCharging);
  const tone = getBatteryTone(percent, isCharging);
  const timeLabel = isCharging ? formatTime(chargingTime) : formatTime(dischargingTime);

  return (
    <div
      className={cn(
        "inline-flex items-center gap-(--spacing-sm) rounded-(--radius-2xl) border-(length:--border-width-hairline) border-rule bg-raised px-(--spacing-md) py-(--spacing-2xs) shadow-lg transition-shadow duration-[300ms] hover:shadow-xl",
        className
      )}
    >
      <Icon aria-hidden="true" className={cn("size-5", tone)} />
      <div className="flex flex-col">
        <span className={cn("body-callout font-medium", tone)}>
          {!isSupported ? "Indisponível" : isLoading ? "…" : percent !== null ? `${percent}%` : "Indisponível"}
        </span>
        {isSupported && !isLoading && (
          <span className="flex items-center gap-(--spacing-3xs) body-caption text-muted">
            {isCharging && <span aria-hidden="true">⚡</span>}
            {timeLabel}
          </span>
        )}
      </div>
    </div>
  );
}
