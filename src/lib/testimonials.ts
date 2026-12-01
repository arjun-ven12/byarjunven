import { originalPortfolio } from './site';

export interface Testimonial {
  quote: string;
  name: string;
  attribution: string;
  image?: string;
  source: string;
}

export const testimonials: Testimonial[] = [
  {
    quote: 'This book is truly the best for any designer wanting to launch their own business.',
    name: 'Jan Mraz',
    attribution: 'Designer · Market Driven Design eBook',
    source: originalPortfolio + '#experience',
  },
  {
    quote: 'A great book for designers willing to launch a successful business.',
    name: 'Angelo Libero',
    attribution: 'Designer · Market Driven Design eBook',
    source: 'https://www.displayzendev.com/opbsystem',
  },
  {
    quote: "Arjun's work is always top-notch. Fulfilled the needs of my business",
    name: 'Dave Majka',
    attribution: 'Founder, Droidbeauty',
    source: 'https://arjun-aravapalli-portfolio.webflow.io/',
  },
];
