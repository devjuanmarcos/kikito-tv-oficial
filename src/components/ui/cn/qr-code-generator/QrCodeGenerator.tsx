"use client";
/**
 * QrCodeGenerator — gera um QR code client-side a partir de um texto/URL,
 * com download em SVG/PNG e cópia do SVG pra área de transferência.
 * Adaptado de cuicui.day (other/qr-code/qr-code-generator), MIT.
 * Componente novo, grupo "display".
 *
 * Dependência nova: `qrcode.react` (`QRCodeSVG`) — faz a codificação real
 * do QR code; não existia equivalente no projeto. Registrada em
 * `NPM_DEP_MAP` (`scripts/registry-meta.mjs`) pra `kikitocn add
 * qr-code-generator` puxar a dependência junto.
 *
 * Adaptações:
 * - `ModernSimpleInput` (componente da origem, cuicui `common-ui`, nunca
 *   portado — era duplicado do nosso `Input.tsx` e foi pulado no batch
 *   `cuicui-common-04`) -> `Input` de `cn/input`, já tokenizado.
 * - `useCopyToClipboard` da cuicui (retorno em tupla) -> hook homônimo já
 *   existente em `@/hooks/cn/use-copy-to-clipboard` (assinatura de objeto
 *   `{ copyToClipboard, isCopied }`).
 * - `fgColor="#2E5FFF"` / `bgColor="#ffffff00"` fixos -> props
 *   configuráveis com default alinhado a tokens (`var(--ks-text)` sobre
 *   `var(--ks-lacquer-deep)`, a mesma CSS var que `bg-canvas` resolve — ver
 *   token de Cores no CLAUDE.md) — cor do próprio QR code precisa de
 *   contraste real pra ler, então fica configurável em vez de forçar nas
 *   cores de marca (ver instrução do batch).
 * - Imagem central fixa (favicon de outro site) removida — sem
 *   `imageSettings` por padrão; é o tipo de coisa que só faz sentido por
 *   instância, não como default do componente publicado.
 * - Botões de ação (`border-neutral-400/10 bg-neutral-400/20
 *   text-neutral-600`) -> `border-rule bg-raised text-muted hover:bg-float`,
 *   `rounded-lg` -> `rounded-(--radius-sm)`, `text-*` sem tamanho -> `.body-callout`.
 * - `alert(...)` de erro na conversão PNG -> mensagem inline discreta
 *   (`role="alert"`) em vez de bloquear a UI com um `alert()` nativo.
 */
import { QRCodeSVG } from "qrcode.react";
import { useRef, useState } from "react";

import { Input } from "@/components/ui/cn/input";
import { useCopyToClipboard } from "@/hooks/cn/use-copy-to-clipboard";
import { cn } from "@/lib/utils";

import type { QrCodeGeneratorProps } from "./qr-code-generator.types";

function downloadDataUrl(dataUrl: string, filename: string) {
  const a = document.createElement("a");
  a.download = filename;
  a.href = dataUrl;
  a.click();
}

function svgToDataUrl(svgNode: SVGSVGElement): string {
  const svgString = new XMLSerializer().serializeToString(svgNode);
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
}

const ACTION_BUTTON_CLASS =
  "body-callout rounded-(--radius-sm) border-(length:--border-width-hairline) border-rule bg-raised px-(--spacing-md) py-(--spacing-xs) text-muted transition-colors hover:bg-float hover:text-foreground";

export function QrCodeGenerator({
  defaultValue = "https://kikito.tv",
  size = 200,
  fgColor = "var(--ks-text)",
  bgColor = "var(--ks-lacquer-deep)",
  level = "H",
  showInput = true,
  showActions = true,
  className,
}: QrCodeGeneratorProps) {
  const [value, setValue] = useState(defaultValue);
  const [pngError, setPngError] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const { copyToClipboard, isCopied } = useCopyToClipboard();

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    downloadDataUrl(svgToDataUrl(svgRef.current), "qrcode.svg");
  };

  const handleDownloadPng = () => {
    const svgNode = svgRef.current;
    if (!svgNode) return;
    setPngError(null);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        setPngError("Não foi possível converter pra PNG.");
        return;
      }
      ctx.drawImage(img, 0, 0);
      downloadDataUrl(canvas.toDataURL("image/png"), "qrcode.png");
    };
    img.onerror = () => setPngError("Não foi possível converter pra PNG.");
    img.src = svgToDataUrl(svgNode);
  };

  const handleCopySvg = () => {
    if (!svgRef.current) return;
    copyToClipboard(new XMLSerializer().serializeToString(svgRef.current));
  };

  return (
    <div className={cn("flex flex-col items-center gap-(--spacing-lg)", className)}>
      {showInput && (
        <Input className="w-80" onChange={(e) => setValue(e.target.value)} placeholder="Texto ou URL" value={value} />
      )}

      <QRCodeSVG
        bgColor={bgColor}
        className="rounded-(--radius-sm)"
        fgColor={fgColor}
        level={level}
        marginSize={2}
        minVersion={4}
        ref={svgRef}
        size={size}
        title={value}
        value={value || " "}
      />

      {showActions && (
        <div className="flex flex-col gap-(--spacing-sm)">
          <button className={ACTION_BUTTON_CLASS} onClick={handleDownloadSvg} type="button">
            Baixar SVG
          </button>
          <button className={ACTION_BUTTON_CLASS} onClick={handleDownloadPng} type="button">
            Baixar PNG
          </button>
          <button className={ACTION_BUTTON_CLASS} onClick={handleCopySvg} type="button">
            {isCopied ? "Copiado!" : "Copiar SVG"}
          </button>
          {pngError && (
            <p className="body-caption text-danger" role="alert">
              {pngError}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
