"use client";

import { useRef, useState, type RefObject } from "react";

import { useEventListener } from "@/hooks/cn/use-event-listener";

/** Adaptado de cuicui.day (`hooks/use-drop-zone`) — MIT. Área de drop de arquivos com filtro por tipo. */

export interface UseDropZoneOptions {
  dataTypes?: string[] | ((types: readonly string[]) => boolean);
  onDrop?: (files: File[] | null, event: DragEvent) => void;
  onEnter?: (files: File[] | null, event: DragEvent) => void;
  onLeave?: (files: File[] | null, event: DragEvent) => void;
  onOver?: (files: File[] | null, event: DragEvent) => void;
  multiple?: boolean;
  preventDefaultForUnhandled?: boolean;
}

export interface UseDropZoneReturn {
  files: File[] | null;
  isOverDropZone: boolean;
}

const SAFARI_RE = /^(?:(?!chrome|android).)*safari/i;

export function useDropZone(
  target: RefObject<HTMLElement | null>,
  options: UseDropZoneOptions | UseDropZoneOptions["onDrop"] = {}
): UseDropZoneReturn {
  const [isOverDropZone, setIsOverDropZone] = useState(false);
  const [files, setFiles] = useState<File[] | null>(null);
  const counterRef = useRef(0);
  const isValidRef = useRef(true);

  const opts = typeof options === "function" ? { onDrop: options } : options;
  const multiple = opts.multiple ?? true;
  const preventDefaultForUnhandled = opts.preventDefaultForUnhandled ?? false;

  const getFiles = (event: DragEvent) => {
    const list = Array.from(event.dataTransfer?.files ?? []);
    if (list.length === 0) return null;
    return multiple ? list : [list[0]];
  };

  const checkDataTypes = (types: string[]) => {
    const dataTypes = opts.dataTypes;
    if (typeof dataTypes === "function") return dataTypes(types);
    if (!dataTypes || dataTypes.length === 0) return true;
    if (types.length === 0) return false;
    return types.every((type) => dataTypes.some((allowed) => type.includes(allowed)));
  };

  const checkValidity = (items: DataTransferItemList) => {
    const types = Array.from(items ?? []).map((item) => item.type);
    return checkDataTypes(types) && (multiple || items.length <= 1);
  };

  const isSafari = () =>
    typeof navigator !== "undefined" && SAFARI_RE.test(navigator.userAgent) && !("chrome" in window);

  const handleDragEvent = (event: DragEvent, eventType: "enter" | "over" | "leave" | "drop") => {
    const items = event.dataTransfer?.items;
    isValidRef.current = (items && checkValidity(items)) ?? false;

    if (preventDefaultForUnhandled) event.preventDefault();

    if (!(isSafari() || isValidRef.current)) {
      if (event.dataTransfer) event.dataTransfer.dropEffect = "none";
      return;
    }

    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";

    const currentFiles = getFiles(event);

    switch (eventType) {
      case "enter":
        counterRef.current += 1;
        setIsOverDropZone(true);
        opts.onEnter?.(null, event);
        break;
      case "over":
        opts.onOver?.(null, event);
        break;
      case "leave":
        counterRef.current -= 1;
        if (counterRef.current === 0) setIsOverDropZone(false);
        opts.onLeave?.(null, event);
        break;
      case "drop":
        counterRef.current = 0;
        setIsOverDropZone(false);
        if (isValidRef.current) {
          setFiles(currentFiles);
          opts.onDrop?.(currentFiles, event);
        }
        break;
      default:
        break;
    }
  };

  useEventListener("dragenter", (e) => handleDragEvent(e, "enter"), target);
  useEventListener("dragover", (e) => handleDragEvent(e, "over"), target);
  useEventListener("dragleave", (e) => handleDragEvent(e, "leave"), target);
  useEventListener("drop", (e) => handleDragEvent(e, "drop"), target);

  return { files, isOverDropZone };
}
