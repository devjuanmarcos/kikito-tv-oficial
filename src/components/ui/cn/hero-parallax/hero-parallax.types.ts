export interface HeroParallaxProduct {
  title: string;
  link: string;
  thumbnail: string;
}

export interface HeroParallaxProps {
  /** Até 15 produtos, distribuídos em 3 fileiras de 5. */
  products: HeroParallaxProduct[];
  title?: string;
  description?: string;
}
