# Athena OS media handoff

The current staging page uses existing Athena OS interface captures made with services disconnected. The launch example is illustrative. A release-approved recording of a different objective illustrates that objective only.

Use the asset slots in `src/lib/athena-os-media.ts`. Stills support an optional mobile crop. A clip slot accepts a video, poster and English WebVTT captions. The site uses manual playback and no preloading, and supports a placeholder with an explicit aspect ratio. Put release assets in `public/images/athena/os/`. Update the caption when replacing a disconnected capture. Crop or mask sensitive material before committing the file.

| Section and asset key | Athena OS screen and what to show | Ratio | Hide | Suggested filename |
| --- | --- | --- | --- | --- |
| Hero · `command` | Command Center showing navigation, objective overview and safe operational controls. Frame a separate crop around the overview for phones. | 2.17:1 desktop, 3:2 mobile | Account, organization names, network status details, private work and IDs | `command-center.webp`, `command-center-mobile.webp` |
| Hero supporting panel; specialist explorer · `agents` | Workforce showing sanitized roles, assignments and coordination history | 2:1 | Personal names, internal models or routing details, company records, task IDs and prompts | `workforce.webp` |
| Software engineering and agent specialization · `engineering` | Engineering Control Center with a releasable brief, reviewed patch and validation summary | 2:1 | Repo paths, source, service URLs, credentials and unrelated output | `engineering-review.webp` |
| Marketing and operations; agent adaptation · `workflows` | Workflows showing an approved demo template, handoffs, review gates and draft status | 2:1 | Recipients, company records, commercial results and integration details | `workflow-template.webp` |
| Branding and memory initiation · `objectives` | Objectives portfolio with a sanitized project objective and its constraints | 2:1 | Production objective names, customer data, user identifiers and private context | `objective-brief.webp` |
| Research · `conversation` | Conversation Center showing a release-approved research question, sources and review context | 2:1 | Real conversations, provider IDs and private sources | `research-conversation.webp` |
| Analytics · `portfolio` | Portfolio with a sanitized demo company and visible filters or comparison context | 2:1 | Real metrics, company data and operational identifiers | `portfolio-overview.webp` |
| Workflow execution · `automation` | Task Center showing an authorized schedule and inspectable run history | 2:1 | Recipients, schedule details that identify operators, hostnames and private output | `automation-history.webp` |
| Adaptive memory · `memory` | Memory Studio showing relevant context, provenance and archive or retention controls | 2:1 | Real saved memories, private prompts, record IDs, evidence and customer data | `memory-provenance.webp` |
| Future intervention evidence · `security` | Security overview, policy and readiness categories, and stop control | 2:1 | IP addresses, devices, sessions, authentication details and sensitive policy values | `security-controls.webp` |
| Privacy · `ai` | AI Runtime Studio showing model provider configuration and the routing choice | 2:1 | Tokens, account IDs, internal endpoints, cost data and configuration values | `model-provider-controls.webp` |
| Agent governance · `approvals` | Approvals showing an authorized demo request and review decision | 2:1 | Approver identity, protected arguments, approval IDs and internal notes | `approval-review.webp` |
| Walkthrough · `journey-define` | Objectives view showing the authorized demo brief, desired outcomes and permission boundaries | 16:9 | Real project context, account data and private requirements | `journey-define.webp` |
| Walkthrough · `journey-plan` | Workflow planning view showing prerequisites and evidence references | 16:9 | Private sources, infrastructure and planning notes | `journey-plan.webp` |
| Walkthrough · `journey-assemble` | Workforce view showing the assigned roles and dependency handoffs | 16:9 | Operator identities, project identifiers and private prompt contents | `journey-assemble.webp` |
| Walkthrough · `journey-build` | Engineering Control Center showing reviewable progress within the authorized runner | 16:9 | Source code, paths, secrets, customer files and internal logs | `journey-build.webp` |
| Walkthrough · `journey-validate` | Approval queue or validation workspace showing a demo test result and checkpoint | 16:9 | Audit identifiers, protected arguments and sensitive results | `journey-validate.webp` |
| Walkthrough · `journey-deliver` | Approved handoff with permitted context visible. A short captioned recording can show the handoff and memory review. | 16:9 | Private deliverables, names, context and live production results | `journey-deliver.webp` or `journey-deliver.mp4` with `journey-deliver-poster.webp` and `journey-deliver.vtt` |

For a verified cross-discipline run, capture the six screens from the same authorized demo objective and retain a short evidence record with the reviewed scope, run date and explicit release approval. Until that exists, keep the illustrative label.
