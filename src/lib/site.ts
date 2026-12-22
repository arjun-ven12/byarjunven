interface Portrait {
  src: string;
  width: number;
  height: number;
}

export const portraits: { hero?: Portrait; about?: Portrait } = {};

export const site = {
  name: 'Arjun Ven',
  brand: 'By Arjun Ven',
  description: 'Essays, technology products, and case studies by Arjun Ven, writer and founder working across AI and quantitative finance.',
  email: 'hello@arjunven.com',
  github: 'https://github.com/arjun-ven12',
  linkedin: '',
  instagram: 'https://www.instagram.com/byarjunven/',
  x: '',
  image: '/images/headland-social.jpg',
};

export const letters = {
  name: 'Letters from Arjun',
  byline: 'A publication by Arjun Ven',
  headline: 'For the questions without easy answers',
  description: 'Letters on human nature and the possibilities of science and tech',
  signoff: 'From my desk, delivered weekly, forever free.',
  senderEmail: 'letters@arjunven.com',
};

export const home = {
  eyebrow: 'Arjun Ven | Writer & Founder',
  headline: 'Ideas are only the beginning',
  tagline: 'A writer who builds. A founder who questions.',
  description: "I’m Arjun. I've built and commercialized over 16 digital products with over 10000 paid users, engineered advanced systems across agentic ai and quantitative finance, with collaborations reaching millions of audiences worldwide.",
};

export const appCaseStudy = 'https://arjunaravapalli.framer.website/work/mobile-app-monetization-ux-optimisation';
export const originalPortfolio = 'https://arjunaravapalli.framer.website/';

export const achievements = [
  { value: '10K+', detail: 'Paid Android app downloads', context: 'DisplayZen' },
  { value: '4.7/5', detail: 'Average across 300+ reviews', context: 'DisplayZen on Google Play' },
  { value: '#2', detail: 'Peak in Paid Customization', context: 'Historical Google Play ranking' },
];

export const studies = {
  blacksealed: {
    name: 'BlackSealed',
    title: 'Stocks and Derivative Options',
    summary: 'Analyzing Execution Structure, Derivative Leverage, and Risk Perception in Simulated Trading',
    category: 'Financial analytics',
    preview: 'Order execution and portfolio risk in simulated trading',
    imageAlt: 'BlackSealed investment simulator on a desktop screen',
    source: 'https://arjunaravapalli.framer.website/work/stocks-and-deriavative-options',
    overview: {
      problem: 'Order type and options leverage can hide risks that a portfolio balance alone won’t show.',
      work: 'I built a trading simulator to compare execution, options exposure, and settlement designs.',
      result: 'In simulation, limit orders reduced slippage but missed more fills. Options exposure could exceed what the cash invested suggested.',
      resultsAnchor: 'results-and-observations',
    },
  },
  displayzen: {
    name: 'DisplayZen',
    title: 'Product Monetisation & Growth Strategy',
    summary: 'A systematic product launch framework and an experiment in organic versus paid acquisition for educational products.',
    category: 'Product strategy',
    preview: '200+ reported pre-launch waitlist signups',
    imageAlt: 'White architectural structure against a teal sky in the original DisplayZen case study',
    source: 'https://arjunaravapalli.framer.website/work/product-monetisation-growth',
    overview: {
      problem: 'Could an educational product validate demand early and acquire customers organically?',
      work: 'I built a waitlist-led launch, set up attribution, and compared organic and paid acquisition.',
      result: 'The launch drew 200+ waitlist signups. The study reports a 5.5% waitlist-to-purchase rate and a 1.5% paid visitor-to-purchase rate.',
      resultsAnchor: 'quantitative-results-summary',
    },
  },
};
