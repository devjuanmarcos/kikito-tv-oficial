import type React from "react";

export interface StickyScrollItem {
  title: string;
  description: string;
  content?: React.ReactNode;
}

export interface StickyScrollProps {
  content: StickyScrollItem[];
  contentClassName?: string;
}
