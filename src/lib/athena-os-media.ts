type ImageCapture = {
  kind: 'image';
  src: string;
  width: number;
  height: number;
  mobile?: { src: string; width: number; height: number };
};

type VideoCapture = {
  kind: 'video';
  src: string;
  poster: string;
  captions: string;
  width: number;
  height: number;
};

export type CaptureSlot = {
  title: string;
  alt: string;
  caption?: string;
  ratio?: `${number}/${number}`;
  asset?: ImageCapture | VideoCapture;
};

const root = '/images/athena/os/';
const image = (name: string, width: number, height: number) => ({
  src: root + name + '.webp', width, height,
});
const capture = (name: string, mobile?: ImageCapture['mobile']): ImageCapture => ({
  kind: 'image', ...image(name, 1006, 489), mobile,
});

const interfaceCaptures = {
  command: {
    title: 'Athena Command Center',
    alt: 'Athena Command Center sidebar, workspace overview and status panels',
    asset: {
      kind: 'image', src: root + 'command.webp', width: 1280, height: 590,
      mobile: image('command-focus', 998, 467),
    },
  },
  agents: { title: 'Athena Workforce', alt: 'Athena Workforce with its role and task coordination controls', asset: capture('agents') },
  engineering: { title: 'Engineering Control Center', alt: 'Engineering workspace with brief and project controls', asset: capture('engineering', image('engineering-focus', 844, 421)) },
  workflows: { title: 'Workflows', alt: 'Workflow workspace with run status and scheduling surfaces', asset: capture('workflows') },
  objectives: { title: 'Objectives', alt: 'Objective portfolio and the create objective control', asset: capture('objectives') },
  conversation: { title: 'Conversation Center', alt: 'Conversation Center with its conversation and planning controls', asset: capture('conversation') },
  portfolio: { title: 'Portfolio', alt: 'Portfolio workspace with company scope and status filters', asset: capture('portfolio') },
  automation: { title: 'Automation', alt: 'Task Center with schedules and monitoring controls', asset: capture('automation', image('automation-focus', 844, 417)) },
  memory: { title: 'Memory Studio', alt: 'Memory Studio search, cognitive explorer and review surfaces', asset: capture('memory', image('memory-focus', 833, 416)) },
  companies: { title: 'Companies', alt: 'Actual company workspace with organization and setup controls', asset: capture('company-workspace') },
  security: { title: 'Security', alt: 'Security overview with readiness and policy navigation', asset: capture('security') },
  approvals: { title: 'Approvals', alt: 'Approval queue for inspecting proposed actions and decisions', asset: capture('approvals') },
  ai: { title: 'AI Runtime Studio', alt: 'AI Runtime Studio with provider and routing settings', asset: capture('ai', image('ai-focus', 845, 429)) },
} satisfies Record<string, CaptureSlot>;

export const osMedia = {
  ...interfaceCaptures,
  'flagship-recording': {
    title: 'Athena OS · Objective walkthrough',
    alt: 'Recorded Athena OS workflow from an authorized demonstration',
    ratio: '16/9',
  },
  'journey-define': interfaceCaptures.objectives,
  'journey-plan': interfaceCaptures.workflows,
  'journey-assemble': interfaceCaptures.agents,
  'journey-build': interfaceCaptures.engineering,
  'journey-validate': interfaceCaptures.approvals,
  'journey-deliver': interfaceCaptures.memory,
} satisfies Record<string, CaptureSlot>;

export type OsMediaKey = keyof typeof osMedia;
