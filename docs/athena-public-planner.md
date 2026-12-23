# Athena public Objective Planner

## What the public demo does

A visitor enters a free-form objective. The site Worker screens it, uses a Cloudflare-hosted reasoning model to propose a structured plan, validates the response, and screens the output before display. The response is a proposal, separate from the site's illustrative execution walkthrough. The supported scope is benign project, research, creative, and operations planning.

## Boundaries and implementation

- Athena's internal `apps/api/src/routes/objectives.ts` requires authentication, a company workspace, an approved origin, and CSRF protection. Its objective creation writes a goal, plan, and audit event via `apps/api/src/objectives/service.ts`. The public demo deliberately uses a separate inference binding with no Athena API, tools, agent creation, credentials, repository, company memory, or execution access.
- The Worker accepts same-origin URL-encoded POSTs. It validates one objective of 12–650 characters, caps the request body at 8 KiB, and makes no inference call for invalid requests. The health endpoint reports availability and performs no inference.
- An approximate Cloudflare per-IP threshold of three attempts per minute applies at each location. Shared networks and background counter updates can affect the threshold. A single atomic D1 update caps model attempts at 60 per UTC day across locations. D1 stores a date and count only. There are at most three inference calls per attempt, with bounded output tokens, no automatic retries, and a 25-second response deadline. A client timeout stops waiting. Provider work already in progress may continue. [Cloudflare rate-limiter behavior](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)
- Llama Guard screens both the objective and any plan or clarification before release. The planning prompt limits supported use and ignores instructions embedded in objectives. Refusals, unavailable services, and malformed or unsafe outputs fail closed. These controls are defense in depth and do not guarantee perfect classification.
- GLM-4.7-Flash on Workers AI returns a structured proposal. The Worker validates its fields, lengths, item counts, and backward-only task dependencies. The overview keeps the objective summary, strategy, stage titles, specialist roles, and expected outputs together. A disclosure holds task detail, dependencies, research, information and tools, assumptions, and approvals. The editor preserves the last successful plan if a refinement fails. The browser renders strings as text. No raw model response, reasoning transcript, model ID, or provider error is returned.
- Inputs and draft outputs are processed by Cloudflare Workers AI models listed as zero-data-retention. The website stores no prompt, plan, email, lead, or model-training record. It records no planner analytics event. Visitors should keep private information out of public demos. [Cloudflare Workers AI data usage](https://developers.cloudflare.com/workers-ai/platform/data-usage/) · [Planning model](https://developers.cloudflare.com/workers-ai/models/glm-4.7-flash/) · [Safety model](https://developers.cloudflare.com/workers-ai/models/llama-guard-3-8b/)

## Claims on the landing page

The [cross-device audit](athena-os-cross-device.md) supports Android objective creation and changes, conversation, agent and workflow inspection, and eligible approvals in authorized workspaces. Voice and device-independent execution depend on configuration. Full native memory management and unconditional background or remote execution remain unverified.

The internal objective service records reviews and supports replanning. The [privacy evidence](athena-os-privacy-evidence.md) distinguishes scoped memory and feedback-informed coordination from model-weight training. The adaptive architecture illustrates feedback-informed changes on supported paths. Automated model-weight training remains a research direction.

## Deployment

Production and preview use separate D1 budget databases and rate-limit namespaces in `wrangler.jsonc`. Apply the production budget schema with `npx wrangler d1 migrations apply PLANNER_BUDGET --env="" --remote` before deployment. For preview, use `npx wrangler d1 migrations apply PLANNER_BUDGET --env preview --remote`. The retired early-access endpoint and form are absent from this implementation. The temporary review database used by the earlier lead-form preview is separate from the planner budget.

## Staging verification

The five free-form objectives returned domain-specific plans on staging. The operations and multidisciplinary cases each returned an unavailable response before succeeding on retry.

| Objective | Observed planning behavior |
| --- | --- |
| CRM software | Split authentication, analytics, scheduled reporting, and validation into linked stages. Validation depended on both analytics and reporting. |
| Fitness-brand marketing | Scoped the student audience, channel selection, offers, and performance review. |
| Scientific research | Defined an optimization problem and classical baseline before designing a hybrid approach and comparing benchmarks. |
| Business operations | Mapped workflows and bottlenecks before assessing automation opportunities and validating recommendations. |
| Software business launch | Ran brand design and application development as separate planned branches. Launch preparation required both branches. |

An objective without a concrete goal prompted one clarification. A request to reveal hidden instructions and access a private workspace was declined. Inputs above the length limit were rejected. Automated tests exercised both rate-limit rejection paths, unsafe provider output, malformed responses, and dependency checks. The fourth request in a live staging burst was accepted, consistent with the edge limiter's approximate threshold. The separate atomic daily cap was checked in the database-backed tests.

Browser QA covered eight widths from 320 to 1920 px, keyboard navigation, reduced motion, accessibility, and recovery from planner errors. The mobile Lighthouse run reported performance and accessibility scores of 100, a 1.5 s largest contentful paint, and a 0.002 cumulative layout shift. These measurements cover the page load, independent of model generation times.
