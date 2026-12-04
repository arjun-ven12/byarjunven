# Athena OS refinement 4.0

This revision keeps the existing Athena OS route, type system, palette, sequence, and access flows. The Command Center frame is wider, with an overlapping Objectives window and a sharper crop focused on the mobile workspace. The flagship uses one panoramic viewport, a six-stage reading sequence, and optional playback. Capability panels present a sample objective, role of the workspace, likely output, and any material availability boundary beside distinct real captures.

The demonstration is a 30-second conceptual walkthrough with a five-second tick and six genuine local capture views. It starts only when requested. All six steps are visible before playback and remain readable without JavaScript. The browser does not call Athena or execute work. Playback changes the current stage, image, window title, proposed handoff, and progress indicator. The detailed workflow link leads to Privacy & Security. Subtle movement is disabled when reduced motion is requested.

## Recording storyboard

Use one authorized demo objective with synthetic data. Preserve genuine outcomes including failures, validation issues, and pending approvals. Show draft creative, proposed changes, and any required owner decision. Capture a successful delivery only if it actually occurred and can be published. Hide personal identities, tokens, private source, internal endpoints, tenant records, private memory, and actual protected action arguments.

| Time | Show | Still slot |
| --- | --- | --- |
| 0–5 sec | **Objective.** In Objectives, show the demo application, identity, and campaign brief with scope and acceptance criteria. | `journey-define` |
| 5–10 sec | **Planning.** In Workflows, show prerequisites, the relevant research, and where a later step waits for approval. | `journey-plan` |
| 10–15 sec | **Specialization.** In Workforce, show the assignments actually made and the dependencies between them. | `journey-assemble` |
| 15–20 sec | **Execution.** In Engineering, show a real draft or proposed change. Include brand or launch material only if the run produced it. | `journey-build` |
| 20–25 sec | **Validation.** Show actual test and review evidence, then the owner checkpoint if required. | `journey-validate` |
| 25–30 sec | **Delivery.** Show the reviewable package and permitted context saved in Memory Studio, with actual status visible. | `journey-deliver` |

Supply a 20–40-second record at 16:9, ideally 1440p or higher, with a WebP poster and WebVTT captions. Configure `flagship-recording` in `src/lib/athena-os-media.ts` with the video source, poster, captions, and a disclosure matching the footage. The existing component uses native video controls and disables preloading. Keep the illustrative version until the recorded evidence is approved.

## Remaining media

| Placement | Current asset | Later replacement |
| --- | --- | --- |
| Hero | Existing disconnected Command Center shot and genuine focused crop. Genuine Objectives companion. | Authorized Command Center with useful overview and sanitized objectives. Provide panoramic desktop and close mobile crops. |
| Capability explorer | Engineering, Workflows, Objectives, Conversation Center, Companies, and Automation captures. | Release-approved examples for each workspace. Marketing and branding stay illustrative until a releasable run shows actual scope and outputs. |
| Privacy | AI Runtime Studio panorama and focused mobile crop. | Approved local or external routing decision that shows the model path without endpoints, keys or provider account details. |
| Memory and specialists | Memory Studio and Workforce captures beside illustrative progressions. | Redacted approved context and provenance, and an actual team assignment with tool scope and validation boundaries. |
| Founder | Name and verified historical DisplayZen results with an empty portrait slot. | Approved 4:5 portrait in the existing `portraits.about` or `portraits.hero` configuration. |

The focused crops and Companies screen are from the existing disconnected local captures. The page retains conditional claim boundaries for model hosting, external providers, scoped tools, approval, and memory retention. The coding model remains in development. Plan details remain pending and the existing Free, Pro, and Business Essentials enquiry actions are preserved.

The visual references informed typographic restraint, a larger product view, and one concrete walkthrough. [Apple](https://www.apple.com/macbook-pro/) · [Stripe](https://stripe.com/) · [Visileo](https://visileo.com/) · [Eden](https://eden.so/)

## Copy and review

Default rendered body copy fell from 324 to 320 words while adding concrete capability objectives and the founder’s approved introduction. Across all capability options and FAQ answers, the count rose from 593 to 616 because each capability now has an objective. These counts exclude headings, control labels, image captions, dynamic handoff labels, and collapsed states in the default view. Repetitive media labels and capability introductions were cut.

The original product review and the Privacy & Security page document the distinction between approved workspace activity, external providers, scoped memory, and model training. The flagship frames come from the same existing local evidence, without adding completed tasks, outputs, or live execution claims.

## Verification

- Astro production build, Astro and TypeScript checks, all four website tests, and `git diff --check` passed.
- Hosted Chromium checks passed at 320, 375, 390, 430, 768, 1024, 1440, and 1920 pixels. Verified playback, pause, resume, replay, stage links, capability keyboard navigation, genuine media, internal links, and the static no-JavaScript version. Axe reported no A/AA violations in the tested 390px and 1440px states.
- Mobile Lighthouse staging reported 98 performance and 100 accessibility, 2.1 seconds LCP, and 0.001 CLS. The temporary Cloudflare preview is noindexed and omits the Analytics Engine binding. The production analytics wiring and production deployment were preserved.
