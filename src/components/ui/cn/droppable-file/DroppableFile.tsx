"use client";
/**
 * DroppableFile — dropzone de arquivo com pré-visualização inline (thumbnail
 * de imagem ou ícone genérico) e lista removível, animada com `motion`.
 * Adaptado de cuicui.day (`common-ui/inputs/droppable-file`) — MIT.
 *
 * Absorvido por `file-upload` (grupo inputs): `FileUpload.tsx` já cobre as
 * variantes dropzone/button "silenciosas"; este componente cobre o caso de
 * pré-visualização por item (imagem real vs. ícone) que o `FileUpload` base
 * não implementa.
 *
 * Adaptações:
 * - Drag-and-drop manual (`onDragEnter`/`Over`/`Leave`/`Drop`) -> hook
 *   `useDropZone` (`@/hooks/cn/use-drop-zone`), já portado nesta biblioteca —
 *   evita reimplementar o rastreamento de enter/leave com contador de
 *   profundidade.
 * - `border-blue-500`/`bg-blue-500` (estado de drag ativo) -> `border-patina`/
 *   `bg-patina-soft`; `text-blue-500` -> `text-patina`.
 * - `border-neutral-300 dark:border-neutral-700` -> `border-rule`.
 * - `text-neutral-400/500/600` -> `text-muted`.
 * - `text-red-500` (botão remover) -> `text-danger`.
 * - `rounded-xl` (dropzone) -> `rounded-(--radius-lg)`; `rounded-lg` (linha
 *   da lista) -> `rounded-(--radius-base)`; `rounded-xs` (thumbnail) já bate
 *   1:1 com o token, mantido como classe direta.
 * - `text-sm`/`text-xs` -> `.body-callout`/`.body-caption`.
 * - `transition={{ duration: 0.2 }}` (magic number) -> preset
 *   `transitionStandard` (`@/lib/motion`, 200ms); linha da lista reaproveita
 *   `slideInUp` + `transitionEnter`, mesmo par já usado em `FileUpload.tsx`.
 */
import { File as FileIcon, Trash2, Upload } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type ChangeEvent } from "react";

import { useDropZone } from "@/hooks/cn/use-drop-zone";
import { slideInUp, transitionEnter, transitionStandard } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { DroppableFileProps } from "./droppable-file.types";

interface FileWithPreview {
  file: File;
  preview?: string;
}

export function DroppableFile({
  accept = "image/*,application/pdf",
  multiple = true,
  onFilesChange,
  className,
  style,
}: DroppableFileProps) {
  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const zoneRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function addFiles(list: File[]) {
    const withPreview = list.map((file) => ({
      file,
      preview: file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined,
    }));
    setFiles((prev) => {
      const next = multiple ? [...prev, ...withPreview] : withPreview;
      onFilesChange?.(next.map((f) => f.file));
      return next;
    });
  }

  const { isOverDropZone } = useDropZone(zoneRef, {
    multiple,
    onDrop: (dropped) => {
      if (dropped) addFiles(dropped);
    },
  });

  function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
    if (e.target.files) addFiles(Array.from(e.target.files));
    e.target.value = "";
  }

  function removeFile(target: FileWithPreview) {
    setFiles((prev) => {
      const next = prev.filter((f) => f !== target);
      onFilesChange?.(next.map((f) => f.file));
      return next;
    });
    if (target.preview) URL.revokeObjectURL(target.preview);
  }

  return (
    <div className={cn("w-full max-w-sm", className)} style={style}>
      <motion.div
        ref={zoneRef}
        role="button"
        tabIndex={0}
        aria-label="Click to upload or drag and drop"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "relative cursor-pointer rounded-(--radius-lg) border-2 border-dashed p-(--spacing-2xl) text-center transition-colors",
          isOverDropZone ? "border-patina bg-patina-soft" : "border-rule hover:border-patina"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={handleInputChange}
        />
        <AnimatePresence mode="wait">
          {isOverDropZone ? (
            <motion.div
              key="over"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={transitionStandard}
              className="pointer-events-none select-none"
            >
              <Upload className="mx-auto size-8 text-patina" aria-hidden="true" />
              <p className="mt-(--spacing-sm) text-body-callout text-patina">Drop files here…</p>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={transitionStandard}
            >
              <Upload className="mx-auto size-8 text-muted" aria-hidden="true" />
              <p className="mt-(--spacing-sm) text-body-callout font-medium text-muted">
                Drag and drop files here, or click to select
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-(--spacing-md) flex flex-col gap-(--spacing-2xs)"
          >
            {files.map((f) => (
              <motion.div
                key={`${f.file.name}-${f.file.size}-${f.file.lastModified}`}
                {...slideInUp}
                transition={transitionEnter}
                className="flex items-center gap-(--spacing-sm) rounded-(--radius-base) bg-raised p-(--spacing-xs)"
              >
                {f.preview ? (
                  // eslint-disable-next-line @next/next/no-img-element -- preview local via object URL, next/image não se aplica
                  <img src={f.preview} alt={f.file.name} className="size-10 shrink-0 rounded-xs object-cover" />
                ) : (
                  <FileIcon className="size-10 shrink-0 text-muted" aria-hidden="true" />
                )}
                <span className="flex-1 truncate text-body-caption text-foreground">{f.file.name}</span>
                <button
                  type="button"
                  aria-label={`Remove ${f.file.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(f);
                  }}
                  className="shrink-0 border-none bg-transparent p-0 text-danger"
                >
                  <Trash2 className="size-5" aria-hidden="true" />
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
