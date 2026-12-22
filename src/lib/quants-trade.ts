import { productLink } from './product-links';
import { site } from './site';

export const qtRoot = productLink('/products/quants-trade/');
export const qtAccess = (plan?: 'Free' | 'Pro') =>
  `mailto:${site.email}?subject=${encodeURIComponent(`Quant's Trade ${plan ? plan + ' ' : ''}access inquiry`)}`;
export const qtHero = {
  description: 'Quant’s Trade is an AI-powered environment for building systematic trading strategies, testing them against data and reviewing portfolio risk before execution.',
  tagline: 'Strategy development, quantitative research and portfolio review',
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
  { question: 'What is Quant’s Trade?', answer: 'A workspace for market research, strategy development, testing, portfolio review and supported paper execution.' },
  { question: 'Do I need programming experience?', answer: 'You can start by choosing structured rules and reviewing an AI-assisted draft. Reviewing assumptions and risk still matters.' },
  { question: 'How does the Strategy Copilot work?', answer: 'With a configured AI provider, it can draft structured rules, explain assumptions and suggest revisions for review. The quantitative engine evaluates the rules.' },
  { question: 'Can I create my own trading algorithms?', answer: 'Yes. Strategy Lab supports custom entry and exit rules, sizing and versioned experiments using supported inputs and indicators.' },
  { question: 'What research tools are available?', answer: 'Market screening, research workspaces, historical backtesting, cost and parameter sensitivity, walk-forward evaluation and Monte Carlo stress tests.' },
  { question: 'How does backtesting work?', answer: 'The engine replays a defined strategy on historical inputs using specified timing, costs and execution assumptions. Review the data and test settings alongside the results.' },
  { question: 'What is Monte Carlo simulation?', answer: 'It repeats a model under varied inputs to estimate a range of outcomes. This page’s demo resamples synthetic returns to illustrate the method.' },
  { question: 'Can I connect a brokerage account?', answer: 'Moomoo integration requires a configured OpenD environment, a supported account and appropriate permissions.' },
  { question: 'Does Quant’s Trade support paper trading?', answer: 'Yes. Internal paper workflows are implemented. Broker-connected paper mode requires compatible account configuration.' },
  { question: 'Is live trading available?', answer: 'Live trading is disabled. Broker acceptance and explicit activation are required before any live release.' },
  { question: 'Does Quant’s Trade give financial advice?', answer: 'The platform provides research and testing tools. You are responsible for investment decisions.' },
  { question: 'How are broker credentials protected?', answer: 'The reviewed broker credential store uses encryption. Account data is owner-scoped, and deployment and broker configuration determine access.' },
  { question: 'Can I access Quant’s Trade for free?', answer: 'Free and Pro are planned. Public registration, pricing and usage limits are pending. The website demos are open to explore.' },
  { question: 'How do I request access?', answer: 'Use the enquiry link above and tell us what you want to research, build or test.' },
];
