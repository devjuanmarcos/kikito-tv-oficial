"use client";
/**
 * MacbookScroll — mockup de notebook que abre a tela conforme a página rola
 * (a "tampa" gira de fechada pra aberta e a imagem escala/desliza), com
 * teclado e trackpad desenhados em CSS. Adaptado do componente `Macbook
 * Scroll` da Aceternity UI (biblioteca externa, código extraído via
 * `ui.aceternity.com/registry/macbook-scroll.json` — ver
 * `docs/component-import/aceternity/PLAN.md` pro precedente de uso e
 * método de extração sem precisar instalar/desinstalar nada).
 *
 * Decisão novo-vs-variant: nenhum componente de `cn/` faz mockup de
 * hardware com scroll 3D — componente novo, grupo "display" (mesma
 * categoria de `glass-card`/`squish-pricing-card`, mockups/showcases de
 * marketing).
 *
 * Adaptações:
 * - `@tabler/icons-react` (19 ícones das teclas de função) -> SVG inline —
 *   nenhum componente de `cn/` depende de lucide/tabler, todo ícone é
 *   inline (auditoria 2026-08-26). Ícones renderizam a 6px, então ficaram
 *   propositalmente simples (formas geométricas mínimas, não teria
 *   diferença visual perceptível com mais detalhe nesse tamanho).
 * - Chassi/teclado (`#010101`, `#272729`, `#0A090D`...): MANTIDOS literais,
 *   MESMA categoria de exceção documentada em `dark-gradient-background`/
 *   `warp-background`/`balloon-background` — é um mockup de hardware REAL,
 *   a cor do alumínio/teclado de um MacBook não deveria mudar com o tema
 *   do site (forçar pra `--ks-*` quebraria a ilusão de "isto é uma foto de
 *   um notebook"). Preservado o par light/dark original (`bg-gray-200
 *   dark:bg-[#272729]` na base) — é autêntico: Macbook prateado no claro,
 *   space gray no escuro, não indecisão de token.
 * - Overlay de fade (`showGradient`) e cor do título: esses SIM precisam
 *   casar com a página que os envolve (não são cor do hardware) ->
 *   `from-canvas via-canvas` / `text-foreground`, tokens de verdade.
 * - `AceternityLogo` (marca da biblioteca de origem) removida — vira prop
 *   `closedLidBadge` (default: um ponto discreto), pro consumidor decidir
 *   o que aparece na tela fechada.
 * - Motion: `useScroll`/`useTransform`/`MotionValue` de `motion/react`
 *   (já a mesma lib do projeto). Os breakpoints de scroll (`[0, 0.3]`,
 *   `[0.1, 0.12, 0.3]` etc.) são calibração visual PRÓPRIA do efeito
 *   (mapeiam posição de scroll pra transform, não duração de transição) —
 *   mesma categoria de exceção do tilt/glow do `Card.tsx`, não são presets
 *   de `@/lib/motion` porque não são timings, são curvas de scroll.
 */
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { MacbookScrollProps } from "./macbook-scroll.types";

/* ── ícones mínimos das teclas de função (6px — forma simples de propósito) ── */
const IBrightness = ({ up }: { up?: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-[6px] w-[6px]">
    <circle cx="12" cy="12" r="4" />
    {up ? (
      <path
        strokeLinecap="round"
        d="M12 2v3M12 19v3M4.2 4.2l2 2M17.8 17.8l2 2M2 12h3M19 12h3M4.2 19.8l2-2M17.8 6.2l2-2"
      />
    ) : (
      <path
        strokeLinecap="round"
        d="M12 4v1M12 19v1M6 6l.8.8M17.2 17.2l.8.8M4 12h1M19 12h1M6 18l.8-.8M17.2 6.8l.8-.8"
      />
    )}
  </svg>
);
const ITable = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-[6px] w-[6px]">
    <rect x="3" y="3" width="18" height="18" rx="1" />
    <path d="M3 9h18M3 15h18M9 3v18" />
  </svg>
);
const ISearch = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-[6px] w-[6px]">
    <circle cx="10" cy="10" r="6" />
    <path strokeLinecap="round" d="m20 20-4.3-4.3" />
  </svg>
);
const IMic = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-[6px] w-[6px]">
    <rect x="9" y="2" width="6" height="12" rx="3" />
    <path strokeLinecap="round" d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </svg>
);
const IMoon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[6px] w-[6px]">
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
  </svg>
);
const ITrackPrev = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[6px] w-[6px]">
    <path d="M6 5h2v14H6zM20 5v14l-9-7z" />
  </svg>
);
const ISkipForward = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[6px] w-[6px]">
    <path d="M5 5v14l9-7z" />
    <rect x="16" y="5" width="2" height="14" />
  </svg>
);
const ITrackNext = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[6px] w-[6px]">
    <path d="M2 5v14l9-7zM13 5v14l9-7z" />
  </svg>
);
const IVolume = ({ level }: { level: 0 | 1 | 2 }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    className="h-[6px] w-[6px]"
  >
    <path fill="currentColor" stroke="none" d="M4 9v6h4l5 4V5L8 9H4z" />
    {level >= 1 && <path d="M16.5 9.5a4 4 0 0 1 0 5" />}
    {level >= 2 && <path d="M19 7a8 8 0 0 1 0 10" />}
  </svg>
);
const IWorld = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-[6px] w-[6px]">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z" />
  </svg>
);
const ICommand = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-[6px] w-[6px]">
    <path d="M8 6a2 2 0 1 0-2 2h12a2 2 0 1 0-2-2v12a2 2 0 1 0 2-2H6a2 2 0 1 0 2 2z" />
  </svg>
);
const IChevronUp = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    className="h-[6px] w-[6px]"
  >
    <path d="m6 15 6-6 6 6" />
  </svg>
);
const ICaret = ({ dir }: { dir: "up" | "down" | "left" | "right" }) => {
  const points: Record<typeof dir, string> = {
    up: "12,6 18,16 6,16",
    down: "12,18 6,8 18,8",
    left: "6,12 16,6 16,18",
    right: "18,12 8,6 8,18",
  };
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-[6px] w-[6px]">
      <polygon points={points[dir]} />
    </svg>
  );
};
const OptionKey = ({ className }: { className: string }) => (
  <svg fill="none" viewBox="0 0 32 32" className={className}>
    <rect stroke="currentColor" strokeWidth={2} x="18" y="5" width="10" height="2" />
    <polygon stroke="currentColor" strokeWidth={2} points="10.6,5 4,5 4,7 9.4,7 18.4,27 28,27 28,25 19.6,25" />
  </svg>
);

export function MacbookScroll({
  src,
  showGradient = true,
  title,
  badge,
  closedLidBadge,
  className,
}: MacbookScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  const scaleX = useTransform(scrollYProgress, [0, 0.3], [1.2, isMobile ? 1 : 1.5]);
  const scaleY = useTransform(scrollYProgress, [0, 0.3], [0.6, isMobile ? 1 : 1.5]);
  const translate = useTransform(scrollYProgress, [0, 1], [0, 1500]);
  const rotate = useTransform(scrollYProgress, [0.1, 0.12, 0.3], [-28, -28, 0]);
  const textTransform = useTransform(scrollYProgress, [0, 0.3], [0, 100]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div
      ref={ref}
      className={cn(
        "flex min-h-[200vh] shrink-0 scale-[0.35] transform flex-col items-center justify-start py-0 [perspective:800px] sm:scale-50 md:scale-100 md:py-80",
        className
      )}
    >
      {title && (
        <motion.h2
          style={{ translateY: textTransform, opacity: textOpacity }}
          className="mb-20 text-center text-heading-03 font-bold text-foreground"
        >
          {title}
        </motion.h2>
      )}

      <Lid
        src={src}
        scaleX={scaleX}
        scaleY={scaleY}
        rotate={rotate}
        translate={translate}
        closedLidBadge={closedLidBadge}
      />

      {/* base — chassi de alumínio literal, ver comentário no topo do arquivo */}
      <div className="relative -z-10 h-[22rem] w-[32rem] overflow-hidden rounded-2xl bg-gray-200 dark:bg-[#272729]">
        <div className="relative h-10 w-full">
          <div className="absolute inset-x-0 mx-auto h-4 w-[80%] bg-[#050505]" />
        </div>
        <div className="relative flex">
          <div className="mx-auto h-full w-[10%] overflow-hidden">
            <SpeakerGrid />
          </div>
          <div className="mx-auto h-full w-[80%]">
            <Keypad />
          </div>
          <div className="mx-auto h-full w-[10%] overflow-hidden">
            <SpeakerGrid />
          </div>
        </div>
        <Trackpad />
        <div className="absolute inset-x-0 bottom-0 mx-auto h-2 w-20 rounded-tl-3xl rounded-tr-3xl bg-gradient-to-t from-[#272729] to-[#050505]" />
        {showGradient && (
          <div className="absolute inset-x-0 bottom-0 z-50 h-40 w-full bg-gradient-to-t from-canvas via-canvas to-transparent" />
        )}
        {badge && <div className="absolute bottom-4 left-4">{badge}</div>}
      </div>
    </div>
  );
}

function Lid({
  scaleX,
  scaleY,
  rotate,
  translate,
  src,
  closedLidBadge,
}: {
  scaleX: MotionValue<number>;
  scaleY: MotionValue<number>;
  rotate: MotionValue<number>;
  translate: MotionValue<number>;
  src: string;
  closedLidBadge?: React.ReactNode;
}) {
  return (
    <div className="relative [perspective:800px]">
      <div
        style={{
          transform: "perspective(800px) rotateX(-25deg) translateZ(0px)",
          transformOrigin: "bottom",
          transformStyle: "preserve-3d",
        }}
        className="relative h-[12rem] w-[32rem] rounded-2xl bg-[#010101] p-2"
      >
        <div
          style={{ boxShadow: "0px 2px 0px 2px #171717 inset" }}
          className="absolute inset-0 flex items-center justify-center rounded-lg bg-[#010101]"
        >
          <span className="text-white/70">
            {closedLidBadge ?? <span className="h-2 w-2 rounded-full bg-current" />}
          </span>
        </div>
      </div>
      <motion.div
        style={{
          scaleX,
          scaleY,
          rotateX: rotate,
          translateY: translate,
          transformStyle: "preserve-3d",
          transformOrigin: "top",
        }}
        className="absolute inset-0 h-96 w-[32rem] rounded-2xl bg-[#010101] p-2"
      >
        <div className="absolute inset-0 rounded-lg bg-[#272729]" />
        {/* eslint-disable-next-line @next/next/no-img-element -- mockup interno, dimensiona junto do container animado; next/image não encaixa bem no transform 3D deste efeito */}
        <img src={src} alt="" className="absolute inset-0 h-full w-full rounded-lg object-cover object-left-top" />
      </motion.div>
    </div>
  );
}

function Trackpad() {
  return (
    <div className="mx-auto my-1 h-32 w-[40%] rounded-xl" style={{ boxShadow: "0px 0px 1px 1px #00000020 inset" }} />
  );
}

function Keypad() {
  return (
    // aria-hidden: teclado inteiro é textura decorativa do mockup, não interativo/informativo —
    // sem isso os ~19 ícones de tecla (SVG sem role) contavam como "img" na árvore de acessibilidade
    <div
      aria-hidden="true"
      className="mx-1 h-full [transform:translateZ(0)] rounded-md bg-[#050505] p-1 [will-change:transform]"
    >
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn className="w-10 items-end justify-start pb-[2px] pl-[4px]" childrenClassName="items-start">
          esc
        </KBtn>
        <KBtn>
          <IBrightness />
          <span className="mt-1 inline-block">F1</span>
        </KBtn>
        <KBtn>
          <IBrightness up />
          <span className="mt-1 inline-block">F2</span>
        </KBtn>
        <KBtn>
          <ITable />
          <span className="mt-1 inline-block">F3</span>
        </KBtn>
        <KBtn>
          <ISearch />
          <span className="mt-1 inline-block">F4</span>
        </KBtn>
        <KBtn>
          <IMic />
          <span className="mt-1 inline-block">F5</span>
        </KBtn>
        <KBtn>
          <IMoon />
          <span className="mt-1 inline-block">F6</span>
        </KBtn>
        <KBtn>
          <ITrackPrev />
          <span className="mt-1 inline-block">F7</span>
        </KBtn>
        <KBtn>
          <ISkipForward />
          <span className="mt-1 inline-block">F8</span>
        </KBtn>
        <KBtn>
          <ITrackNext />
          <span className="mt-1 inline-block">F9</span>
        </KBtn>
        <KBtn>
          <IVolume level={0} />
          <span className="mt-1 inline-block">F10</span>
        </KBtn>
        <KBtn>
          <IVolume level={1} />
          <span className="mt-1 inline-block">F11</span>
        </KBtn>
        <KBtn>
          <IVolume level={2} />
          <span className="mt-1 inline-block">F12</span>
        </KBtn>
        <KBtn>
          <div className="h-4 w-4 rounded-full bg-gradient-to-b from-neutral-900 from-20% via-black via-50% to-neutral-900 to-95% p-px">
            <div className="h-full w-full rounded-full bg-black" />
          </div>
        </KBtn>
      </div>

      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        {["~ `", "! 1", "@ 2", "# 3", "$ 4", "% 5", "^ 6", "& 7", "* 8", "( 9", ") 0", "— _", "+ ="].map((pair) => {
          const [top, bottom] = pair.split(" ");
          return (
            <KBtn key={pair}>
              <span className="block">{top}</span>
              <span className="block">{bottom}</span>
            </KBtn>
          );
        })}
        <KBtn className="w-10 items-end justify-end pr-[4px] pb-[2px]" childrenClassName="items-end">
          delete
        </KBtn>
      </div>

      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn className="w-10 items-end justify-start pb-[2px] pl-[4px]" childrenClassName="items-start">
          tab
        </KBtn>
        {["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"].map((k) => (
          <KBtn key={k}>
            <span className="block">{k}</span>
          </KBtn>
        ))}
        <KBtn>
          <span className="block">{"{"}</span>
          <span className="block">{"["}</span>
        </KBtn>
        <KBtn>
          <span className="block">{"}"}</span>
          <span className="block">{"]"}</span>
        </KBtn>
        <KBtn>
          <span className="block">{"|"}</span>
          <span className="block">{"\\"}</span>
        </KBtn>
      </div>

      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn className="w-[2.8rem] items-end justify-start pb-[2px] pl-[4px]" childrenClassName="items-start">
          caps lock
        </KBtn>
        {["A", "S", "D", "F", "G", "H", "J", "K", "L"].map((k) => (
          <KBtn key={k}>
            <span className="block">{k}</span>
          </KBtn>
        ))}
        <KBtn>
          <span className="block">{":"}</span>
          <span className="block">{";"}</span>
        </KBtn>
        <KBtn>
          <span className="block">{'"'}</span>
          <span className="block">{"'"}</span>
        </KBtn>
        <KBtn className="w-[2.85rem] items-end justify-end pr-[4px] pb-[2px]" childrenClassName="items-end">
          return
        </KBtn>
      </div>

      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn className="w-[3.65rem] items-end justify-start pb-[2px] pl-[4px]" childrenClassName="items-start">
          shift
        </KBtn>
        {["Z", "X", "C", "V", "B", "N", "M"].map((k) => (
          <KBtn key={k}>
            <span className="block">{k}</span>
          </KBtn>
        ))}
        <KBtn>
          <span className="block">{"<"}</span>
          <span className="block">{","}</span>
        </KBtn>
        <KBtn>
          <span className="block">{">"}</span>
          <span className="block">{"."}</span>
        </KBtn>
        <KBtn>
          <span className="block">{"?"}</span>
          <span className="block">{"/"}</span>
        </KBtn>
        <KBtn className="w-[3.65rem] items-end justify-end pr-[4px] pb-[2px]" childrenClassName="items-end">
          shift
        </KBtn>
      </div>

      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1">
            <span className="block">fn</span>
          </div>
          <div className="flex w-full justify-start pl-1">
            <IWorld />
          </div>
        </KBtn>
        <KBtn childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1">
            <IChevronUp />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">control</span>
          </div>
        </KBtn>
        <KBtn childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1">
            <OptionKey className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">option</span>
          </div>
        </KBtn>
        <KBtn className="w-8" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1">
            <ICommand />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">command</span>
          </div>
        </KBtn>
        <KBtn className="w-[8.2rem]" />
        <KBtn className="w-8" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-start pl-1">
            <ICommand />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">command</span>
          </div>
        </KBtn>
        <KBtn childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-start pl-1">
            <OptionKey className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">option</span>
          </div>
        </KBtn>
        <div className="mt-[2px] flex h-6 w-[4.9rem] flex-col items-center justify-end rounded-[4px] p-[0.5px]">
          <KBtn className="h-3 w-6">
            <ICaret dir="up" />
          </KBtn>
          <div className="flex">
            <KBtn className="h-3 w-6">
              <ICaret dir="left" />
            </KBtn>
            <KBtn className="h-3 w-6">
              <ICaret dir="down" />
            </KBtn>
            <KBtn className="h-3 w-6">
              <ICaret dir="right" />
            </KBtn>
          </div>
        </div>
      </div>
    </div>
  );
}

function KBtn({
  className,
  children,
  childrenClassName,
  backlit = true,
}: {
  className?: string;
  children?: React.ReactNode;
  childrenClassName?: string;
  backlit?: boolean;
}) {
  return (
    <div
      className={cn(
        "[transform:translateZ(0)] rounded-[4px] p-[0.5px] [will-change:transform]",
        backlit && "bg-white/[0.2] shadow-xl shadow-white"
      )}
    >
      <div
        className={cn("flex h-6 w-6 items-center justify-center rounded-[3.5px] bg-[#0A090D]", className)}
        style={{ boxShadow: "0px -0.5px 2px 0 #0D0D0F inset, -0.5px 0px 2px 0 #0D0D0F inset" }}
      >
        <div
          className={cn(
            "flex w-full flex-col items-center justify-center text-[5px] text-neutral-200",
            childrenClassName,
            backlit && "text-white"
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function SpeakerGrid() {
  return (
    <div
      className="mt-2 flex h-40 gap-[2px] px-[0.5px]"
      style={{
        backgroundImage: "radial-gradient(circle, #08080A 0.5px, transparent 0.5px)",
        backgroundSize: "3px 3px",
      }}
    />
  );
}
