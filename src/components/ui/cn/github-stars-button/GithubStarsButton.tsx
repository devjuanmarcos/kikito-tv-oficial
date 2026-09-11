"use client";
/**
 * GithubStarsButton — botão que mostra a contagem de stars de um
 * repositório GitHub (fetch client-side na API pública), com estado de
 * carregamento e fallback gracioso se o fetch falhar ou for limitado por
 * rate limit. Componente NOVO e standalone — não absorvido por nenhum
 * outro. Adaptado de cuicui.day (common-ui/buttons/github-stars), MIT.
 *
 * Adaptações:
 * - Repo fixo do exemplo original (`damien-schneider/cuicui`) → prop
 *   `repo` configurável (`"owner/repo"`), usado só como default.
 * - `@number-flow/react` (dependência nova) → `AnimatedNumber` já existente
 *   no Kikito CN (mesmo resultado: contador anima ao trocar de valor).
 * - Gradiente decorativo rainbow (`#7A69F9, #F26378, #F5833F` hex cru) →
 *   composição de tokens (`var(--ks-kinpaku)`, `var(--ks-rose)`,
 *   `var(--ks-warning)`), mesma técnica do `shiny-rotating-border-button`.
 * - `dark:bg-neutral-800 bg-neutral-200` / `dark:bg-neutral-950/90
 *   bg-neutral-50/90` → `bg-raised` / `bg-base/90` (tokens de superfície).
 * - CSS keyframes de `github-stars.css` (arquivo separado) → inline
 *   `<style>` escopado ao componente, mesmo padrão do glow animado em
 *   `Badge.tsx` — sem stylesheet global novo.
 * - `text-xs` cru → `.body-caption`.
 * - Ícone de estrela: SVG decorativo com gradiente linear próprio mantido
 *   (`fill`/`stroke` via `url(#...)`, cor não é semântica o bastante pra
 *   virar `currentColor` — os stops do gradiente usam tokens); id do
 *   gradiente sufixado por `useId()` pra não colidir se o botão aparecer
 *   mais de uma vez na página.
 */
import { useEffect, useId, useState } from "react";

import { AnimatedNumber } from "@/components/ui/cn/animated-number/AnimatedNumber";
import { cn } from "@/lib/utils";

import type { GithubStarsButtonProps } from "./github-stars-button.types";

const BORDER_GLOW_GRADIENT = "linear-gradient(135deg, var(--ks-kinpaku), var(--ks-rose), var(--ks-warning))";

type FetchStatus = "loading" | "ready" | "error";

export function GithubStarsButton({
  repo = "damien-schneider/cuicui",
  href,
  children,
  fallbackStars,
  className,
  ...props
}: GithubStarsButtonProps) {
  const gradientId = useId();
  const [status, setStatus] = useState<FetchStatus>(fallbackStars !== undefined ? "ready" : "loading");
  const [stars, setStars] = useState(fallbackStars ?? 0);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    fetch(`https://api.github.com/repos/${repo}`)
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        return res.json() as Promise<{ stargazers_count?: number }>;
      })
      .then((data) => {
        if (cancelled) return;
        if (typeof data.stargazers_count !== "number") throw new Error("missing stargazers_count");
        setStars(data.stargazers_count);
        setStatus("ready");
      })
      .catch(() => {
        if (cancelled) return;
        // Fetch falhou (offline, repo inexistente ou rate limit da API pública sem
        // token — 60 req/h por IP) — cai pro fallback informado ou mostra "—".
        if (fallbackStars !== undefined) setStars(fallbackStars);
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [repo, fallbackStars]);

  const showDash = status === "error" && fallbackStars === undefined;

  return (
    <a
      href={href ?? `https://github.com/${repo}`}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("group relative inline-block rounded-full bg-raised p-px", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        style={{ transform: "translateZ(0)" }}
        className="pointer-events-none absolute inset-0 select-none overflow-hidden rounded-full [animation:ks-github-stars-border_10s_ease-in-out_infinite_alternate] motion-reduce:![animation:none]"
      >
        <span
          className="block size-24 -translate-x-1/2 -translate-y-1/3 blur-xl"
          style={{ background: BORDER_GLOW_GRADIENT }}
        />
      </span>
      <style>{`
        @keyframes ks-github-stars-border {
          0% { transform: translateX(-10%); }
          100% { transform: translateX(110%); }
        }
      `}</style>

      <span className="relative z-10 flex w-full items-center justify-center gap-1.5 rounded-full bg-base/90 px-(--spacing-lg) py-(--spacing-sm)">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0 opacity-80 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-[360deg]"
        >
          <title>Star</title>
          <path
            d="M11.5268 2.29489C11.5706 2.20635 11.6383 2.13183 11.7223 2.07972C11.8062 2.02761 11.903 2 12.0018 2C12.1006 2 12.1974 2.02761 12.2813 2.07972C12.3653 2.13183 12.433 2.20635 12.4768 2.29489L14.7868 6.97389C14.939 7.28186 15.1636 7.5483 15.4414 7.75035C15.7192 7.95239 16.0419 8.08401 16.3818 8.13389L21.5478 8.88989C21.6457 8.90408 21.7376 8.94537 21.8133 9.00909C21.8889 9.07282 21.9452 9.15644 21.9758 9.2505C22.0064 9.34456 22.0101 9.4453 21.9864 9.54133C21.9627 9.63736 21.9126 9.72485 21.8418 9.79389L18.1058 13.4319C17.8594 13.672 17.6751 13.9684 17.5686 14.2955C17.4622 14.6227 17.4369 14.9708 17.4948 15.3099L18.3768 20.4499C18.3941 20.5477 18.3835 20.6485 18.3463 20.7406C18.3091 20.8327 18.2467 20.9125 18.1663 20.9709C18.086 21.0293 17.9908 21.0639 17.8917 21.0708C17.7926 21.0777 17.6935 21.0566 17.6058 21.0099L12.9878 18.5819C12.6835 18.4221 12.345 18.3386 12.0013 18.3386C11.6576 18.3386 11.3191 18.4221 11.0148 18.5819L6.3978 21.0099C6.31013 21.0563 6.2112 21.0772 6.11225 21.0701C6.0133 21.0631 5.91832 21.0285 5.83809 20.9701C5.75787 20.9118 5.69563 20.8321 5.65846 20.7401C5.62128 20.6482 5.61066 20.5476 5.6278 20.4499L6.5088 15.3109C6.567 14.9716 6.54178 14.6233 6.43534 14.2959C6.32889 13.9686 6.14441 13.672 5.8978 13.4319L2.1618 9.79489C2.09039 9.72593 2.03979 9.63829 2.01576 9.54197C1.99173 9.44565 1.99524 9.34451 2.02588 9.25008C2.05652 9.15566 2.11307 9.07174 2.18908 9.00788C2.26509 8.94402 2.3575 8.90279 2.4558 8.88889L7.6208 8.13389C7.96106 8.08439 8.28419 7.95295 8.56238 7.75088C8.84058 7.54881 9.0655 7.28216 9.2178 6.97389L11.5268 2.29489Z"
            fill={`url(#${gradientId})`}
          />
          <defs>
            <linearGradient id={gradientId} x1="-0.5" y1="9" x2="15.5" y2="-1.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--ks-kinpaku)" />
              <stop offset="0.575" stopColor="var(--ks-rose)" />
              <stop offset="1" stopColor="var(--ks-warning)" />
            </linearGradient>
          </defs>
        </svg>

        {showDash ? (
          <span
            aria-label="Contagem de stars indisponível"
            className="body-caption font-semibold tracking-tight text-faint"
          >
            —
          </span>
        ) : (
          <AnimatedNumber value={stars} className="body-caption font-semibold tracking-tight text-muted" />
        )}

        {children && (
          <span className="body-caption text-muted transition-transform group-hover:scale-105">{children}</span>
        )}
      </span>
    </a>
  );
}
