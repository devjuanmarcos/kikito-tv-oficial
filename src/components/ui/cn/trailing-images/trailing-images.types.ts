import type { ComponentProps } from "react";

export interface TrailingImagesProps extends ComponentProps<"div"> {
  /** URLs das imagens que aparecem no rastro (repete em loop se o mouse andar mais que `images.length`). */
  images: string[];
}
