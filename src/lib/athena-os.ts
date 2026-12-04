import { athenaAccess, athenaRoot, athenaSales } from './athena';
import type { OsMediaKey } from './athena-os-media';

export const osArchitecture = `${athenaRoot}architecture/`;

export const osCopy = {
  hero: {
    category: 'The Autonomous AI Operating System',
    title: 'Intelligence, beyond instruction.',
    description: 'Your own adaptive AI operating system for building software, creating brands, preparing campaigns, researching questions, and automating work. Specialized agents work within the permissions you set.',
    primary: 'Explore Athena',
    secondary: 'See How It Works',
  },
  capabilities: {
    eyebrow: 'Possibilities / Athena OS',
    title: 'One operating system. Countless possibilities.',
    description: 'Build software. Create brands. Run campaigns. Conduct research. Automate work.',
  },
  memory: {
    eyebrow: 'Persistent intelligence',
    title: 'An intelligence that grows with your work.',
    description: 'Carry approved decisions into the next objective and spend less time repeating context.',
    mechanism: 'Retention and access rules still apply. Model weights stay unchanged.',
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
    description: 'A shared brief keeps handoffs connected. Sensitive actions remain subject to approval.',
  },
  founder: {
    eyebrow: 'Behind Athena',
    title: 'Built by experience. Driven by ambition.',
    background: 'Arjun Ven founded DisplayZen and built and commercialized its digital products. He’s now building Athena to help people and businesses accomplish more with AI.',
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
  copy: string;
  media: OsMediaKey;
  status: string;
  boundary?: string;
  output: string;
};

export const capabilities: OsView[] = [
  { id: 'software', label: 'Software engineering', title: 'Build software from an idea.',
    copy: 'Plan, build, and test with specialist engineering agents.',
    media: 'engineering', status: 'Implemented workspace · conditional execution',
    output: 'Proposed code, tests, and documentation.',
    boundary: 'Requires an approved repository and trusted runner. Deployment depends on available tools and policy.' },
  { id: 'marketing', label: 'Marketing & advertising', title: 'From an audience to an entire campaign.',
    copy: 'Research audiences, develop creative, and plan distribution.',
    media: 'workflows', status: 'Illustrative use case · bounded templates in development',
    output: 'Audience segments, draft ads, and a measurement plan.',
    boundary: 'Publishing, outreach, and ad spend require separate authorization and approved integrations.' },
  { id: 'brand', label: 'Brand development', title: 'Give an idea its identity.',
    copy: 'Bring positioning, messaging, and visual direction into one brief.',
    media: 'objectives', status: 'Illustrative use case',
    output: 'Positioning, identity direction, website copy, and a launch plan.' },
  { id: 'investigate', label: 'Research & analytics', title: 'Turn evidence into a decision.',
    copy: 'Investigate questions, compare scenarios, and keep sources attached to findings.',
    media: 'conversation', status: 'Implemented workspace · illustrative research workflow',
    output: 'A source register, scenario comparison, and reviewable recommendations.',
    boundary: 'Research and computation depend on authorized sources and tools. Findings need review.' },
  { id: 'operations', label: 'Business operations', title: 'Keep operational work moving.',
    copy: 'Coordinate sales, reporting, and customer workflows within approved company scopes.',
    media: 'workflows', status: 'Implemented workspace · integrations conditional',
    output: 'Reports, drafted communications, and a review queue.',
    boundary: 'Integrations need configured access and scoped permissions.' },
  { id: 'automation', label: 'Computer & workflow automation', title: 'Put routine work on a schedule.',
    copy: 'Work with supported applications, files, and scheduled workflows.',
    media: 'automation', status: 'Implemented workspace · connected actions conditional',
    output: 'Organized files, reviewable reports, and run history.',
    boundary: 'Actions depend on registered devices, compatible tools, and approval rules.' },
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
  { id: 'plan', label: 'Planning', detail: 'Map requirements and dependencies.', context: 'Research brief and execution plan', media: 'journey-plan' },
  { id: 'assemble', label: 'Intelligence', detail: 'Assign specialists to the brief.', context: 'Research, engineering, design, marketing', media: 'journey-assemble' },
  { id: 'build', label: 'Execution', detail: 'Develop drafts with approved tools.', context: 'Proposed code, brand work, campaign drafts', media: 'journey-build' },
  { id: 'validate', label: 'Validation', detail: 'Test, refine, and seek approval.', context: 'Review evidence and approval checkpoints', media: 'journey-validate' },
  { id: 'deliver', label: 'Delivery', detail: 'Hand over work and retain permitted context.', context: 'Reviewable package and retained decisions', media: 'journey-deliver' },
];

export const plans = [
  { id: 'free', title: 'Free', type: 'Planned · individual', description: 'Get started with personal projects and limited agent access. Usage and hosting options are pending.', cta: 'Request Access', href: athenaAccess },
  { id: 'pro', title: 'Pro', type: 'Planned · individual', description: 'Larger personal workflows and more capacity. Pricing, limits, and hosting options are pending.', cta: 'Request Access', href: athenaAccess, primary: true },
  { id: 'business-essentials', title: 'Business Essentials', type: 'Custom engagement · sales enquiry', description: 'Tailor agents, integrations, governance, and support. Discuss private or hybrid deployment with sales.', cta: 'Contact Sales', href: athenaSales },
];

export const faq = [
  { question: 'What is Athena OS?', answer: 'An AI operating system that coordinates specialists, tools, and project context around an objective.' },
  { question: 'How is Athena different from conventional AI assistants?', answer: 'Athena works toward an objective across several steps, with scoped tools and approval points.' },
  { question: 'What kinds of work can Athena perform?', answer: 'Governed engineering and workflow coordination are implemented. Other examples depend on configured tools and permissions.' },
  { question: 'Does Athena use specialized AI agents?', answer: 'Yes. Roles work within their assigned scope and permissions.' },
  { question: 'How does Athena remember and adapt to my work?', answer: 'Scoped context and workflow feedback inform later plans. Model weights stay unchanged.' },
  { question: 'Is my data private?', answer: 'External providers may receive authorized inputs. Processing and storage depend on the deployment.' },
  { question: 'Can Athena work with my existing applications and tools?', answer: 'Supported integrations need configuration and authorization in your environment. Availability varies with the application, device, and workspace.' },
  { question: 'What’s the difference between Free, Pro, and Business Essentials?', answer: 'Free and Pro are planned individual tiers. Business Essentials is a custom implementation with organization-specific deployment and support.' },
  { question: 'Does Athena require constant supervision?', answer: 'Permitted steps can proceed. Sensitive actions may require approval, and important outputs need review.' },
  { question: 'How can I access Athena?', answer: 'Request individual access or contact sales for a business deployment.' },
] as const;
