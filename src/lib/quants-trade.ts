import { site } from './site';

export const qtRoot = '/products/quants-trade/';
export const qtAccess = (plan?: 'Free' | 'Pro') =>
  `mailto:${site.email}?subject=${encodeURIComponent(`Quant's Trade ${plan ? plan + ' ' : ''}access inquiry`)}`;
export const qtHero = {
  title: 'From market insight to systematic execution.',
  description: 'Discover opportunities, build trading algorithms, evaluate them through rigorous quantitative testing, manage portfolio risk, and automate supported trading workflows—all within one intelligent platform.',
  tagline: 'Advanced quantitative finance. Without unnecessary complexity.',
};

export const qtMedia = {
  hero: { title: 'Portfolio workspace', src: '/images/quants-trade/portfolio-terminal.webp', width: 1358, height: 937, mobile: { src: '/images/quants-trade/portfolio-terminal-mobile.webp', width: 1050, height: 494 }, alt: 'Quant’s Trade Guided Trading Day portfolio workspace with navigation, sample paper portfolio exposure and a simulated value chart.' },
  scan: { title: 'Market scanner', src: '/images/quants-trade/market-scan.webp', width: 1050, height: 498, alt: 'Guided Trading Day market inspection and opportunity board.' },
  strategy: { title: 'Strategy Lab', src: '/images/quant-strategy.webp', width: 1040, height: 617, alt: 'Guided Trading Day Strategy Lab attribution with strategy comparisons and version history.' },
  risk: { title: 'Paper and approvals', src: '/images/quant-approval.webp', width: 1040, height: 790, alt: 'Guided Trading Day paper execution preview and approval queue with a suggested size reduction.' },
  playbook: { title: 'Decision playbook', src: '/images/quants-trade/decision-playbook.webp', width: 1050, height: 504, alt: 'Guided Trading Day sample evidence update and recorded decision.' },
} as const;

export const journey = [
  { title: 'Discover', text: 'Scan and rank opportunities.', href: '#platform' },
  { title: 'Research', text: 'Gather evidence for a hypothesis.', href: '#platform' },
  { title: 'Build', text: 'Turn the idea into rules.', href: '#strategy' },
  { title: 'Validate', text: 'Challenge the assumptions.', href: '#validation' },
  { title: 'Allocate', text: 'Check the fit across strategies.', href: '#matrix' },
  { title: 'Protect', text: 'Inspect the proposed risk.', href: '#risk' },
  { title: 'Execute', text: 'Start in paper mode.', href: '#execution' },
  { title: 'Learn', text: 'Keep evidence with the decision.', href: '#memory' },
];

export const examples = [
  { id: 'momentum', label: 'Momentum', prompt: 'Draft a momentum strategy using EMA trend signals, RSI confirmation, ATR-based exits and a maximum risk of 2% per trade.',
    rules: [['Trend', 'EMA(20) above EMA(50)'], ['Confirmation', 'RSI(14) above 55'], ['Exit', 'Initial stop at 2 × ATR(14) from entry'], ['Sizing', 'Example risk budget capped at 2% per trade']] },
  { id: 'pullback', label: 'Trend pullback', prompt: 'Draft a trend pullback strategy with an EMA filter, an RSI entry condition and an ATR-based stop.',
    rules: [['Trend', 'EMA(20) above EMA(50)'], ['Entry', 'RSI(14) below 35'], ['Exit', 'Initial stop at 2 × ATR(14) from entry'], ['Sizing', 'Example risk budget capped at 1% per trade']] },
] as const;

export const validationViews = [
  { id: 'backtest', label: 'Backtest', title: 'See the path, alongside a reference.',
    detail: 'Start both series at 100 and compound synthetic returns over 12 observations. The reference is synthetic too. This illustrates how to read an equity curve, not a result for the strategy above.' },
  { id: 'monte-carlo', label: 'Monte Carlo', title: 'Measure how losses can cluster.',
    detail: 'The product simulator ran 500 seeded stress paths on the same 12 synthetic trade returns. It shuffled trade order and varied fills and slippage. Bars count peak-to-trough drawdown by band.' },
  { id: 'walk-forward', label: 'Walk-Forward', title: 'Keep future data out of training.',
    detail: 'Select parameters on training data, check them on validation data, then evaluate on a later test block. This schematic uses disjoint test periods and reports no performance.' },
  { id: 'sensitivity', label: 'Sensitivity', title: 'Check what changes when costs rise.',
    detail: 'Compound the same synthetic returns after subtracting a fixed 0, 10, 25 or 50 basis points per trade. Higher costs reduce the ending index. This example holds signals and fills fixed.' },
] as const;

export const fixtureReturns = [2.4,-1.7,-2.8,1.3,3.8,-1.1,0.6,-2.3,1.2,2.1,-1.9,0.7];
export const referenceReturns = [0.6,-0.5,-1.1,0.2,0.8,-0.4,0.3,-1.2,0.8,0.5,-0.2,0.1];
export const drawdownBins = [0,66,260,145,29,0];
export const costAssumptions = [0,10,25,50];
export const equitySeries = (returns: readonly number[], perTradeBps = 0) => {
  const values = [100];
  for (const change of returns) values.push(values.at(-1)! * (1 + change / 100 - perTradeBps / 10_000));
  return values;
};

export const matrix = [
  { scope: 'Technology', trend: 'Momentum', range: 'Review', stress: 'Hold cash' },
  { scope: 'Defensive sectors', trend: 'Review', range: 'Mean reversion', stress: 'Review' },
  { scope: 'Broad market', trend: 'Breakout', range: 'Hold cash', stress: 'Hold cash' },
] as const;

export const faq = [
  { question: 'Does AI place trades from a prompt?', answer: 'AI can draft and explain strategies. Rules are interpreted by the quantitative engine, and orders are subject to configured permissions and risk checks.' },
  { question: 'Can I trade live through Moomoo?', answer: 'Live trading is disabled pending end-to-end broker acceptance and explicit activation. Paper workflows depend on the configured account and environment.' },
  { question: 'Are the example results real investment returns?', answer: 'The captures use the product’s demo data. The validation examples use synthetic inputs. They do not measure profitability or predict future returns.' },
  { question: 'Do the risk controls prevent losses?', answer: 'Risk controls can flag, reduce, or block proposed orders. Gaps, slippage, broker failures, and other conditions can still cause losses.' },
  { question: 'How do I get access?', answer: 'Request access to discuss availability. Free and Pro are intended plans. Pricing, limits, and inclusions are pending.' },
];
