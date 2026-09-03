import type React from "react";

export type AttachmentState = "idle" | "uploading" | "processing" | "error" | "done";
export type AttachmentSize = "default" | "sm" | "xs";
export type AttachmentOrientation = "horizontal" | "vertical";
export type AttachmentMediaVariant = "icon" | "image";

export interface AttachmentProps {
  state?: AttachmentState;
  size?: AttachmentSize;
  orientation?: AttachmentOrientation;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export interface AttachmentMediaProps {
  variant?: AttachmentMediaVariant;
  children?: React.ReactNode;
  className?: string;
}

export interface AttachmentContentProps {
  children: React.ReactNode;
  className?: string;
}

export interface AttachmentTitleProps {
  children: React.ReactNode;
  className?: string;
}

export interface AttachmentDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export interface AttachmentActionsProps {
  children: React.ReactNode;
  className?: string;
}

export interface AttachmentActionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  "aria-label": string;
}

export interface AttachmentTriggerProps {
  /** Renderiza como o elemento filho (via Slot) — ex.: um <a> real cobrindo o card inteiro. */
  asChild?: boolean;
  children: React.ReactNode;
  "aria-label": string;
  onClick?: () => void;
  className?: string;
}

export interface AttachmentGroupProps {
  children: React.ReactNode;
  className?: string;
}
