export const osPrivacy = {
  eyebrow: 'Private by principle',
  title: 'Your intelligence. Your environment. Your control.',
  description: 'Control how Athena thinks, where it operates, what it accesses, and which actions it can take.',
  route: {
    title: 'Model routing',
    entry: 'Your objective',
    selection: 'Athena selects an eligible model',
    paths: ['Private inference', 'Authorized external provider'],
  },
  pillars: [
    { icon: 'coding', title: 'Athena Intelligence', description: "A dedicated coding agent, with Athena's own coding model in development." },
    { icon: 'inference', title: 'Private Inference', description: 'Run supported open models within controlled environments.' },
    { icon: 'information', title: 'Protected Information', description: 'Encrypted connections, protected credentials, and scoped access.' },
    { icon: 'governance', title: 'Governed Execution', description: 'Set permissions, review sensitive actions, and control agent activity.' },
  ],
} as const;
