/**
 * SmartphoneMockup — mockup CSS de smartphone, duas variantes: `iphone`
 * (notch dinâmico estilo iPhone 14 Pro) e `pixel` (câmera central estilo
 * Google Pixel 6 Pro). Adaptado de cuicui.day (other/mock-ups/smartphone,
 * `iphone14.variant.tsx` + `google-pixel.variant.tsx`), MIT. Componente
 * novo, grupo "display" — unificado numa única prop `variant` em vez de
 * dois componentes separados.
 *
 * Adaptações:
 * - Removida a dependência de `https://devicescss.xyz/...` como default —
 *   sem `src`/`children`, a tela renderiza um gradiente próprio nos tokens
 *   de acento em vez de um placeholder externo (mesma decisão do
 *   `laptop-mockup`).
 * - Exceção de token — cor de hardware físico (mesma categoria de
 *   `Keyboard.tsx`): moldura (`#1B1721`, `rgb(192,183,205)`,
 *   `rgb(52,44,63)`), sensores/botões (`bg-stone-400`) e o "vidro" da
 *   câmera (gradiente radial azul/roxo) são literais — não reagem ao
 *   tema porque são a cor real do metal/vidro do aparelho.
 * - `rounded-[68px]`/`[28px]` (moldura) ficam fora ou no teto da escala de
 *   radius do projeto — curvatura física do chassi, não raio de UI.
 */
import { cn } from "@/lib/utils";

import type { SmartphoneMockupProps } from "./smartphone-mockup.types";

function ScreenContent({ src, alt, children }: Pick<SmartphoneMockupProps, "src" | "alt" | "children">) {
  if (children) return <>{children}</>;
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- componente portável (npx kikitocn add), src arbitrário do consumidor
      <img alt={alt} className="h-full w-full object-cover" src={src} />
    );
  }
  return (
    <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(135deg,var(--ks-patina)_0%,var(--ks-kinpaku)_100%)]">
      <span className="body-title-bold text-patina-fg">Kikito</span>
    </div>
  );
}

function IphoneVariant({ src, alt, children, className }: SmartphoneMockupProps) {
  return (
    <div className={cn("relative z-10 my-(--spacing-lg) h-[868px] w-[428px]", className)}>
      <div
        className="relative z-30 h-[868px] w-[428px] rounded-[68px] border border-[#1B1721] bg-black p-[19px] shadow-[inset_0_0_4px_2px_rgb(192,183,205),inset_0_0_0_6px_rgb(52,44,63)]" /* hardware: moldura do aparelho, ver comentário no topo */
      >
        <div className="absolute top-[85px] left-0 z-20 h-[7px] w-5 bg-black/25" />
        <div className="absolute top-[85px] right-0 z-20 h-[7px] w-5 bg-black/25" />
        <div className="absolute bottom-[85px] left-0 z-20 h-[7px] w-5 bg-black/25" />
        <div className="absolute right-0 bottom-[85px] z-20 h-[7px] w-5 bg-black/25" />
        <div className="absolute top-0 right-[85px] z-20 h-5 w-[7px] bg-black/25" />
        <div className="absolute bottom-0 left-[85px] z-20 h-5 w-[7px] bg-black/25" />
        <div className="relative z-20 block h-full w-full overflow-hidden rounded-[49px] bg-black">
          <ScreenContent alt={alt ?? "Tela do smartphone"} src={src}>
            {children}
          </ScreenContent>
        </div>
      </div>

      <div className="absolute top-[29px] left-1/2 z-40 ml-[-60px] flex h-[35px] w-[120px] items-center justify-end rounded-[20px] bg-black pr-(--spacing-lg)">
        <div
          className="size-2.5 rounded-full"
          style={{
            background:
              "radial-gradient(farthest-corner at 20% 20%,#6074bf 0,transparent 40%),radial-gradient(farthest-corner at 80% 80%,#513785 0,#24555e 20%,transparent 50%)",
          }}
        />
      </div>
      <div className="absolute top-[115px] left-[-2px] h-[32px] w-[3px] rounded-[2px] bg-[#1B1721]" />
      <div className="absolute top-[200px] right-[-2px] h-[100px] w-[3px] rounded-[2px] bg-[#1B1721]" />
      <div className="absolute top-[180px] left-[-2px] h-[70px] w-[3px] rounded-[2px] bg-[#1B1721]" />
      <div className="absolute top-[270px] left-[-2px] h-[70px] w-[3px] rounded-[2px] bg-[#1B1721]" />
    </div>
  );
}

function PixelVariant({ src, alt, children, className }: SmartphoneMockupProps) {
  return (
    <div className={cn("relative z-10 block h-[862px] w-[404px]", className)}>
      <div className="z-10 mx-0.5 block h-[862px] w-[400px] rounded-[28px] bg-neutral-950 px-(--spacing-md) pt-(--spacing-lg) pb-(--spacing-xl) shadow-[inset_0px_0px_12px_rgb(141,141,134),inset_0px_7px_0px_3px_rgb(253,253,252),inset_0px_-6px_0px_3px_rgb(253,253,252)]">
        <div className="h-[816px] w-[376px] overflow-hidden rounded-2xl">
          <ScreenContent alt={alt ?? "Tela do smartphone"} src={src}>
            {children}
          </ScreenContent>
        </div>
      </div>

      <div className="absolute top-0 left-1/2 ml-[-147px] block h-[10px] w-[294px] bg-linear-to-b from-stone-400 via-30% via-stone-300 to-stone-300" />
      <div
        className="absolute top-[39px] left-1/2 block size-6 rounded-full bg-neutral-950"
        style={{ marginLeft: "-11px", marginTop: "-11px" }}
      />
      <div className="absolute top-[306px] right-0 block h-[102px] w-[3px] bg-stone-400" />
      <div className="absolute top-[194px] right-0 block h-[58px] w-[3px] bg-stone-400" />
    </div>
  );
}

export function SmartphoneMockup({ variant = "iphone", src, alt, children, className }: SmartphoneMockupProps) {
  const Variant = variant === "pixel" ? PixelVariant : IphoneVariant;
  return (
    <Variant alt={alt} className={className} src={src}>
      {children}
    </Variant>
  );
}
