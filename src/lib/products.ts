export interface Product {
  slug: string;
  name: string;
  title: string;
  category: string;
  description: string[];
  labels: string[];
  features: { title: string; text: string }[];
  workflow: { title: string; text: string }[];
  related?: string[];
  access?: { href: string; label: string };
}

export const products: Product[] = [
  {
    slug: 'athena',
    related: ['research:athena-labs'],
    name: 'Athena OS',
    title: 'Coordinate complex work with AI specialists',
    category: 'Multi-agent AI operating system',
    description: [
      'A privacy-first AI operating system designed to transform complex objectives into autonomous execution.',
      'From conducting advanced research and developing complete applications to running multi-stage business campaigns, Athena creates and coordinates specialized teams of AI agents that can adapt, expand and improve how they work together. Helping individuals and businesses to accomplish more with less time, cost and effort.',
    ],
    labels: ['Individual plans planned', 'Business enquiries open'],
    features: [
      { title: 'Specialized agent teams', text: 'Athena is designed to make teams of specialized agents work toward a shared objective, from research and application development to multi-stage campaigns.' },
      { title: 'Coordination across stages', text: 'Agents can take on different parts of a larger objective. Athena coordinates work across stages and can adapt the team as the work changes.' },
      { title: 'Privacy and deployment', text: 'Athena is designed with privacy as a priority. Businesses can discuss deployment options, data handling, and access requirements for their use case.' },
    ],
    workflow: [
      { title: 'Define the objective', text: 'For a research project, start with a question, the desired deliverable, and the scope of the work.' },
      { title: 'Assemble the team', text: 'Split the work across specialized roles. In this example, one agent investigates the question and another organizes the findings.' },
      { title: 'Coordinate the work', text: 'Hand findings from one stage to the next, and expand or adapt the team as the objective evolves.' },
    ],
  },
  {
    slug: 'quants-trade',
    name: "Quant's Trade",
    title: 'From a trading idea to a testable strategy',
    category: 'Quantitative trading platform',
    description: [
      'An AI-assisted quantitative trading platform designed to make creating, testing, and automating your own trading algorithms accessible to everyone, without sacrificing the depth experienced traders need.',
      'Evaluate performance through advanced backtesting and Monte Carlo simulations. Connect a configured Moomoo account for account and portfolio sync, and explore paper/live trading workflows. Live execution requires broker approval and activation.',
    ],
    labels: ['Beginner Friendly', 'Advanced Quantitative Tools', 'Paper Trading'],
    features: [
      { title: 'Build rules in Strategy Lab', text: 'Define and version entry, exit, and risk rules. The AI Strategy Copilot can draft or explain rules and propose changes for review.' },
      { title: 'Backtest and stress-test', text: 'Test single-symbol or shared-capital strategies with configurable execution costs. Run walk-forward tests, parameter sweeps, or Monte Carlo trade-order simulations.' },
      { title: 'Review portfolio risk', text: 'Inspect exposures, drawdowns, and the assumptions that drive risk. Review proposed orders and check their fit with the portfolio.' },
      { title: 'Connect Moomoo', text: 'The documented Moomoo integration supports account and position sync, paper trading, and encrypted storage of broker credentials. Live execution is disabled pending broker acceptance and explicit activation.' },
    ],
    workflow: [
      { title: 'Define a strategy', text: 'In Strategy Lab, combine indicator conditions with entry, exit, and risk rules, then save a strategy version.' },
      { title: 'Review the evidence', text: 'Backtest the rules with explicit cost assumptions. Compare walk-forward performance and use Monte Carlo simulations to examine sensitivity to trade order.' },
      { title: 'Review and paper trade', text: 'Check portfolio fit, review a proposed order, and try the paper execution path with a configured broker account.' },
    ],
  },
];
