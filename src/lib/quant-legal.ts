import { qtRoot } from './quants-trade';

export const showQuantLegalDrafts = import.meta.env.DEV || import.meta.env.QUANT_LEGAL_PREVIEW === "true";

export const quantLegalPages = [
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    summary: 'How Quant’s Trade handles account, financial and brokerage information.',
    sections: [
      ['Scope and contact', 'This policy describes the Quant’s Trade product and its public website, operated under the Arjun Ven brand. Questions, privacy requests and suspected security incidents may be raised at hello@arjunven.com. The identity and contact details of the legal service provider must be confirmed before commercial access.'],
      ['Information collected', 'Depending on the features you use, the application can collect account and authentication information, contact information, strategy rules and versions, research inputs, portfolio holdings, account balances, order proposals, execution and reconciliation records, user preferences, AI requests, usage information and security logs. Connecting a broker may require account identifiers and connection credentials.'],
      ['How information is used', 'Information supports authentication, research and calculations, portfolio synchronization, authorized order workflows, support, troubleshooting, security, prevention of misuse and compliance with applicable law. We use information necessary for the selected feature and its associated controls. Marketing communications require an appropriate basis and may be unsubscribed from.'],
      ['Third-party services and AI', 'Brokerage, market-data, hosting and AI providers may receive information necessary to perform the requested service. A configured AI provider may process prompts and relevant strategy or portfolio context under its applicable terms. Avoid entering credentials or unnecessary personal information in AI prompts. Broker orders and accounts remain subject to the broker’s own privacy practices and terms.'],
      ['Protection and retention', 'The application incorporates encrypted storage for broker secrets, access controls, secure authentication cookies in production and audit logging. These measures reduce risk, but no security system can guarantee complete protection. Information should be retained only while needed for the service, security, dispute resolution or applicable legal duties. Some transaction or security records may require retention after account closure.'],
      ['Access, correction and other requests', 'Contact hello@arjunven.com to request access, correction, withdrawal of consent or deletion where applicable. Requests are subject to identity verification, legal obligations and applicable exceptions. Disconnecting a broker does not itself delete historic records or cancel existing broker orders. International processing and transfers are subject to applicable data-protection requirements.'],
      ['Public website', 'The public website uses sample data for its interactive demonstrations. Its newsletter and website analytics are described in the Arjun Ven website privacy policy. The demonstrations do not connect to a visitor’s brokerage account.'],
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of Service',
    summary: 'The conditions for using the research environment and supported trading workflows.',
    sections: [
      ['Eligibility and account responsibility', 'Users must have legal capacity, provide accurate information and comply with applicable laws and broker agreements. Access may depend on location, account eligibility, product availability and regulatory requirements. You are responsible for safeguarding credentials, reviewing account activity and promptly reporting suspected unauthorized access.'],
      ['Scope of the service', 'Quant’s Trade provides quantitative research, strategy development, testing, portfolio review and supported trading workflows. Market data and analytical outputs may be delayed, incomplete or inaccurate. Availability can depend on configured data providers, broker approvals, permissions, integrations and release status. Live execution is subject to separate activation and availability.'],
      ['Your trading decisions', 'You are responsible for evaluating the strategies, inputs, costs, order sizes, risk limits and automation settings you authorize. Research results and AI outputs require independent review before use. You must monitor authorized strategies and reconcile actual positions and orders with your broker.'],
      ['Acceptable use and third parties', 'You must comply with applicable market conduct laws, data licences, broker restrictions and platform security requirements. Do not interfere with the service, submit unauthorized orders, misuse credentials or access another user’s information. Third-party services are governed by their own terms and may impose separate fees, limits and restrictions.'],
      ['Subscriptions and service availability', 'Free and Pro plans are proposed. Pricing, permitted usage, renewal, cancellation and refund conditions must be presented before a subscription is purchased. Features may change, become unavailable or require additional approvals. Users should maintain independent access to their brokerage accounts.'],
      ['Risk and limitation of liability', 'Trading can result in substantial financial loss. To the extent permitted by applicable law, Quant’s Trade limits responsibility for losses arising from authorized trading decisions, strategy performance, market movements, third-party outages or inaccurate or delayed market information. Any contractual exclusions or liability limitations are subject to applicable law, including duties and remedies that cannot lawfully be excluded. Nothing in these terms removes liability where exclusion is prohibited.'],
      ['Suspension, termination and changes', 'Access may be restricted where required for security, abuse prevention, regulatory reasons or service integrity. Closing access does not automatically close brokerage positions or cancel accepted orders. Material changes should be communicated, and acceptance obtained where required. Contact hello@arjunven.com with questions or disputes.'],
    ],
  },
  {
    slug: 'risk',
    title: 'Trading Risk Disclosure',
    summary: 'Understand the potential losses and operational risks of quantitative and automated trading.',
    sections: [
      ['Capital at risk', 'Trading securities, derivatives and other financial instruments can result in the loss of some or all invested capital. Leverage, margin and short positions can amplify losses and may create losses exceeding initial capital. Consider your financial circumstances, market knowledge and capacity to bear loss before trading.'],
      ['Research and model limitations', 'Backtests, walk-forward tests, simulations and paper trades depend on their inputs and assumptions. Historical results and hypothetical results do not reliably predict future performance. Overfitting, incomplete data, changes in market conditions, liquidity limitations and costs can materially affect results. AI-generated suggestions may be incorrect or unsuitable.'],
      ['Market and execution risk', 'Prices can move before orders are accepted or executed. Slippage, gaps, partial fills, rejected orders, trading halts, fees and changing exchange or broker rules may cause actual outcomes to differ from expected outcomes. Stop orders and portfolio limits cannot guarantee a particular exit price or a maximum loss.'],
      ['Technology and automation risk', 'Connectivity interruptions, software defects, inaccurate data, delayed updates, configuration mistakes and broker outages can prevent or alter execution. Automated strategies can act repeatedly or rapidly within their configured permissions. Keep independent broker access and regularly inspect orders, fills and exposure.'],
      ['Before you trade', 'Test strategies with realistic assumptions, review the broker’s own risk disclosures, use appropriate limits, and understand how to suspend automation. Seek qualified professional advice when necessary. Only use capital you can afford to lose.'],
    ],
  },
  {
    slug: 'automated-trading',
    title: 'Automated Trading Agreement',
    summary: 'Authorization, monitoring and stopping conditions for supported automated execution.',
    sections: [
      ['Separate activation', 'This agreement describes the intended requirements for supported live automated trading. Live execution requires release approval, broker eligibility and explicit activation. Acceptance of general website terms does not itself authorize any order or enable automated execution.'],
      ['Scope of authorization', 'Before activation, the user must explicitly review the connected account, strategy version, permitted instruments, order types, position sizing, capital limits, duration and relevant execution settings. Automation may submit orders matching that authorization without a fresh manual action for each order, subject to the product’s configured controls and broker acceptance.'],
      ['User oversight and risk controls', 'The user must understand the strategy, monitor orders and balances, keep credentials secure, and verify actual broker activity. Approval gates, risk checks and emergency controls may reduce risk, but they cannot guarantee execution, prevent every error or cap all losses.'],
      ['Pausing, revocation and open orders', 'Use the platform’s available stop controls and revoke the relevant brokerage permissions when necessary. Pausing new orders does not necessarily cancel orders already submitted, liquidate positions or prevent broker-side activity. Verify the status directly with the broker, especially after outages.'],
      ['Errors and unresolved orders', 'A delayed or missing response may leave an order’s status uncertain. Inspect the broker’s order and fill records before retrying, changing a strategy or submitting a replacement order. Report suspected unauthorized or erroneous activity promptly using the broker’s support and platform contact channels.'],
      ['Acceptance and responsibility', 'An explicit, recorded acknowledgment of the applicable agreement, risk disclosure and activation scope should be required before live automation is enabled. Material changes to permissions or strategy deployment should require review and renewed authorization as applicable. Applicable law governs the allocation of responsibility for losses and failures.'],
    ],
  },
  {
    slug: 'financial-disclaimer',
    title: 'Financial Advice Disclaimer',
    summary: 'The scope of the platform’s information, tools and AI-assisted research.',
    sections: [
      ['Research and technology tools', 'Quant’s Trade offers quantitative models, strategy development, research and portfolio tools. Public content and example results are provided for general information and illustration. Model outputs, scores and example strategies should not be treated as a guarantee or a recommendation to buy, sell or hold any instrument.'],
      ['Independent assessment', 'AI assistance and quantitative analysis can be inaccurate, incomplete or unsuitable for a particular user. Consider your own investment objectives, financial circumstances and experience, and seek advice from an appropriately qualified professional where needed. No outcome or investment return is guaranteed.'],
      ['Regulatory and availability conditions', 'Availability of personalized advice, allocation services or automated execution depends on the activity performed, jurisdiction, regulatory requirements, account permissions and product release status. This disclaimer does not determine whether an activity is regulated or remove any applicable licensing or conduct obligations.'],
      ['Further information', 'Review the Trading Risk Disclosure and applicable broker terms before using any supported trading feature. Direct product questions to hello@arjunven.com.'],
    ],
  },
] as const;

export const quantLegalLinks = quantLegalPages.map(({ slug, title }) => ({
  label: title,
  href: qtRoot + slug + '/',
}));
