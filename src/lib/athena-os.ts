import { athenaAccess, athenaRoot, athenaSales } from './athena';
import type { OsMediaKey } from './athena-os-media';

export const osArchitecture = `${athenaRoot}architecture/`;

export const osCopy = {
  hero: {
    category: 'The Autonomous AI Operating System',
    title: 'Intelligence, beyond instruction.',
    description: 'A private, adaptive AI operating system that coordinates agents, tools, and project context within your permissions.',
    primary: 'Explore Athena',
    secondary: 'See How It Works',
  },
  capabilities: {
    title: 'One operating system. Countless possibilities.',
    description: 'Build software. Create brands. Run campaigns. Conduct research. Automate work.',
  },
  memory: {
    eyebrow: 'Persistent intelligence',
    title: 'An intelligence that grows with your work.',
    description: 'Reuse approved context in later work.',
    mechanism: 'Memory uses scoped access. Model weights stay unchanged.',
  },
  workflow: {
    eyebrow: 'How Athena works',
    title: 'See what Athena can accomplish.',
    description: 'One objective. Specialized intelligence. Meaningful execution.',
    objective: 'Build an application, develop its brand identity, and prepare a launch campaign.',
    disclosure: 'Illustrative workflow · genuine Athena OS screens · no live execution',
  },
  agents: {
    eyebrow: 'Multi-agent intelligence',
    title: 'An entire team of intelligence. Working as one.',
    description: 'One launch brief connects every handoff.',
  },
  founder: {
    eyebrow: 'Behind Athena',
    title: 'Built by experience. Driven by ambition.',
    background: 'Athena was created by Arjun Ven, founder of DisplayZen, with a track record of building and commercializing digital products.',
    outlook: 'Now, he’s developing an autonomous AI operating system designed to expand what individuals and businesses can accomplish.',
    name: 'Arjun Ven',
    role: 'Founder & Creator, Athena',
  },
  access: {
    eyebrow: 'Pricing and access',
    title: 'A place to start. Room to grow.',
  },
  closing: {
    title: 'Start with what you want to accomplish.',
    primary: 'Explore Athena',
    secondary: 'Business Solutions',
  },
} as const;

export type OsView = {
  id: string;
  label: string;
  title: string;
  objective: string;
  copy: string;
  media: OsMediaKey;
  status: string;
  boundary?: string;
  output: string;
};

export const capabilities: OsView[] = [
  { id: 'software', label: 'Software engineering', title: 'Build software from an idea.',
    objective: 'Build a client portal with account settings.', copy: 'Scope repository work, assign engineering roles, and validate changes.',
    media: 'engineering', status: 'Implemented workspace · conditional execution',
    output: 'Proposed code, tests, and documentation.',
    boundary: 'Requires an approved repository and trusted runner. Deployment is conditional.' },
  { id: 'marketing', label: 'Marketing & advertising', title: 'From an audience to an entire campaign.',
    objective: 'Prepare a launch campaign for a software product.', copy: 'Coordinate audience research, creative drafts, and distribution planning.',
    media: 'workflows', status: 'Illustrative use case · bounded templates in development',
    output: 'Audience segments, draft ads, and a measurement plan.',
    boundary: 'Publishing, outreach, and ad spend need separate approval and configured integrations.' },
  { id: 'brand', label: 'Branding & creative work', title: 'Give an idea its identity.',
    objective: 'Give a new product a clear identity.', copy: 'Connect positioning, messaging, and visual direction in one brief.',
    media: 'objectives', status: 'Illustrative use case',
    output: 'Positioning, identity direction, website copy, and a launch plan.' },
  { id: 'investigate', label: 'Research & analytics', title: 'Turn evidence into a decision.',
    objective: 'Find where new users abandon onboarding.', copy: 'Review evidence and compare explanations with authorized sources.',
    media: 'conversation', status: 'Implemented workspace · illustrative research workflow',
    output: 'A source register, scenario comparison, and reviewable recommendations.',
    boundary: 'Research needs authorized sources and tools. Findings need review.' },
  { id: 'operations', label: 'Business operations', title: 'Keep operational work moving.',
    objective: 'Prepare the weekly operating review.', copy: 'Coordinate sales, reporting, and customer work in company scope.',
    media: 'companies', status: 'Implemented workspace · integrations conditional',
    output: 'Reports, drafted communications, and a review queue.',
    boundary: 'Integrations need configured permissions.' },
  { id: 'automation', label: 'Computer & workflow automation', title: 'Put routine work on a schedule.',
    objective: 'Prepare a recurring report from approved files.', copy: 'Schedule supported work across registered applications and devices.',
    media: 'automation', status: 'Implemented workspace · connected actions conditional',
    output: 'Organized files, reviewable reports, and run history.',
    boundary: 'Requires registered devices, supported tools, and approval.' },
];

type DemoStep = {
  id: string;
  label: string;
  detail: string;
  context: string;
  media: OsMediaKey;
};

export const workflowViews: readonly DemoStep[] = [
  { id: 'define', label: 'Objective', detail: 'Set the outcome and constraints.', context: 'Scope and acceptance criteria', media: 'journey-define' },
  { id: 'plan', label: 'Plan', detail: 'Map the application, brand, and launch requirements.', context: 'Research brief and execution plan', media: 'journey-plan' },
  { id: 'assemble', label: 'Assemble', detail: 'Assign each part of the launch to specialists.', context: 'Research, engineering, design, and marketing roles', media: 'journey-assemble' },
  { id: 'build', label: 'Execute', detail: 'Build and draft with approved tools.', context: 'Application code, brand direction, and campaign drafts', media: 'journey-build' },
  { id: 'validate', label: 'Validate', detail: 'Review tests and require approval before release.', context: 'Test evidence and approval checkpoints', media: 'journey-validate' },
  { id: 'deliver', label: 'Deliver', detail: 'Bring the work together for review.', context: 'Launch package and decisions approved for retention', media: 'journey-deliver' },
];

export const plans = [
  { id: 'free', title: 'Free', type: 'Planned · individual', description: 'Get started with personal projects and limited agent access. Usage and hosting options are pending.', cta: 'Request Access', href: athenaAccess },
  { id: 'pro', title: 'Pro', type: 'Planned · individual', description: 'Larger personal workflows and more capacity. Pricing, limits, and hosting options are pending.', cta: 'Request Access', href: athenaAccess, primary: true },
  { id: 'business-essentials', title: 'Business Essentials', type: 'Custom engagement · sales enquiry', description: 'Tailor agents, integrations, governance, and support. Discuss private or hybrid deployment with sales.', cta: 'Contact Sales', href: athenaSales },
];

export const faq = [
  { question: 'What is Athena OS?', answer: 'An AI operating system for coordinating specialists and tools around a shared objective.' },
  { question: 'How is Athena different from conventional AI assistants?', answer: 'Athena works toward an objective across several steps, with scoped tools and approval points.' },
  { question: 'What kinds of work can Athena perform?', answer: 'Governed engineering and workflow coordination are implemented. Other examples depend on configured tools and permissions.' },
  { question: 'Does Athena use specialized AI agents?', answer: 'Yes. Roles work within their assigned scope and permissions.' },
  { question: 'How does Athena remember and adapt to my work?', answer: 'Scoped context and workflow feedback inform later plans. Model weights stay unchanged.' },
  { question: 'Is my data private?', answer: 'External providers may receive authorized inputs. Processing and storage depend on the deployment.' },
  { question: 'Can Athena work with my existing applications and tools?', answer: 'Supported integrations need configuration and authorization in your environment. Availability varies with the application, device, and workspace.' },
  { question: 'What’s the difference between Free, Pro, and Business Essentials?', answer: 'Free and Pro are planned individual tiers. Business Essentials is a custom implementation with organization-specific deployment and support.' },
  { question: 'Does Athena require constant supervision?', answer: 'Permitted steps can proceed. Sensitive actions can require human approval.' },
  { question: 'How can I access Athena?', answer: 'Request individual access or contact sales for a business deployment.' },
] as const;
