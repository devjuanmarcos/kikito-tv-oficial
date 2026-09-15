/**
 * LaptopMockup — mockup CSS de um notebook (chassi + tela + dobradiça +
 * base), puro CSS, sem modelo 3D. Adaptado de cuicui.day
 * (other/mock-ups/laptops, `component.mackbook.tsx`), MIT. Componente
 * novo, grupo "display".
 *
 * Adaptações:
 * - Removida a dependência de `https://devicescss.xyz/...` (imagem de
 *   exemplo externa e de domínio de terceiro fora do nosso controle) como
 *   default — sem `src`/`children`, a tela renderiza um gradiente próprio
 *   nos tokens de acento (`--ks-patina`/`--ks-kinpaku`) em vez de um
 *   placeholder externo que pode cair a qualquer momento.
 * - Exceção de token — cor de hardware físico (mesma categoria de
 *   `Keyboard.tsx`): o chassi (`rgb(200,202,203)`, `rgb(13,13,13)`,
 *   gradiente da webcam/base `rgb(226,227,228)` -> `rgb(200,202,203)`,
 *   `bg-neutral-600` dos pés) é literal e não reage ao tema — é a "foto"
 *   de um notebook físico de alumínio/plástico cinza claro, não uma
 *   superfície de UI.
 * - `rounded-[20px]`/`[10px]`/`[2px_2px_12px_12px]` ficam fora da escala
 *   de radius do projeto (mistura de cantos assimétricos + valor acima do
 *   teto de 28px em alguns) pela mesma razão: geometria física do objeto.
 */
import { cn } from "@/lib/utils";

import type { LaptopMockupProps } from "./laptop-mockup.types";

export function LaptopMockup({ src, alt = "Tela do notebook", children, className }: LaptopMockupProps) {
  return (
    <div className={cn("relative z-1 mx-0 my-(--spacing-lg) max-h-[434px] w-[740px]", className)}>
      <div
        className="relative z-1 mx-auto my-0 h-[418px] w-[618px] overflow-hidden rounded-[20px] border-2 border-[rgb(200,202,203)] bg-[rgb(13,13,13)] px-[9px] pt-[9px] pb-[23px]" /* hardware: chassi do notebook, ver comentário no topo */
      >
        {children ??
          (src ? (
            // eslint-disable-next-line @next/next/no-img-element -- componente portável (npx kikitocn add), src arbitrário do consumidor
            <img
              alt={alt}
              className="relative h-[375px] w-full rounded-t-[10px] border-2 border-[rgb(18,18,18)] border-solid bg-cover object-cover"
              loading="lazy"
              src={src}
            />
          ) : (
            <div className="relative flex h-[375px] w-full items-center justify-center rounded-t-[10px] border-2 border-[rgb(18,18,18)] border-solid bg-[linear-gradient(135deg,var(--ks-patina)_0%,var(--ks-kinpaku)_100%)]">
              <span className="body-title-bold text-patina-fg">Kikito</span>
            </div>
          ))}
        <div className="absolute right-0 bottom-0 left-0 h-6 bg-linear-to-b from-[#272727] to-[#0d0d0d]" />
      </div>

      <div className="-ml-8 absolute top-[11px] left-2/4 z-2 h-3 w-16 rounded-br rounded-bl bg-[rgb(13,13,13)]" />
      <div className="-mt-2.5 relative z-9 h-6 w-[740px] rounded-[2px_2px_12px_12px] border-[1px_2px_0px] border-[rgb(160,163,167)] border-solid shadow-[rgb(108,112,116)_0px_-2px_8px_0px_inset] [background:radial-gradient(circle,rgb(226,227,228)_85%,rgb(200,202,203)_100%)]">
        <div className="absolute top-0 left-1/2 ml-[-60px] h-2.5 w-[120px] rounded-b-[10px] shadow-[inset_0_0_4px_2px_#babdbf]" />
      </div>
      <div className="-bottom-0.5 absolute left-12 h-0.5 w-10 rounded-b-full bg-neutral-600" />
      <div className="-bottom-0.5 absolute right-12 h-0.5 w-10 rounded-b-full bg-neutral-600" />
    </div>
  );
}
