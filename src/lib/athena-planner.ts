export const plannerPath = '/api/athena/plan';
export const objectiveMin = 12;
export const objectiveMax = 650;

export interface ObjectivePlan {
  objective: string;
  research: string[];
  strategy: string;
  specialists: { role: string; contribution: string }[];
  tasks: { title: string; task: string; dependsOn: number[] }[];
  tools: string[];
  deliverables: string[];
  approvals: string[];
  assumptions: string[];
}

export type PlannerResult =
  | { status: 'plan'; plan: ObjectivePlan }
  | { status: 'clarify'; message: string }
  | { status: 'invalid' | 'unsupported' | 'limited' | 'unavailable' };
