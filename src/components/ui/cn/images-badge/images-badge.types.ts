import type React from "react";

export interface ImagesBadgeSize {
  width: number;
  height: number;
}

export interface ImagesBadgeProps {
  text: string;
  /** Até 3 imagens — o excedente é descartado. */
  images: string[];
  className?: string;
  href?: string;
  target?: string;
  folderSize?: ImagesBadgeSize;
  teaserImageSize?: ImagesBadgeSize;
  hoverImageSize?: ImagesBadgeSize;
  hoverTranslateY?: number;
  hoverSpread?: number;
  hoverRotation?: number;
  style?: React.CSSProperties;
}
