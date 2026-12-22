import { athenaAccess, athenaRoot, athenaBusiness } from './athena';
import type { OsMediaKey } from './athena-os-media';

export const osArchitecture = `${athenaRoot}architecture/`;

export const osPricing = `${athenaRoot}pricing/`;
export const osResearch = `${athenaRoot}research/`;
export const accessStatus = 'Free and Pro are planned for individuals. Pricing and usage limits are still being finalised. Business enquiries are open now.';

export const osCopy = {
  hero: {
    category: 'The Autonomous AI Operating System',
    title: 'Intelligence, beyond instruction.',
    description: 'Give Athena a goal. It creates a team of specialist AI agents to research, build software and automate tasks. Review the results while Athena coordinates the work, helping you finish more projects with less manual effort.',
    primary: 'Try the planner',
    secondary: 'View Plans',
  },
  capabilities: {
    title: 'One operating system. Countless possibilities.',
    description: 'Plan a product, build an application, analyse business data or automate a weekly report. Explore the work Athena can coordinate and the deliverables you can review.',
  },
  workflow: {
    eyebrow: 'How Athena works',
    title: 'From a goal to work you can review.',
    objective: 'Build an application, develop its brand identity, and prepare a launch campaign.',
    disclosure: 'Illustrative walkthrough · separate Athena OS captures',
  },
  founder: {
    eyebrow: 'The founder',
    title: ['Behind Athena.', 'A history of building.'],
    background: 'Arjun Ven built and commercialized digital products as founder of DisplayZen. He brings that experience to Athena, an operating system for coordinating real work with AI.',
    name: 'Arjun Ven',
    role: 'Founder & Creator, Athena',
  },
  access: {
    eyebrow: 'Pricing and access',
    title: 'Start with Athena. Scale with your ambition.',
    description: accessStatus,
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
    objective: 'Build a client portal with account settings.', copy: 'Take an application from planning and design through development, testing, and review.',
    media: 'engineering', status: 'Engineering workspace available',
    output: 'Proposed code, tests, and documentation.',
    boundary: 'Execution requires an approved repository and trusted runner. Deployment depends on your setup.' },
  { id: 'marketing', label: 'Marketing & advertising', title: 'From an audience to an entire campaign.',
    objective: 'Prepare a launch campaign for a software product.', copy: 'Research your audience, plan a campaign, and draft advertising assets.',
    media: 'marketing', status: 'Illustrative example · templates in development',
    output: 'Audience segments, draft ads, and a measurement plan.',
    boundary: 'Publishing, outreach, and ad spend need separate approval and configured integrations.' },
  { id: 'brand', label: 'Branding & creative work', title: 'Give an idea its identity.',
    objective: 'Create a brand for a new product.', copy: 'Define what makes the brand distinct and how it should speak, look, and launch.',
    media: 'journey-deliver', status: 'Illustrative example',
    output: 'A brand brief, website copy, and launch plan.' },
  { id: 'investigate', label: 'Research & analytics', title: 'Turn evidence into a decision.',
    objective: 'Find where new users abandon onboarding.', copy: 'Compare evidence, test explanations, and turn findings into recommendations.',
    media: 'research', status: 'Research workflow example',
    output: 'A research brief with sources, findings, and next steps.',
    boundary: 'Requires authorized sources and tools. Findings need review.' },
  { id: 'operations', label: 'Business operations', title: 'Keep operational work moving.',
    objective: 'Prepare the weekly operating review.', copy: 'Bring sales figures, customer updates, and open tasks together using approved tools.',
    media: 'operations', status: 'Tasks and schedules workspace available',
    output: 'Reports, drafted communications, and a review queue.',
    boundary: 'Integrations need configured permissions.' },
  { id: 'automation', label: 'Computer & workflow automation', title: 'Put routine work on a schedule.',
    objective: 'Prepare a recurring report from approved files.', copy: 'Schedule repeatable tasks across supported applications and devices.',
    media: 'automation', status: 'Automation workspace available',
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
  { id: 'define', label: 'Define', detail: 'Set the goal, scope, and acceptance criteria.', context: 'The intake form records the outcome, success metric, deadline, and budget.', media: 'journey-define' },
  { id: 'plan', label: 'Plan', detail: 'Identify dependencies and plan the work.', context: 'The strategy view lists proposed work and its current execution state.', media: 'journey-plan' },
  { id: 'assemble', label: 'Coordinate', detail: 'Assign research, engineering, design, and marketing.', context: 'The Workforce view shows the task queue and specialist matches.', media: 'journey-assemble' },
  { id: 'build', label: 'Execute', detail: 'Build the app and draft brand and campaign assets.', context: 'The engineering view shows delivery state and preview status from a separate test run.', media: 'journey-build' },
  { id: 'validate', label: 'Validate', detail: 'Review test evidence and approve release.', context: 'This verification task is awaiting assignment. Review and approval are separate steps.', media: 'journey-validate' },
  { id: 'deliver', label: 'Deliver', detail: 'Review the launch package and retain key decisions.', context: 'The artifact browser shows a launch package draft ready to inspect.', media: 'journey-deliver' },
];

export const plans = [
  {
    id: 'free', title: 'Free', type: 'Planned individual option',
    description: 'Explore Athena with a personal workspace and foundational agent workflows.',
    summary: 'For curious builders and individuals exploring AI-powered work.',
    example: 'Planned capabilities',
    steps: ['Personal objective planning and task breakdown', 'Foundational specialist workflows', 'Reviewable project outputs and task history'],
    cta: 'Ask about Free access', href: athenaAccess + '%20(Free)',
  },
  {
    id: 'pro', title: 'Pro', type: 'Planned individual option', primary: true,
    description: 'For professionals and builders who need more execution capacity and advanced workflows.',
    summary: 'For professionals and builders delivering complex projects and recurring work.',
    example: 'Planned capabilities',
    steps: ['Expanded specialist-agent execution and higher allowances', 'Multi-stage engineering, research and automation workflows', 'Persistent project context and more advanced integrations'],
    cta: 'Ask about Pro access', href: athenaAccess + '%20(Pro)',
  },
  {
    id: 'business-essentials', title: 'Athena Business', type: 'Business enquiries open',
    description: 'Custom AI systems, integrations, and deployments scoped around your organization.',
    summary: 'For organizations seeking tailored automation, software and private AI infrastructure.',
    example: 'Custom solutions',
    steps: ['Workflow assessment, audit and implementation', 'Private AI, custom integrations and enterprise software', 'Deployment, governance and ongoing support'],
    cta: 'Explore Athena Business', href: athenaBusiness,
  },
];

export const faq = [
  { question: 'What is Athena OS?', answer: 'An AI operating system for coordinating specialists and tools around a shared objective.' },
  { question: 'How is Athena different from conventional AI assistants?', answer: 'Athena coordinates specialists, tools, and shared context around a common objective. Each contribution follows the permissions and approval rules you set.' },
  { question: 'What kinds of work can Athena perform?', answer: 'Governed engineering and workflow coordination are implemented. Other examples depend on configured tools and permissions.' },
  { question: 'Does Athena use specialized AI agents?', answer: 'Yes. Roles work within their assigned scope and permissions.' },
  { question: 'How does Athena remember and adapt to my work?', answer: 'Approved project context and workflow feedback can inform later plans while leaving model weights unchanged.' },
  { question: 'Is my data private?', answer: 'External providers may receive authorized inputs. Processing and storage depend on the deployment.' },
  { question: 'Can Athena integrate with our software or build custom applications?', answer: 'Business Solutions can scope custom applications, industry tools, and integrations around your existing systems. Feasibility depends on available interfaces, permissions, and project requirements.' },
  { question: 'How do Athena OS plans and Business Solutions differ?', answer: 'Athena OS is the general-purpose platform. Free and Pro are planned individual options. Athena Business covers custom engineering, deployment, and support built on the same platform.' },
  { question: 'Can our business use privately hosted AI?', answer: 'Athena supports configured inference with supported open-weight models. Private deployment and any external provider routing are scoped around your workloads, infrastructure, and data requirements.' },
  { question: 'How are business solutions priced?', answer: 'Pricing is scoped to the engagement and may include discovery, one-time implementation, infrastructure, and ongoing support.' },
  { question: 'Does Athena require constant supervision?', answer: 'Permitted steps can proceed. Sensitive actions can require human approval.' },
  { question: 'How can I access Athena?', answer: 'Free and Pro are planned. You can ask about availability or discuss a custom deployment with sales.' },
] as const;
