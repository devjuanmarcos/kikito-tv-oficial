import type { AnchorHTMLAttributes, ReactNode } from "react";

export interface GithubStarsButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children"> {
  /** "owner/repo" consultado na API pública do GitHub (sem token — 60 req/h por IP). @default "damien-schneider/cuicui" */
  repo?: string;
  /** Destino do link. @default `https://github.com/${repo}` */
  href?: string;
  /** Rótulo opcional ao lado do contador. */
  children?: ReactNode;
  /** Contagem usada como valor inicial e como fallback se o fetch falhar. Se omitido e o fetch falhar, mostra "—". */
  fallbackStars?: number;
  className?: string;
}
