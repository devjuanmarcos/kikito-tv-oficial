import type React from "react";

export interface AuroraBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Fade radial recortando a aurora pro canto superior direito. @default true */
  showRadialGradient?: boolean;
}
