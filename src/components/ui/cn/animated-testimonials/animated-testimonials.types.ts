export interface Testimonial {
  quote: string;
  name: string;
  designation: string;
  /** URL da foto. */
  src: string;
}

export interface AnimatedTestimonialsProps {
  testimonials: Testimonial[];
  /** Avança sozinho a cada 5s. @default false */
  autoplay?: boolean;
}
