/**
 * ModernBookCover — mockup CSS de capa de livro em 3D (perspective +
 * rotateY), com lombada e contracapa reais via transform-style: preserve-3d.
 * Adaptado de cuicui.day (other/books/modern-book-cover), MIT. Componente
 * novo, grupo "display".
 *
 * Adaptações:
 * - Paleta de 21 cores Tailwind cruas (`from-slate-900 to-slate-700`,
 *   `from-amber-900 to-amber-700`...) -> os 9 tokens de acento do design
 *   system (`bg-patina`/`bg-kinpaku`/`bg-violet`/`bg-rose`/`bg-danger`/
 *   `bg-success`/`bg-warning`/`bg-info`/`bg-neutral`, cada um com seu
 *   `-fg` pra contraste do texto). É uma redução real (21 -> 9 opções),
 *   documentada aqui: cada família de cor crua mapeou pro acento
 *   semântico mais próximo (ex. red -> danger, blue/sky/cyan -> info,
 *   green/emerald/lime -> success, slate/gray/zinc/neutral/stone ->
 *   neutral).
 * - `rounded-md/lg/xl` (Tailwind nativo) -> `rounded-(--radius-sm/md/lg)`
 *   (tokens do projeto).
 * - `p-6` -> `p-(--spacing-xl)` (1.5rem, mesmo valor).
 * - `text-xs/relaxed` (BookDescription) -> `.body-caption` + `leading-relaxed`.
 * - `<h1>` sem font-size explícito (herdava do browser) -> `.heading-05-bold`.
 * - `[--shadowColor:#bbb]`/`dark:[--shadowColor:#111]`: mantido literal —
 *   cor de sombra de contato decorativa (não é superfície nem texto de UI,
 *   é a sombra de projeção do livro sobre o "chão"), sem token equivalente;
 *   precisa ser mais clara no tema claro e mais escura no escuro pra manter
 *   contraste com o fundo, então não daria pra fixar num único token de cor.
 * - Highlight de luz na dobra (gradiente hsla branco/preto) e a lombada
 *   branca (`bg-white` + gradiente de papel): mantidos literais — glare/
 *   papel físico que deve ficar branco independente do tema, mesma
 *   categoria de exceção documentada no CLAUDE.md ("gradiente/glare que
 *   precisa ser branco/literal independente do tema").
 */
import { cn } from "@/lib/utils";

import type {
  BookCoverColor,
  BookCoverDescriptionProps,
  BookCoverHeaderProps,
  BookCoverSize,
  BookCoverTitleProps,
  ModernBookCoverProps,
} from "./modern-book-cover.types";

const RADIUS_MAP: Record<BookCoverSize, string> = {
  sm: "rounded-(--radius-sm)",
  md: "rounded-(--radius-md)",
  lg: "rounded-(--radius-lg)",
};

const SIZE_MAP: Record<BookCoverSize, { width: string; spineTranslation: string }> = {
  sm: { width: "180px", spineTranslation: "152px" },
  md: { width: "220px", spineTranslation: "192px" },
  lg: { width: "260px", spineTranslation: "232px" },
};

const COLOR_MAP: Record<BookCoverColor, { bg: string; fg: string }> = {
  patina: { bg: "bg-patina", fg: "text-patina-fg" },
  kinpaku: { bg: "bg-kinpaku", fg: "text-kinpaku-fg" },
  violet: { bg: "bg-violet", fg: "text-violet-fg" },
  rose: { bg: "bg-rose", fg: "text-rose-fg" },
  danger: { bg: "bg-danger", fg: "text-danger-fg" },
  success: { bg: "bg-success", fg: "text-success-fg" },
  warning: { bg: "bg-warning", fg: "text-warning-fg" },
  info: { bg: "bg-info", fg: "text-info-fg" },
  neutral: { bg: "bg-neutral", fg: "text-neutral-fg" },
};

export function ModernBookCover({
  radius = "sm",
  size = "md",
  color = "neutral",
  isStatic = false,
  className,
  children,
}: ModernBookCoverProps) {
  const { bg, fg } = COLOR_MAP[color];
  const { width, spineTranslation } = SIZE_MAP[size];
  const cornerRadius = RADIUS_MAP[radius];

  return (
    <div
      className={cn(
        "group z-10 w-min select-none [perspective:800px]",
        "[--shadowColor:#bbb] dark:[--shadowColor:#111]" /* no token equivalent: sombra de contato do livro, ver comentário no topo */,
        className
      )}
    >
      <div
        style={{ width, transition: "transform var(--ks-motion-slower) var(--ks-motion-ease-standard)" }}
        className={cn(
          "relative aspect-3/4 [transform-style:preserve-3d]",
          isStatic
            ? "[transform:rotateY(-30deg)]"
            : "[transform:rotateY(0deg)] group-hover:[transform:rotateY(-30deg)]",
          cornerRadius
        )}
      >
        {/* Frente */}
        <div
          className={cn(
            "absolute inset-y-0 left-0 flex size-full flex-col justify-end overflow-hidden p-(--spacing-xl)",
            bg,
            fg,
            cornerRadius
          )}
          style={{
            transform: "translateZ(25px)",
            boxShadow: "5px 5px 20px var(--shadowColor)",
          }}
        >
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 h-full opacity-20"
            style={{
              minWidth: "8.2%",
              /* no token equivalent: glare de luz na dobra da capa, precisa ser branco/preto literal independente do tema */
              background:
                "linear-gradient(90deg, hsla(0, 0%, 100%, 0), hsla(0, 0%, 100%, 0) 12%, hsla(0, 0%, 100%, .25) 29.25%, hsla(0, 0%, 100%, 0) 50.5%, hsla(0, 0%, 100%, 0) 75.25%, hsla(0, 0%, 100%, .25) 91%, hsla(0, 0%, 100%, 0)), linear-gradient(90deg, rgba(0, 0, 0, .03), rgba(0, 0, 0, .1) 12%, transparent 30%, rgba(0, 0, 0, .02) 50%, rgba(0, 0, 0, .2) 73.5%, rgba(0, 0, 0, .5) 75.25%, rgba(0, 0, 0, .15) 85.25%, transparent)",
            }}
          />
          <div className="pl-(--spacing-3xs)">{children}</div>
        </div>

        {/* Lombada */}
        <div
          aria-hidden="true"
          className="absolute left-0 bg-white" /* no token equivalent: lombada de papel, branco físico independente do tema */
          style={{
            top: "3px",
            bottom: "3px",
            width: "48px",
            transform: `translateX(${spineTranslation}) rotateY(90deg)`,
            background: "linear-gradient(90deg, rgba(255,255,255,1) 50%, rgba(249,249,249,1) 50%)",
          }}
        />

        {/* Contracapa */}
        <div
          aria-hidden="true"
          className={cn("absolute inset-y-0 left-0 size-full overflow-hidden", bg, cornerRadius)}
          style={{
            transform: "translateZ(-25px)",
            boxShadow: "-10px 0 50px 10px var(--shadowColor)",
          }}
        />
      </div>
    </div>
  );
}

export function BookCoverHeader({ children, className }: BookCoverHeaderProps) {
  return <div className={cn("flex flex-wrap gap-(--spacing-sm)", className)}>{children}</div>;
}

export function BookCoverTitle({ children, className }: BookCoverTitleProps) {
  return (
    <h3 className={cn("heading-05-bold mt-(--spacing-md) mb-(--spacing-3xs) text-balance select-none", className)}>
      {children}
    </h3>
  );
}

export function BookCoverDescription({ children, className }: BookCoverDescriptionProps) {
  return <p className={cn("body-caption leading-relaxed opacity-80 select-none", className)}>{children}</p>;
}
