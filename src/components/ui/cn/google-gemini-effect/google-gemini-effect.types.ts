import type { MotionValue } from "motion/react";

export interface GoogleGeminiEffectProps {
  /** 5 `MotionValue` (0→1) que controlam o "desenho" de cada trilha — normalmente de um `useScroll`. */
  pathLengths: MotionValue[];
  title?: string;
  description?: string;
  /** Rótulo do botão central. @default "cn.kikito.tv" */
  ctaLabel?: string;
  className?: string;
}
