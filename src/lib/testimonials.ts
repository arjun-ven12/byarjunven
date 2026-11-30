export interface Testimonial {
  quote: string;
  name: string;
  attribution: string;
  image?: string;
  source?: string;
}

export const testimonials: Testimonial[] = [];
