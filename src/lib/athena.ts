import { productLink } from './product-links';
import { site } from './site';

export const athenaBuildPath = '/products/athena/';
export const athenaRoot = productLink(athenaBuildPath);
export const athenaAccess = `mailto:${site.email}?subject=Athena%20access%20enquiry`;
export const athenaBusiness = productLink(athenaBuildPath + 'business/');
export const athenaDiscovery = import.meta.env.PUBLIC_ATHENA_DISCOVERY_URL || 'https://calendly.com/hello-arjunven/30min';
export const athenaSales = `mailto:${site.email}?subject=Athena%20business%20enquiry`;
export const athenaDescription = 'An autonomous AI operating system that builds, researches, operates and evolves. Powered by an adaptive ecosystem of specialized agents, Athena transforms ambitious objectives into real-world outcomes.';
export const researchImages = {
  desktop: '/images/athena/research-workbench.webp',
  mobile: '/images/athena/research-studio-mobile.webp',
};

export const stages = [
  { name: 'Define', title: 'Set the objective.', explanation: 'Specify the desired result, resources, constraints, and permissions.', work: [['Objective brief', 'Compare documentation search approaches for a software library.'], ['Scope', 'Use public documentation and a fixed set of test queries.']], control: 'Read-only sources. No external publication.', evidence: 'A brief with acceptance criteria.' },
  { name: 'Plan', title: 'Map the work.', explanation: 'Decompose the objective into a strategy with explicit dependencies.', work: [['Gather evidence', 'Record source versions and define the comparison set.'], ['Design evaluation', 'Agree on relevance criteria before comparing approaches.']], control: 'Compare only against the agreed criteria.', evidence: 'An evaluation plan and dependency map.' },
  { name: 'Assemble', title: 'Organize specialists.', explanation: 'Assign distinct responsibilities and share the context each role needs.', work: [['Research specialist', 'Collect sources and document coverage.'], ['Evaluation specialist', 'Prepare test queries and review methodology.'], ['Review specialist', 'Check the evidence and trace the conclusions.']], control: 'Access is scoped to the role and objective.', evidence: 'A role map with dependencies and grants.' },
  { name: 'Execute', title: 'Coordinate the work.', explanation: 'Teams work within authorized tools and environments. Dependencies determine which tasks can proceed.', work: [['Source register', 'Record what will be read and compared.'], ['Evaluation workspace', 'Prepare the controlled comparison in isolation.']], control: 'A new external action requires a separate permission decision.', evidence: 'Source notes and comparison artifacts.' },
  { name: 'Validate', title: 'Review the evidence.', explanation: 'Check the outputs against the original criteria and send gaps back for refinement.', work: [['Independent review', 'Check citations and unresolved methodological gaps.'], ['Acceptance check', 'Compare each proposed conclusion with the agreed criteria.']], control: 'Human review before any release decision.', evidence: 'A review record and a decision brief.' },
  { name: 'Retain', title: 'Preserve what matters.', explanation: 'Retain useful evidence, decisions, and reusable workflow context under the intended retention boundary.', work: [['Decision record', 'Preserve the rationale and supporting sources.'], ['Reusable method', 'Keep the evaluation plan for a future comparison.']], control: 'Retained context does not grant tool permissions.', evidence: 'An evidence-linked record for future work.' },
];

type Section = { title: string; text: string };
type Topic = {
  slug: string; label: string; title: string; summary: string; status: string;
  sections: Section[]; related: string[];
};
export const topics: Topic[] = [
  { slug: 'os', label: 'Athena OS', title: 'An operating system for objectives.', summary: 'A coordinating layer for intelligence, execution, context, and oversight. The objective remains the organizing unit from definition through review.',
    status: 'Local evidence covers bounded orchestration and memory contracts. Continuous operation across production environments remains unverified.',
    sections: [
      { title: 'Start with what matters', text: 'Define the outcome, acceptance criteria, available resources, permitted tools, and approval boundaries together. These requirements guide decomposition and review.' },
      { title: 'Coordinate the work', text: 'The engineering implementation represents dependencies explicitly and bounds the scheduler. Role assignments and scoped workspaces give separate tasks an accountable execution context.' },
      { title: 'Resume with context', text: 'Owner-scoped records can hold decisions, evidence, and workflow outcomes. Continuous recovery, event-driven execution, and production persistence need deployment-specific acceptance.' },
    ], related: ['agent-intelligence','infrastructure','security-privacy'] },
  { slug: 'agent-intelligence', label: 'Agent Intelligence', title: 'One system. An ecosystem of intelligence.', summary: 'The objective determines the organization. Roles, dependencies, and permissions define how specialists work together.',
    status: 'Workforce and runtime service tests cover local team composition and coordination. The mature agent economy remains an architectural direction.',
    sections: [
      { title: 'Compose a team for the objective', text: 'The local workforce implementation can reuse logical agents and derive temporary specialists from templates. A logical agent defines responsibilities and scope. It may be idle without a dedicated model process.' },
      { title: 'Delegate within boundaries', text: 'Eligible assignments are selected under existing company, role, and repository grants. Coordination can attach bounded context and typed artifacts to dependent tasks. New specialists inherit authority from governed assignments.' },
      { title: 'Allocate resources using evidence', text: 'The intended economy weighs skills, evaluation, availability, workload, and cost when allocating work. The roadmap adds governor oversight, accountable competition, and controlled team expansion. Adaptation is at the workflow, allocation, and configuration level.' },
      { title: 'Retain feedback', text: 'Evaluation should inform future assignment and workflow composition. Benchmarking this behavior across deployments and objectives remains open.' },
    ], related: ['os','software-engineering','security-privacy'] },
  { slug: 'software-engineering', label: 'Software Engineering', title: 'From an idea to a functioning system.', summary: 'Separate planning, implementation, and validation into coordinated responsibilities, with repository boundaries and evidence at every handoff.',
    status: 'Bounded orchestration and dependent task behavior are locally verified. End-to-end public delivery and production deployment are unverified.',
    sections: [
      { title: 'Understand the registered repository', text: 'The engineering manager can build a bounded repository summary and decompose an objective into tasks with declared dependencies. Frontend, backend, testing, and infrastructure are role profiles in the design.' },
      { title: 'Keep implementation isolated', text: 'Mutating tasks are designed to use separate workspaces. Read-only tasks can inspect snapshots or registered metadata. Dependency outputs are typed artifacts, such as a contract or a test expectation.' },
      { title: 'Collect validation evidence', text: 'A dependent review task can inspect validation evidence and identify gaps. Integration and release remain deployment- and approval-specific. The orchestration layer does not perform production deployments.' },
      { title: 'Extend through the lifecycle', text: 'The intended scope spans planning, implementation, testing, release, and maintenance. Release approvals, operational monitoring, and long-running maintenance require separate validation.' },
    ], related: ['agent-intelligence','infrastructure','security-privacy'] },
  { slug: 'business-operations', label: 'Business Operations', title: 'An entire operation. One connected intelligence layer.', summary: 'Coordinate work across marketing, sales, finance, product, operations, and customer service within an agreed deployment boundary.',
    status: 'Local workflow and provider readiness paths exist. Live provider access, receipts, and customer deployments have not been verified.',
    sections: [
      { title: 'Start with a bounded workflow', text: 'A launch brief can carry evidence from research into product and marketing. Finance and operations can review costs, obligations, and release dependencies before publication is considered.' },
      { title: 'Share artifacts across functions', text: 'Use an agreed context and typed artifacts so each function sees the right decisions and sources. Customer and financial information needs separate access and retention decisions.' },
      { title: 'Require evidence for external effects', text: 'Provider readiness, company-scoped credentials, approvals, and independently reconciled receipts are separate deployment gates. An approved plan alone cannot establish that an external action occurred.' },
      { title: 'Scope a tailored deployment', text: 'A business enquiry can establish the objective, systems involved, approval owners, and deployment boundary. Availability and support are discussed per deployment.' },
    ], related: ['security-privacy','infrastructure','pricing'] },
  { slug: 'research-analytics', label: 'Research & Analytics', title: 'From questions to tested conclusions.', summary: 'Frame a hypothesis, define the criteria for comparing alternatives, and make conclusions reviewable against the evidence.',
    status: 'Local numerical verification tests cover paired comparisons, failed trials, and leakage checks. General autonomous research and live customer outcomes are unverified.',
    sections: [
      { title: 'Decide what would count as evidence', text: 'Specify the hypothesis, sources, comparison method, baseline, and stopping conditions before running an evaluation. A reviewer should be able to tell what would weaken the conclusion.' },
      { title: 'Compare and test', text: 'Local verification tests exercise prespecified comparisons, failed trials, and checks for data leakage. Results should retain the method, assumptions, and limitations that shaped them.' },
      { title: 'Make the conclusion traceable', text: 'Preserve the source record, evidence, comparison criteria, and open questions. An inconclusive result can be retained as useful evidence for a later investigation.' },
    ], related: ['research','os','security-privacy'] },
  { slug: 'infrastructure', label: 'Infrastructure', title: 'Execution with explicit boundaries.', summary: 'A model-agnostic architecture that separates model selection, registered tools, execution environments, and the authority to act.',
    status: 'The repository documents scoped routing and tool boundaries. Specific production models, adapters, and deployment controls require separate acceptance.',
    sections: [
      { title: 'Separate the model from the runtime', text: 'The architecture keeps the provider and model identity distinct from the task lease, tool grants, and validation outcome. Model substitution should preserve the execution and policy boundary.' },
      { title: 'Register tools by capability', text: 'The design uses registered tools and targets with finite action scope. Provider binding, health, and receipt reconciliation are evaluated per integration before a live action is enabled.' },
      { title: 'Isolate the environment', text: 'Repository worktrees and typed artifact handoffs bound engineering work. Durable production behavior, recovery, isolation, and access controls need evidence for the specific deployment.' },
      { title: 'Developer and operating documentation', text: 'Public onboarding, an external API contract, and integration examples are awaiting release evidence. Access enquiries are the current route for discussing an integration.' },
    ], related: ['os','software-engineering','security-privacy'] },
  { slug: 'security-privacy', label: 'Security & Privacy', title: 'Autonomy, under your control.', summary: 'The intended control model makes permissions, approval boundaries, and execution evidence explicit.',
    status: 'Local tests and source review cover scoped assignments, bounded workspaces, and memory boundaries. Production security, compliance, and residency claims require separate evidence.',
    sections: [
      { title: 'Start from denied access', text: 'The documented policy design evaluates registered tools and targets, granted capabilities, authorization context, and applicable approvals. Missing or inconsistent policy context is designed to deny execution.' },
      { title: 'Review consequential actions', text: 'Approval checks are intended to bind to a specific action. The governance design includes audit history and an emergency stop. Pause, termination, and resource limits need acceptance in the target environment.' },
      { title: 'Keep memory separate from authority', text: 'The local memory implementation stores owner-scoped records. A remembered fact can inform work while permissions continue to come from the execution policy.' },
      { title: 'Discuss deployment-specific requirements', text: 'Private deployment choices, retention, access, and operational controls are scoped during a deployment enquiry. No blanket certification, data residency, or production encryption claim is made here.' },
    ], related: ['os','infrastructure','business-operations'] },
  { slug: 'research', label: 'Athena Research', title: 'Advancing the boundaries of computation.', summary: 'Athena Research — Classical ML × Quantum Computing. An internal research program investigating ways to inspect, modify, synthesize, and evaluate algorithms.',
    status: 'Local research environments and numerical fixtures support selected classical, quantum simulation, and hybrid experiments. Physical hardware and production operation are unverified.',
    sections: [
      { title: 'Inspect the mathematics', text: 'The local Lab includes a bounded mathematical operation registry, typed graphs, expression handling, and provenance. The research goal is to make the components of an algorithm inspectable and changeable.' },
      { title: 'Compare classical and hybrid approaches', text: 'Local evidence covers small classical models, quantum simulation, and selected hybrid experiments. Prespecified evaluations and retained evidence support comparison without implying broad performance gains.' },
      { title: 'Validate before claiming a result', text: 'Local provider compilation and offline fixtures do not establish physical quantum execution. Live credentials, exact job approval, genuine receipts, and independent validation remain separate gates.' },
      { title: 'The internal research roadmap', text: 'The direction includes broader simulation, controlled hardware integration, automated experimentation, and exploration of original computational IP. Athena Research is an internal program outside the planned Free and Pro subscriptions.' },
    ], related: ['research-analytics','os'] },
  { slug: 'pricing', label: 'Pricing & Access', title: 'A path to Athena.', summary: 'Individual access and tailored deployment enquiries follow separate paths. Public self-serve availability and pricing are unconfirmed.',
    status: 'Free and Pro are intended plans. Business deployment is an enquiry route.',
    sections: [
      { title: 'Individual access', text: 'Ask about availability for your intended use. The Free plan is designed as an entry point. Pro is intended for expanded capabilities and higher allowances, with details to be confirmed.' },
      { title: 'Engineering and research teams', text: 'Describe the workflow, data and tool boundaries, and what you need to verify. Athena Research remains an internal program.' },
      { title: 'Custom deployment', text: 'Discuss integration, deployment environment, implementation, and ongoing support with Athena. Scope and commercial terms are assessed per deployment.' },
    ], related: ['os','business-operations','security-privacy'] },
];
