"use client";
/**
 * AuroraBackground — faixas de gradiente animadas lembrando aurora boreal,
 * atrás de `children`. Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "backgrounds". `animate-aurora`/keyframe `aurora` já existiam em
 * `tailwind.config.ts` (mesma convenção da origem — `backgroundPosition`
 * de 50% a 350%), não precisou adicionar nada novo lá.
 *
 * Adaptações:
 * - Raiz `<main>` da origem → `<div>` (biblioteca não deve renderizar
 *   `<main>` — o consumidor já tem o dele; ver mesmo cuidado em
 *   outros componentes de layout desta leva).
 * - `bg-zinc-50 dark:bg-zinc-900 text-slate-950` (fundo hardcoded pro modo)
 *   → `bg-canvas text-foreground` (tokens reativos ao tema já existentes).
 * - Faixas de cor `--blue-500/--indigo-300/--blue-300/--violet-200/--blue-400`
 *   (hex fixos) → `var(--ks-info)`/`var(--ks-violet)`/`var(--ks-patina)`,
 *   mesma paleta de accent usada noutros efeitos multi-tom desta leva.
 * - Achado real: a origem fixava `h-[100vh]` direto na classe base — como
 *   classes Tailwind conflitantes (`h-[100vh]` da base vs. `h-64` de um
 *   `className` do consumidor) não têm ordem de especificidade garantida
 *   (a ordem final no CSS compilado depende de onde cada classe aparece
 *   pela primeira vez em TODO o build, não da ordem no array do `cn()`),
 *   isso tornava a altura praticamente impossível de sobrescrever de fora.
 *   Removido — sem altura própria, mesmo padrão de `WarpBackground`
 *   (`p-20`, sem forçar tamanho): quem usa como hero decide `min-h-screen`
 *   via `className`, quem usa embutido numa seção menor também consegue.
 */
import { cn } from "@/lib/utils";

import type { AuroraBackgroundProps } from "./aurora-background.types";

/*
 * As três vars de gradiente são definidas como *arbitrary properties* no
 * className (não em `style` inline): o Tailwind converte o `_` em espaço ao
 * gerar a regra, produzindo um `repeating-linear-gradient` válido. Em
 * `style={{}}` o `_` fica literal e o gradiente vira inválido → o
 * `background-image` computa `none` (bug que existia no primeiro port).
 * `--aurora` usa os accents de marca; `--white-gradient`/`--dark-gradient`
 * são máscara de luminância pura (#000/#fff) consumida por
 * `mix-blend-difference` + `invert` pra recortar a faixa — no token
 * equivalent, é mecânica do efeito.
 */
const AURORA_LAYER = cn(
  "after:animate-aurora pointer-events-none absolute -inset-[10px]",
  "[--aurora:repeating-linear-gradient(100deg,var(--ks-info)_10%,var(--ks-patina)_15%,var(--ks-info)_20%,var(--ks-violet)_25%,var(--ks-info)_30%)]",
  "[--dark-gradient:repeating-linear-gradient(100deg,#000_0%,#000_7%,transparent_10%,transparent_12%,#000_16%)]",
  "[--white-gradient:repeating-linear-gradient(100deg,#fff_0%,#fff_7%,transparent_10%,transparent_12%,#fff_16%)]",
  "[background-image:var(--white-gradient),var(--aurora)] [background-size:300%,_200%] [background-position:50%_50%,50%_50%]",
  "opacity-50 blur-[10px] invert filter will-change-transform",
  'after:absolute after:inset-0 after:[background-image:var(--white-gradient),var(--aurora)] after:[background-size:200%,_100%] after:[background-attachment:fixed] after:mix-blend-difference after:content-[""]',
  "dark:[background-image:var(--dark-gradient),var(--aurora)] dark:invert-0 after:dark:[background-image:var(--dark-gradient),var(--aurora)]"
);

export function AuroraBackground({ className, children, showRadialGradient = true, ...props }: AuroraBackgroundProps) {
  return (
    <div
      className={cn(
        "transition-bg relative flex flex-col items-center justify-center bg-canvas text-foreground",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={cn(
            AURORA_LAYER,
            showRadialGradient && "[mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,transparent_70%)]"
          )}
        />
      </div>
      {children}
    </div>
  );
}
