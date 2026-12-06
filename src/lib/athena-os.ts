import { athenaRoot } from './athena';
import type { OsMediaKey } from './athena-os-media';

export const osArchitecture = `${athenaRoot}architecture/`;

export const osCopy = {
  hero: {
    category: 'The Autonomous AI Operating System',
    title: 'Intelligence, beyond instruction.',
    description: 'An autonomous AI operating system that brings intelligence, memory, and execution together. Athena coordinates complex objectives and adapts to how individuals and organizations work, within the controls they set.',
    primary: 'Explore Athena',
    secondary: 'View Plans',
  },
  capabilities: {
    title: 'One operating system. Countless possibilities.',
    description: 'One workspace brings together the capabilities each objective needs.',
  },
  memory: {
    eyebrow: 'Adaptive intelligence',
    title: 'Intelligence that learns how to work better.',
    description: 'Athena is designed to learn from outcomes, refine how its agents work, and develop more capable specialized models over time.',
    experience: 'Retain relevant decisions, task outcomes, and user corrections so the next task can build on what worked.',
    optimization: 'Compare results with success criteria. Use the evidence to revise specialist assignments, plans, and reusable skills within approved limits.',
    evolution: 'AthenaCoder’s research roadmap covers dataset review, fine-tuning, benchmarks, and versioned releases. Automated model-weight updates are unverified.',
  },
  workflow: {
    eyebrow: 'How Athena works',
    title: 'See what Athena can accomplish.',
    objective: 'Build an application, develop its brand identity, and prepare a launch campaign.',
    disclosure: 'Illustrative walkthrough · separate Athena OS captures',
  },
  agents: {
    eyebrow: 'Multi-agent intelligence',
    title: 'The right intelligence. Working as one.',
    description: 'Athena matches specialists to the work, coordinates their responsibilities, and keeps each contribution within the permissions and resources available.',
    specialties: ['Research', 'Engineering', 'Analytics', 'Creative work', 'Operations', 'Validation'],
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
    title: 'A place to start. Room to grow.',
    description: 'Free and Pro are individual plans. Business Essentials is tailored to your organization.',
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
    media: 'branding', status: 'Illustrative example',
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
  { id: 'free', title: 'Free', type: 'Individual', summary: 'Explore Athena.', description: 'For individuals exploring Athena through personal projects and core workflows.', cta: 'Contact', href: '#contact' },
  { id: 'pro', title: 'Pro', type: 'Individual', summary: 'Take on larger personal projects.', description: 'Intended for more substantial personal workflows, with expanded capacity. Plan details are available on request.', cta: 'Contact', href: '#contact', primary: true },
  { id: 'business-essentials', title: 'Business Essentials', type: 'Custom commercial engagement', summary: 'Built around your organization.', description: 'Custom AI systems, integrations, infrastructure, and intelligent workflows engineered around your organization.', cta: 'Explore Business Solutions', href: '#business-solutions' },
];

export const faq = [
  { question: 'What is Athena OS?', answer: 'An AI operating system for coordinating specialists and tools around a shared objective.' },
  { question: 'How is Athena different from conventional AI assistants?', answer: 'Athena coordinates specialists, tools, and shared context around a common objective. Each contribution follows the permissions and approval rules you set.' },
  { question: 'What kinds of work can Athena perform?', answer: 'Governed engineering and workflow coordination are implemented. Other examples depend on configured tools and permissions.' },
  { question: 'Does Athena use specialized AI agents?', answer: 'Yes. Roles work within their assigned scope and permissions.' },
  { question: 'How does Athena remember and adapt to my work?', answer: 'Approved project context and workflow feedback can inform later plans while leaving model weights unchanged.' },
  { question: 'Is my data private?', answer: 'External providers may receive authorized inputs. Processing and storage depend on the deployment.' },
  { question: 'Can Athena integrate with our software or build custom applications?', answer: 'Business Solutions can scope custom applications, industry tools, and integrations around your existing systems. Feasibility depends on available interfaces, permissions, and project requirements.' },
  { question: 'How do Athena OS plans and Business Solutions differ?', answer: 'Athena OS is the general-purpose platform. Free and Pro are individual plans. Business Essentials covers custom engineering, deployment, and support built on the same platform.' },
  { question: 'Can our business use privately hosted AI?', answer: 'Athena supports configured inference with supported open-weight models. Private deployment and any external provider routing are scoped around your workloads, infrastructure, and data requirements.' },
  { question: 'How are business solutions priced?', answer: 'Pricing is scoped to the engagement and may include discovery, one-time implementation, infrastructure, and ongoing support.' },
  { question: 'Does Athena require constant supervision?', answer: 'Permitted steps can proceed. Sensitive actions can require human approval.' },
  { question: 'How can I access Athena?', answer: 'Contact us about individual plans or talk to sales about a business deployment.' },
] as const;
