/**
 * AirpodsMockup — mockup CSS/SVG do case de carregamento do AirPods
 * (padrão e Pro), puro `box-shadow`/gradiente, sem imagem externa.
 * Adaptado de cuicui.day (other/mock-ups/airpods, duas variantes
 * `airpods.variant.tsx`/`airpods-pro.variant.tsx`), MIT. Componente novo,
 * grupo "display" — unificado numa prop `variant` (as duas origens eram
 * quase idênticas, só tamanho/raio diferentes).
 *
 * Exceção de token — cor de hardware físico (mesma categoria já
 * documentada em `Keyboard.tsx`): TODO o plástico do case (`#e8e9eb`,
 * `bg-neutral-200`, os `box-shadow` inset que simulam a curvatura do
 * plástico brilhante) é literal e intencionalmente NÃO reage ao tema — é
 * uma "foto" de um objeto físico específico (case branco/prateado real),
 * não uma superfície de UI. O mesmo vale pro LED verde (`bg-green-300`
 * + glow) — cor real do indicador do hardware. `rounded-[60px]`/`[70px]`
 * também ficam de fora da escala de radius do projeto (acima do teto de
 * 28px) pela mesma razão: é a curvatura real da casca do case, não um
 * raio de card de UI.
 */
import { cn } from "@/lib/utils";

import type { AirpodsMockupProps } from "./airpods-mockup.types";

const VARIANT_STYLE: Record<
  NonNullable<AirpodsMockupProps["variant"]>,
  { height: string; width: string; radius: string; cavityTranslate: string; lineMargin: string }
> = {
  standard: {
    height: "220px",
    width: "270px",
    radius: "rounded-[60px]" /* above scale maximum: curvatura física do case */,
    cavityTranslate: "translate-y-1/3",
    lineMargin: "mt-[33%]",
  },
  pro: {
    height: "220px",
    width: "300px",
    radius: "rounded-[70px]" /* above scale maximum: curvatura física do case Pro */,
    cavityTranslate: "translate-y-1/3",
    lineMargin: "mt-[30%]",
  },
};

export function AirpodsMockup({ variant = "standard", label = "Kikito", className }: AirpodsMockupProps) {
  const style = VARIANT_STYLE[variant];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative select-none bg-[#e8e9eb] shadow-2xl" /* hardware: plástico do case, ver comentário no topo */,
        style.radius,
        className
      )}
      style={{
        height: style.height,
        width: style.width,
        boxShadow: `
          inset 0px 35px 25px #ffffffe0,
          inset 10px 0px 25px #0000004b,
          inset 40px 0px 20px #ffffff,
          inset -10px 0px 25px #0000004b,
          inset -40px 0px 20px #fff,
          inset 0px 10px 10px #00000090,
          inset 0px -15px 25px #00000036,
          10px 25px 40px -10px #00000040`,
      }}
    >
      {/* Cavidade dos fones */}
      <div
        className={cn(
          "-translate-x-1/2 absolute top-1/3 left-1/2 h-[20px] w-[150px] transform-gpu rounded-full bg-linear-to-b from-neutral-300 to-white",
          style.cavityTranslate
        )}
      />

      {/* Linha da dobradiça */}
      <div
        className={cn(
          "relative h-[2px] w-full bg-linear-to-r from-neutral-200 via-neutral-300 to-neutral-200",
          style.lineMargin
        )}
      >
        <div className="absolute right-0 h-[2px] w-[5%] bg-white/50" />
        <div className="absolute left-0 h-[2px] w-[5%] bg-white/50" />
      </div>

      {/* LED de status */}
      <div className="-translate-x-1/2 absolute top-1/2 left-1/2 size-1.5 translate-y-[30%] transform-gpu rounded-full bg-green-300 shadow-[0_0_6px_#3eff4b]" />

      {/* Gravação */}
      <div className="mt-[70px] text-center font-semibold text-neutral-500/40">{label}</div>
    </div>
  );
}
