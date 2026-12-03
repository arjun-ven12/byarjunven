export const directions = [
  { id: 'folio', name: 'Field Notes', alternate: 'console', alternateName: 'Operations Room' },
  { id: 'console', name: 'Operations Room', alternate: 'folio', alternateName: 'Field Notes' },
] as const;
export type Direction = (typeof directions)[number];

export const objective = 'Does a local rotation change improve the measured Z expectation?';
export const evidence = {
  sourceCount: 5,
  seeds: [7, 11],
  trials: [
    { arm: 'Baseline', rotation: '0.7 rad', expectedZ: '0.76484219' },
    { arm: 'Candidate', rotation: '0.2 rad', expectedZ: '0.98006658' },
  ],
  difference: '+0.21522439',
};
export const phases = [
  { id: 'objective', label: 'Objective', title: 'Define the question.', detail: 'Start with a fixed circuit revision and a question that can be measured.', record: 'Campaign brief' },
  { id: 'planning', label: 'Planning', title: 'Freeze the comparison.', detail: 'The deterministic planner proposed one rotation change. The founder reviewed the candidate, seeds, and local-compute limits before admission.', record: 'Approved experiment plan' },
  { id: 'teams', label: 'Agent Teams', title: 'Give each role a boundary.', detail: 'Discovery uses scoped role handlers. Each responsibility has a defined tool and a bounded handoff.', record: 'Registered role responsibilities' },
  { id: 'execution', label: 'Execution', title: 'Run the registered experiment.', detail: 'The recorded approval allowed the local Verification worker to admit four Aer trials under the same protocol.', record: 'Four linked local trials' },
  { id: 'validation', label: 'Validation', title: 'Put the finding under review.', detail: 'Findings stayed sealed until a separate founder decision. Both observed means agreed with the analytical cosine reference.', record: 'Released descriptive comparison' },
  { id: 'deliverables', label: 'Deliverables', title: 'Keep the evidence attached.', detail: 'The campaign retained the plan, linked trials, findings, and limitations. The completed record reopened after a browser reload.', record: 'Retained campaign record' },
] as const;

export const roles = [
  { name: 'Mathematics', tool: 'graph.inspect · mutation.preview', output: 'Fixed source and compiler-checked candidate' },
  { name: 'Literature', tool: 'literature.crossref', output: 'Five bibliographic records' },
  { name: 'Experiment design', tool: 'verification.plan · verification.lock', output: 'Approved protocol and analysis seal' },
  { name: 'Execution', tool: 'verification.dispatch', output: 'Linked local trial evidence' },
  { name: 'Critic', tool: 'verification.analyse', output: 'Descriptive comparison and limits' },
];

export const researchPlates = [
  { id: 'graph', label: 'Algorithm graph', title: 'Composition with typed connections.', image: '/images/athena/lab-hybrid-graph.webp', mobile: '/images/athena/lab-hybrid-graph-mobile.webp', width: 624, height: 563, alt: 'Actual Athena Lab graph showing linked classical input, quantum rotation, and quantum feature nodes', description: 'Studio represents a hybrid prototype as connected operations. This capture shows an editable graph from a local fixture.' },
  { id: 'state', label: 'Quantum state', title: 'Inspect the state after an operation.', image: '/images/athena/research-workbench.webp', width: 1000, height: 520, alt: 'Actual Bell simulation workspace showing operation parameters and the resulting state', description: 'The Bell fixture exposes local simulation settings and the state produced by a selected operation.' },
  { id: 'equation', label: 'Equation', title: 'Read the mathematical source.', image: '/images/athena/research-studio-mobile.webp', width: 366, height: 284, alt: 'Actual Athena Lab equation inspector displaying the source for a rotation operation', description: 'The operation inspector exposes the mathematical source for an RY rotation.' },
  { id: 'comparison', label: 'Comparison', title: 'Keep the result and its uncertainty together.', image: '/images/athena/lab-comparison.webp', width: 960, height: 484, alt: 'Actual local comparison interface with classical and hybrid executions, paired differences, and uncertainty', description: 'This separate classical–hybrid fixture records both execution evidence and the limits of the comparison.' },
];
