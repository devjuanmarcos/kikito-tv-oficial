"use client";
/**
 * LinkPreview — link inline que, ao passar o mouse, mostra um card com
 * screenshot da página de destino. Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). NÃO é um componente novo de
 * posicionamento: é uma composição fina sobre o `Tooltip` Super component
 * (`variant="card"`), que já resolve portal/side/align/delays/spring de
 * entrada — reinventar isso aqui duplicaria o `HoverCardImpl` existente.
 * O valor agregado deste componente é só o *conteúdo* (imagem de preview) e
 * o estilo de trigger (link sublinhado).
 *
 * Dependências do original substituídas:
 * - `@radix-ui/react-hover-card` -> `Tooltip` CN (`variant="card"`), que já
 *   cobre o mesmo comportamento sem adicionar uma dependência nova ao pacote.
 * - `qss` (encoder de query string) -> `URLSearchParams` nativo, evita
 *   dependência externa pra algo que a plataforma já resolve.
 *
 * Aviso de rede: no modo padrão (`isStatic=false`), este componente chama
 * `api.microlink.io` enviando a `url` alvo para gerar o screenshot — é
 * infraestrutura pública usada por produtos como Slack/LinkedIn pra
 * "unfurl" de links, e é o próprio propósito do componente (gerar preview
 * automático sem precisar de um headless browser local). Quem preferir não
 * depender de um serviço de terceiros deve usar `isStatic + imageSrc` com
 * uma imagem própria — o mesmo botão de escape que o componente original já
 * oferece.
 *
 * Cores: `bg-white` (fundo do card) -> `bg-raised` (já herdado do
 * `Tooltip variant="card"`, nada custom aqui). Link -> `text-patina` com
 * `underline decoration-patina/40`, mesmo tratamento de link inline já usado
 * noutros lugares do design system em vez do `text-black dark:text-white
 * font-bold` do original (que não tinha nenhum tratamento de "isso é um
 * link", só negrito).
 */
import { useState } from "react";

import { Tooltip } from "@/components/ui/cn/tooltip";
import { cn } from "@/lib/utils";

import type { LinkPreviewProps } from "./link-preview.types";

function buildScreenshotSrc(url: string, width: number, height: number) {
  const params = new URLSearchParams({
    url,
    screenshot: "true",
    meta: "false",
    embed: "screenshot.url",
    colorScheme: "dark",
    "viewport.isMobile": "true",
    "viewport.deviceScaleFactor": "1",
    "viewport.width": String(width * 3),
    "viewport.height": String(height * 3),
  });
  return `https://api.microlink.io/?${params.toString()}`;
}

export function LinkPreview({
  children,
  url,
  className,
  width = 200,
  height = 125,
  isStatic = false,
  imageSrc,
}: LinkPreviewProps) {
  const [broken, setBroken] = useState(false);
  const src = isStatic ? imageSrc : buildScreenshotSrc(url, width, height);

  return (
    <Tooltip
      variant="card"
      side="top"
      align="center"
      openDelay={150}
      closeDelay={100}
      content={
        !src || broken ? (
          <div className="flex items-center justify-center text-body-caption text-faint" style={{ width, height }}>
            preview indisponível
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- componente portável (npx kikitocn add), sem next/image
          <img
            src={src}
            width={width}
            height={height}
            onError={() => setBroken(true)}
            className="rounded-(--radius-sm) object-cover"
            alt={`Preview de ${url}`}
          />
        )
      }
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "text-patina underline decoration-patina/40 underline-offset-2 hover:decoration-patina",
          className
        )}
      >
        {children}
      </a>
    </Tooltip>
  );
}
