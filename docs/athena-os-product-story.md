# Athena OS product story and recording handoff

The default build serves this landing page at `/products/athena/` and includes its Privacy & Security page. For earlier review builds, `ATHENA_MINIMALIST=true` selects the minimalist iteration and `ATHENA_OS=false` selects the prior Operations Room when no other review flag is set. The homepage retains one capability explorer and one flagship workflow. Privacy, memory, specialist collaboration, founder credibility, and pricing are readable without interaction.

The current replay is an **illustrative workflow**. Its interface captures come from real Athena OS screens in a disconnected local build. Its handoff text describes proposed scope, work, evaluation, and outputs. A 30-second optional sequence advances through six stages, with Play, Pause, Resume, and Replay. There are no calls to the Athena execution API. The stage list remains readable with JavaScript disabled and with reduced motion.

## Recording storyboard and asset slots

Record in an authorized demo workspace using synthetic inputs. Capture work within approved repository and device scopes. Keep paid or external actions disabled, and end with drafts and approval states unless a specific live operation has been approved for publication. Capture one consistent run, including any unresolved validation issues. Hide credentials, session and user identifiers, customer records, private repository content, service addresses, and internal provider configuration. Leave visible handoffs, real artifacts, and the actual status of approvals.

| Timing | Story and evidence to show | Replaceable still slot |
| --- | --- | --- |
| 0–5 sec | **Objective.** In Objectives, show the sanitized app, brand, and campaign brief alongside acceptance criteria and an explicit publishing boundary. | `journey-define` · `journey-define.webp` |
| 5–10 sec | **Planning.** In Workflows, show real task dependencies and mark work that waits for approval. Keep the final scope decision visible. | `journey-plan` · `journey-plan.webp` |
| 10–15 sec | **Intelligence.** In Workforce, show the actual assigned specialties and handoffs. Use the implemented role names visible in the reviewed run. | `journey-assemble` · `journey-assemble.webp` |
| 15–20 sec | **Execution.** In Engineering, show a real draft or code change and its validation profile. Show campaign and design artifacts only if the workflow actually produces them. | `journey-build` · `journey-build.webp` |
| 20–25 sec | **Validation.** Show an actual test result, human checkpoint, and a remaining issue if one exists. Keep protected action arguments private. | `journey-validate` · `journey-validate.webp` |
| 25–30 sec | **Delivery.** Show the authorized review package and the scoped context in Memory Studio. Label anything unexecuted or waiting for approval. | `journey-deliver` · `journey-deliver.webp` |

Supply a 20–40-second 16:9 video, ideally 1440p or higher, a representative WebP poster, and a WebVTT track for meaningful narration or on-screen cues. Suggested filenames are `athena-objective-walkthrough.mp4`, `athena-objective-poster.webp`, and `athena-objective.en.vtt`. Set the `flagship-recording` video asset and a verified caption in `src/lib/athena-os-media.ts`. The same layout supports native controls, manual playback, and no preload. Keep the sequence illustrative unless the footage establishes it as a real run.

| Additional media | Placement and slot |
| --- | --- |
| Sanitized Command Center panorama and mobile crop | Hero `command`, target 2.17:1 desktop and 3:2 mobile. Preserve legible navigation and avoid turning disconnected data into metrics. |
| Sanitized objective details | Hero companion `objectives`, target 2:1. Keep constraints and owner boundaries visible. |
| AI Runtime Studio routing capture | Privacy `ai`, target 2:1. Hide provider accounts, endpoints, and deployment identifiers. |
| Project context and retained evidence | Memory Studio `memory`, target 2:1. Use authorized synthetic context; show provenance and retention where relevant. |
| Approved Arjun Ven portrait | Founder slot `athena-founder`, via `portraits.about` or `portraits.hero` in `src/lib/site.ts`. A 4:5 crop works best. The current slot displays the founder’s identity and links. |
| Signed-in capability views | `engineering`, `workflows`, `objectives`, `conversation`, `automation`, and `agents`. Use the existing interface slots with matching sanitized demonstrations. |

## Claims

- Coding-agent and engineering workflows depend on approved scope, a registered repository, and a configured trusted runner. AthenaCoder and automated model-training releases are planned. Scoped memory and workflow adaptation leave model weights unchanged.
- Configured Ollama inference and local-only policy exist for covered paths. Authorized external providers may receive relevant task data. Browser HTTPS and server-side credentials are supported, and the reviewed Mac client encrypts its device keys and pending execution receipts. Storage and backup protections depend on deployment.
- Tool and integration scopes, approvals, and stop controls are governed. The launch, brand, and campaign examples do not establish production delivery or publication. Sensitive actions and publishing remain subject to separate approvals.
- The 10K+ paid Android downloads, 4.7/5 average across 300+ reviews, and #2 historical Google Play Paid Customization ranking describe DisplayZen. They were checked against the existing [DisplayZen portfolio case study](https://arjunven.com/work/displayzen/) and the published Arjun Ven portfolio. They are historical portfolio-reported figures. [Arjun Ven](https://arjunven.com/)
- Free and Pro are planned individual offerings. Business Essentials uses the existing Contact Sales route and deployment details are scoped directly.

The public verification summary is `docs/athena-os-privacy-evidence.md`. The Privacy & Security page provides the public technical details. Design references informed the balance of a single practical example, large software imagery, and clearly separated evidence. [Visileo](https://visileo.com/) · [Apple](https://www.apple.com/macbook-pro/) · [Stripe](https://stripe.com/)

## Copy and interaction comparison

Rendered body text fell from 450 to 324 words in the default view, a 28% reduction. The counts cover explanatory paragraphs and definitions, including the default workflow brief. They exclude headings, control labels, image captions, dynamic handoff labels, and collapsed FAQ answers. Across all capability options and FAQ answers, the same count fell from 1,218 to 593 words because separate memory, workflow, and specialist tab panels were removed.

## Verification

- Default and staged Astro builds, Astro and TypeScript checks, all four website tests, and `git diff --check` passed. The repository has no separate lint command.
- Hosted Chromium checks passed at eight widths from 320px to 1920px. Verified playback, pause, resume, replay, stage links, capability keyboard navigation, genuine media, internal links, and the static no-JavaScript version. Axe reported no A/AA violations in the tested 390px and 1440px states.
- Lighthouse mobile staging scored 98 performance and 100 accessibility with 2.2 seconds LCP and zero CLS. The temporary preview has no Analytics Engine binding. The production analytics wiring was preserved, and production continued serving the previous release.
