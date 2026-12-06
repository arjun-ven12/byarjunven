type ImageSource = {
  src: string;
  srcset?: string;
  width: number;
  height: number;
};

export type ImageCapture = ImageSource & {
  kind: 'image';
  mobile?: ImageSource;
  full?: string;
};

export type VideoCapture = {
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

const captureUrl = (name: string, width: number) => `/images/athena/os/captures/${name}-${width}.webp`;

function responsive(name: string, width: number, height: number, smaller: number[]): ImageSource {
  return {
    src: captureUrl(name, width),
    srcset: [...smaller, width].map((size) => `${captureUrl(name, size)} ${size}w`).join(', '),
    width,
    height,
  };
}

export const osMedia = {
  command: {
    title: 'Athena Command Center',
    alt: 'Athena Command Center with a globe surrounded by department labels and a selected-node panel',
    caption: 'Desktop Command Center · Athena OS',
    asset: {
      kind: 'image', ...responsive('command', 1440, 985, [480, 960]),
      mobile: responsive('command-focus', 720, 480, [480]), full: captureUrl('command-full', 1920),
    },
  },
  workforce: {
    title: 'Athena Workforce',
    alt: 'Organization graph connecting the Executive department to the Chief of Staff, Executive Operations Lead and Planning Agent',
    caption: 'Athena Workforce · Organization graph',
    asset: {
      kind: 'image', ...responsive('workforce', 1600, 435, [640]),
      mobile: responsive('workforce-focus', 840, 357, [400]), full: captureUrl('workforce-full', 1920),
    },
  },
  engineering: {
    title: 'Engineering Control Center',
    alt: 'Engineering workspace with brief, project, repository and validation controls',
    asset: {
      kind: 'image', ...responsive('engineering', 950, 677, [480]),
      mobile: responsive('engineering-focus', 660, 410, [360]), full: captureUrl('engineering-full', 1360),
    },
  },
  marketing: {
    title: 'Campaign drafts',
    alt: 'Campaign drafts with package-ready and blocked states alongside a selected social draft',
    asset: {
      kind: 'image', ...responsive('campaign', 1140, 613, [480]),
      mobile: responsive('campaign-focus', 470, 614, [360]), full: captureUrl('campaign-full', 1920),
    },
  },
  branding: {
    title: 'Brand package setup · Android',
    alt: 'Android Business and Campaigns form with the Brand Package option selected',
    asset: { kind: 'image', ...responsive('branding', 850, 925, [420]), full: captureUrl('branding-full', 900) },
  },
  research: {
    title: 'Research workflows',
    alt: 'Workflow runs for research and evidence gathering, with work awaiting assignment',
    asset: {
      kind: 'image', ...responsive('research-workflows', 900, 322, [480]),
      mobile: responsive('research-workflows-focus', 630, 320, [360]), full: captureUrl('research-workflows-full', 1920),
    },
  },
  operations: {
    title: 'Tasks & schedules',
    alt: 'Automation task center with scheduling controls and a morning briefing draft',
    asset: {
      kind: 'image', ...responsive('operations', 1020, 598, [480]),
      mobile: responsive('operations-focus', 580, 594, [360]), full: captureUrl('operations-full', 1360),
    },
  },
  automation: {
    title: 'Demonstration Studio',
    alt: 'Automation preview showing a semantic recording timeline and review requirements for generated commands',
    asset: {
      kind: 'image', ...responsive('automation', 1120, 545, [480]),
      mobile: responsive('automation-focus', 675, 472, [360]), full: captureUrl('automation-full', 1360),
    },
  },
  ai: {
    title: 'AI Runtime Studio',
    alt: 'AI Runtime Studio with Models, Routing and Context tabs and an unavailable local runtime',
    caption: 'Model and routing controls · Disconnected local capture',
    asset: {
      kind: 'image', ...responsive('runtime', 980, 373, [480]),
      mobile: responsive('runtime-focus', 720, 370, [360]), full: captureUrl('runtime-full', 1006),
    },
  },
  'flagship-recording': {
    title: 'Athena OS · Objective walkthrough',
    alt: 'Recorded Athena OS workflow from an authorized demonstration',
    ratio: '16/9',
  },
  'journey-define': {
    title: 'Objective intake',
    alt: 'Objective draft form with fields for the desired outcome and success metric',
    asset: {
      kind: 'image', ...responsive('objective-intake', 1200, 478, [640]),
      mobile: responsive('objective-intake-focus', 720, 471, [400]), full: captureUrl('objective-intake-full', 1920),
    },
  },
  'journey-plan': {
    title: 'Objective strategy',
    alt: 'Objective detail with strategy and projects, and no active executable workforce task',
    asset: {
      kind: 'image', ...responsive('objective-strategy', 1200, 557, [640]),
      mobile: responsive('objective-strategy-focus', 760, 490, [400]), full: captureUrl('objective-strategy-full', 1600),
    },
  },
  'journey-assemble': {
    title: 'Athena Workforce · Task coordination',
    alt: 'Athena Workforce with task queuing, specialist match indicators, and review tasks',
    asset: {
      kind: 'image', ...responsive('task-coordination', 1280, 545, [640]),
      mobile: responsive('task-coordination-focus', 620, 408, [360]), full: captureUrl('task-coordination-full', 1920),
    },
  },
  'journey-build': {
    title: 'Engineering delivery',
    alt: 'Engineering delivery status with recorded task progress and a running preview from a separate test',
    asset: {
      kind: 'image', ...responsive('engineering-run', 1320, 405, [640]),
      mobile: responsive('engineering-run-focus', 720, 413, [400]), full: captureUrl('engineering-full', 1360),
    },
  },
  'journey-validate': {
    title: 'Workflow verification',
    alt: 'Workflow verification tasks showing zero steps completed and awaiting assignment',
    asset: {
      kind: 'image', ...responsive('workflow-review', 960, 233, [480]),
      mobile: responsive('workflow-review-focus', 680, 224, [360]), full: captureUrl('workflow-review-full', 1440),
    },
  },
  'journey-deliver': {
    title: 'Campaign artifact browser',
    alt: 'Campaign artifact browser with a launch package labeled draft and delivery review states',
    asset: {
      kind: 'image', ...responsive('campaign-review', 1200, 714, [640]),
      mobile: responsive('campaign-review-focus', 760, 389, [400]), full: captureUrl('campaign-full', 1920),
    },
  },
} satisfies Record<string, CaptureSlot>;

export type OsMediaKey = keyof typeof osMedia;

export type AndroidMedia = (ImageCapture | VideoCapture) & { alt: string; caption: string };
export const osAndroid: { primary: AndroidMedia } = {
  primary: {
    kind: 'image', ...responsive('android-workforce', 540, 1122, [300]),
    full: captureUrl('android-workforce', 900),
    alt: 'Athena’s Android Workforce screen with the organization graph and specialist roles',
    caption: 'Workforce · Android preview',
  },
};

export const osFounderPortrait = responsive('arjun-ven', 1104, 1380, [400, 720]);
