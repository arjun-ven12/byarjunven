import { originalPortfolio } from './site';

export interface Testimonial {
  quote: string;
  name: string;
  attribution: string;
  image?: string;
  source: string;
  id?: string;
}

export const testimonials: Testimonial[] = [
  {
    quote: 'This book is truly the best for any designer wanting to launch their own business.',
    name: 'Jan Mraz',
    id: 'testimonial-jan-mraz',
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
  {
    quote: 'I love the structure of the course very organised and interesting new ideas i learned especially phase 4: market your product.',
    name: 'Amine Tiffrent',
    attribution: 'One Person Business System',
    source: 'https://www.displayzendev.com/about',
  },
  {
    quote: 'Your course is truly exceptional for individuals like me who lead busy lives and needed a comprehensive source material for the one-person business model.',
    name: 'Hariz Mazhar',
    attribution: 'One Person Business System',
    source: 'https://www.displayzendev.com/opbsystem',
  },
  {
    quote: 'Love how the lessons are well-designed and the notion template you provide is helpful too.',
    name: 'Zain Safrar',
    attribution: 'One Person Business System',
    source: 'https://www.displayzendev.com/opbsystem',
  },
  {
    quote: "Love all of DisplayZen Dev's products, always the best I have seen!",
    name: 'Lavanya',
    attribution: 'Market Driven Design eBook',
    source: 'https://www.displayzendev.com/opbsystem',
  },
];
