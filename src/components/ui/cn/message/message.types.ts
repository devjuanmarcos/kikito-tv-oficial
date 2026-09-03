import type React from "react";

import type { AvatarProps } from "@/components/ui/cn/avatar";

export type MessageAlign = "start" | "end";

export interface MessageProps {
  align?: MessageAlign;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

/** Reaproveita as props do Avatar CN (src/name/icon/size/...) — só reposiciona no rodapé da linha. */
export type MessageAvatarProps = AvatarProps;

export interface MessageContentProps {
  children: React.ReactNode;
  className?: string;
}

export interface MessageHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export interface MessageFooterProps {
  children: React.ReactNode;
  className?: string;
}

export interface MessageGroupProps {
  children: React.ReactNode;
  className?: string;
}
