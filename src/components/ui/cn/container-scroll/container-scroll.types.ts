import type { MotionValue } from "motion/react";
import type React from "react";

export interface ContainerScrollProps {
  /** Título mostrado acima do "monitor" (sobe conforme rola). */
  titleComponent: React.ReactNode;
  /** Conteúdo dentro da tela do monitor. */
  children: React.ReactNode;
}

export interface ContainerScrollHeaderProps {
  translate: MotionValue<number>;
  titleComponent: React.ReactNode;
}

export interface ContainerScrollCardProps {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  children: React.ReactNode;
}
