# Athena OS staging and capability audit

The definitive page uses the existing Athena product route and the existing Astro/Cloudflare setup. Run `ATHENA_OS=true npm run build` to select this page at `/products/athena/`. The default build now serves the current Athena OS landing page. This preview has no links to the separate research project. Its implementation and underlying assets remain in the repository.

## Evidence boundary

The product review combined read-only navigation of a disconnected local build with source and test review. Implemented below means the reviewed interface and supporting code were present. Authenticated production behavior was outside the review.

| Area | Interface and user interaction | Evidence and public scope |
| --- | --- | --- |
| Command Center | A sidebar connects the main workspaces. Status and readiness panels give an operator an overview. | The interface shows telemetry when data is available. Market the workspace and visible control surfaces, with live state separate. |
| Conversation | The Conversation Center provides a project discussion, clarification and a handoff toward a proposed action. | Implemented interface and conversation state machine. A tool-assisted research flow is illustrative until backed by a releasable run. |
| Voice | Voice Center presents start, pause and runtime controls. | The implementation scopes microphone permissions, local runtime configuration, and action governance. Voice cannot independently authorize sensitive actions. A connected voice session was outside this review. |
| Objectives | The Objective portfolio groups goals and exposes a new objective action. | The Objectives interface is implemented. Public copy can describe objective scoping. No cross-functional objective run is claimed. |
| Engineering, applications and development | Engineering accepts a brief or an existing project. It exposes a path through proposed code, validation and review. Applications lists adapters and integrations. | Implemented conditional engineering workflow and application controls. Actual execution requires a configured trusted runner and approved workspace. Production hosting and public launch are outside this evidence. |
| Workflows and automation | Workflows lists sequences and run status. Task Center exposes scheduling, monitors and run history. | The interface and orchestration are implemented. Connected jobs depend on authorization and registered tools. Public copy can describe controlled workflows. |
| Marketing and brand | Use existing workflow and objective surfaces to scope a possible campaign or branding process. | Illustrative operating scenarios. Product tests cover bounded campaign templates and fixture-backed launch-package state. They provide no public evidence of connected campaign spend, publication or production brand delivery. |
| Research and analytics | Conversation can clarify an investigative objective. Portfolio provides company-scoped context for review. | Implemented conversation and portfolio surfaces. Research reports and decision artifacts in the explorer are proposed outputs. No dataset, live experiment or standalone analytics engine is implied. |
| Agents and skills | Workforce exposes roles, tasks, dynamic specialists and the capability registry. The executive and skill surfaces connect planning to bounded capabilities. | Implemented role and team models with conditional runtime. Public scope covers specialization, task boundaries and governed review. Broad autonomous allocation or self-modifying models do not have evidence here. |
| Memory and adaptation | Memory Studio surfaces items, source, confidence, relevance and retention. Owners can inspect and manage stored context. | Implemented memory mechanisms and an illustrated reuse story. Context lookup and feedback-informed coordination operate separately from model-weight training. |
| Workspaces and devices | Operators can inspect registered workspaces, devices and capabilities. | The registration interfaces are implemented. Actual execution and control depend on trusted enrollment, platform support, policy and permission. |
| Companies, portfolio and connected services | Operators can switch company scope, inspect a portfolio, and review cross-company services or configured integrations. | Implemented UI and company isolation paths. Public scope covers company-scoped workspaces. A specific customer integration or working cross-company handoff was outside this review. |
| Security, approvals and AI providers | Inspect sessions, readiness, stop control, decisions and provider settings. | Implemented surfaces and approval bindings. Local models and external providers have different data boundaries. Private hosting and retention terms depend on deployment. No zero-sharing, encryption or certification guarantee is published. |
| Commercial access | Ask about Free or Pro, or discuss scoped Business Essentials implementation and ongoing support. | Free and Pro are planned. Availability, prices, quotas and agent counts are open. Business Essentials uses the existing sales email. |

## Design and assets

The current minimalist version made the software more prominent, but tied the central proof to a research experiment and treated controls and memory as follow-on sections. This revision makes the user-facing outcomes the first interaction, gives privacy its own navy surface, and separates context reuse from the illustrative launch workflow. White and cool off-white carry the rest of the narrative. Teal marks selection and actions. Manrope is already self-hosted and preserves a fast first render. The frame component is shared with the existing site iteration.

The preview uses actual Command Center, Workforce, Objectives, Engineering, Workflows, Automation, Conversation, Portfolio, Memory, Approvals, Security and AI Runtime Studio captures. [Apple](https://www.apple.com/macbook-pro/), [Stripe](https://stripe.com/) and [Eden](https://eden.so/) informed the focus on legible product imagery, compositional contrast and purposeful controls.

## Before production approval

- Make a sanitized, authenticated review session or approved captures available. Verify the hosted module behavior, current model and storage policies, and production readiness claims from that session.
- Obtain a release-approved OS objective that shows work across stages with reviewable outputs. Recheck marketing, brand, business and research paths against equivalent evidence before describing completed results.
- Confirm the Free and Pro availability, pricing, allowances and limits. Confirm which deployment options and maintenance scope Business Essentials can publicly promise.

## Verification

- The default and definitive Astro builds passed. Astro and TypeScript reported no diagnostics. All four repository tests passed.
- Hosted Chromium passed at 320, 375, 390, 430, 768, 1024, 1440 and 1920 pixels. Checks exercised all 23 panels, keyboard operation, source image and in-page links, reduced motion and the no-JavaScript fallback. Axe found no WCAG A/AA violations in the tested 390px and 1440px states.
- Lighthouse mobile staging reported 98 for performance, 100 for accessibility, 2.2 seconds LCP and zero CLS. This temporary Cloudflare account omits the Analytics Engine binding. The production analytics wiring was preserved.
- Production continued to serve the previously released Athena page. The new design was staged with noindex headers.
