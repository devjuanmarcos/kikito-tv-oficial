"use client";
/**
 * BarCodeGenerator — gera um código de barras client-side (SVG) a partir de
 * um texto/valor, com download em SVG/PNG e cópia do SVG pra área de
 * transferência. Adaptado de cuicui.day (other/qr-code/bar-code-generator),
 * MIT. Componente novo, grupo "display" — par do `qr-code-generator` (mesmo
 * padrão de ações/UX), mas standalone: cada gerador de código tem
 * geometria/API bem diferente (`jsbarcode` não compartilha nada com
 * `qrcode.react`), então não fazia sentido virar variante do QR code.
 *
 * Dependência nova: `jsbarcode` (import default `JsBarcode`) — mesma lib
 * usada na origem, já registrada em `NPM_DEP_MAP`
 * (`scripts/registry-meta.mjs`) pra `kikitocn add bar-code-generator`
 * puxar a dependência junto.
 *
 * Adaptações:
 * - Origem tinha 3 `renderer` escolhíveis (`svg`/`canvas`/`image`).
 *   Mantido só `svg` — é o único que dá pra estilizar/baixar como vetor e
 *   copiar pro clipboard igual ao `qr-code-generator`; a própria demo da
 *   origem só usava o default `svg`, os outros dois existiam só porque a
 *   API do `jsbarcode` suporta.
 * - `ModernSimpleInput` (cuicui `common-ui`, duplicado do nosso
 *   `Input.tsx`, pulado no batch `cuicui-common-04`) -> `Input` de
 *   `cn/input`, já tokenizado.
 * - `useCopyToClipboard` da cuicui (retorno em tupla) -> hook homônimo já
 *   existente em `@/hooks/cn/use-copy-to-clipboard` (assinatura de objeto
 *   `{ copyToClipboard, isCopied }`).
 * - `lineColor: "current"` + `className="fill-neutral-700 dark:fill-white"`
 *   (cor herdada via classe Tailwind) -> prop `lineColor` configurável,
 *   default `var(--ks-text)` (mesmo raciocínio do `fgColor` do
 *   `qr-code-generator`: o traço do código de barras precisa de contraste
 *   real pra escanear, então fica configurável em vez de fixar cor de
 *   marca) — já resolve sozinho em claro/escuro porque `--ks-text` inverte
 *   com o tema.
 * - `background: "transparent"` -> prop `background` com default
 *   `var(--ks-lacquer-deep)` — mesma CSS var que `bg-canvas` resolve (ver
 *   token de Cores no CLAUDE.md); fundo sólido por padrão é mais legível
 *   que transparente (um leitor de código de barras real espera contraste
 *   sólido).
 * - A origem deixava `JsBarcode` estourar exceção síncrona sem tratamento
 *   quando o valor não bate com o formato (ex. EAN13 exige 12-13 dígitos)
 *   — aqui fica um `try/catch` com mensagem inline (`role="alert"`), mesmo
 *   padrão do erro de conversão PNG do `qr-code-generator`.
 */
import JsBarcode from "jsbarcode";
import { useEffect, useRef, useState } from "react";

import { Input } from "@/components/ui/cn/input";
import { useCopyToClipboard } from "@/hooks/cn/use-copy-to-clipboard";
import { cn } from "@/lib/utils";

import type { BarCodeGeneratorProps } from "./bar-code-generator.types";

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

export function BarCodeGenerator({
  defaultValue = "KIKITO-TV",
  format = "CODE128",
  lineColor = "var(--ks-text)",
  background = "var(--ks-lacquer-deep)",
  width = 2,
  height = 100,
  displayValue = true,
  showInput = true,
  showActions = true,
  className,
}: BarCodeGeneratorProps) {
  const [value, setValue] = useState(defaultValue);
  const [error, setError] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const { copyToClipboard, isCopied } = useCopyToClipboard();

  useEffect(() => {
    const svgNode = svgRef.current;
    if (!svgNode || !value) return;
    try {
      JsBarcode(svgNode, value, {
        format,
        lineColor,
        background,
        width,
        height,
        displayValue,
        margin: 8,
      });
      setError(null);
    } catch {
      setError("Valor inválido pro formato selecionado.");
    }
  }, [value, format, lineColor, background, width, height, displayValue]);

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    downloadDataUrl(svgToDataUrl(svgRef.current), "barcode.svg");
  };

  const handleDownloadPng = () => {
    const svgNode = svgRef.current;
    if (!svgNode) return;
    setError(null);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        setError("Não foi possível converter pra PNG.");
        return;
      }
      ctx.drawImage(img, 0, 0);
      downloadDataUrl(canvas.toDataURL("image/png"), "barcode.png");
    };
    img.onerror = () => setError("Não foi possível converter pra PNG.");
    img.src = svgToDataUrl(svgNode);
  };

  const handleCopySvg = () => {
    if (!svgRef.current) return;
    copyToClipboard(new XMLSerializer().serializeToString(svgRef.current));
  };

  return (
    <div className={cn("flex flex-col items-center gap-(--spacing-lg)", className)}>
      {showInput && (
        <Input
          className="w-80"
          onChange={(e) => setValue(e.target.value)}
          placeholder="Valor do código"
          value={value}
        />
      )}

      {/* svg sem filhos React: o conteúdo é escrito imperativamente pela JsBarcode
          (fora do controle do React) — um filho JSX aqui colidiria com a reconciliação
          na próxima renderização, já que o DOM real diverge do que o React espera. */}
      <svg aria-label="Código de barras" className="max-w-full" ref={svgRef} role="img" />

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
          {error && (
            <p className="body-caption text-danger" role="alert">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
