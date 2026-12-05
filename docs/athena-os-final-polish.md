# Athena OS media audit

This review covers the commercial landing page. The hero, explorer, privacy, memory and specialist sections use real Athena web interfaces. The web captures were made with the application disconnected. They show the controls and workspaces, without evidence of a completed run or a live account.

| Placement | Current asset and purpose |
| --- | --- |
| Hero | Command Center panorama and an enlarged Objectives intake detail. The second panel shows where a new objective begins. |
| Flagship | A 30-second illustrative walkthrough using Objectives, Workflows, Workforce, Engineering, Approvals and Memory Studio. Expected outputs describe the example. Screens remain genuine disconnected captures. |
| Capability explorer | Engineering, Workflows, Objectives, Conversation Center, Companies, and Automation respectively. The captions distinguish possible outputs from current availability. Narrow layouts use focused crops of these same interfaces. |
| Across devices | Genuine desktop Objectives workspace with a dedicated Android media slot and a static account of working across an authorized workspace. |
| Privacy and adaptation | AI Runtime Studio and Memory Studio. The [privacy evidence review](athena-os-privacy-evidence.md) distinguishes scoped access and supported open-model routing from external inference and planned model training. |
| Specialist agents | Workforce, with a tighter crop on narrow screens. |
| Founder | Real environmental portrait from the About section of [Arjun's original portfolio](https://arjun-aravapalli-portfolio.webflow.io/), reframed in monochrome for this preview. A newer preferred portrait can take precedence through the existing portrait configuration. The three historical metrics refer to DisplayZen. |

## Replacement-media manifest

| Filename | Website slot | Capture direction | Media and redaction |
| --- | --- | --- | --- |
| `android-objectives.webp` or `android-objectives.mp4` | `osAndroid.primary` in `src/lib/athena-os-media.ts` | Native Objectives in a paired demo workspace. Show one sanitized objective that also appears on the web. If recording, open the objective and show the status or approval actually available to the account. | Portrait 1080 × 2340 preferred. Preserve the native crop and supply a matching poster and caption VTT for video. Remove emails, internal IDs, pairing codes, notifications, and private objective data. |
| `objectives-matched.webp` | `objectives` in `osMedia` | Web Objectives with the same demo objective and comparable status. Keep the title and application controls legible. Capture the phone and web against the same approved test account. | 1600 × 800 or better plus a focused crop for narrow screens. Remove identifiers, other records, browser tabs, and debug URLs. |
| `athena-objective-walkthrough.mp4` | `flagship-recording` in `osMedia` | Publish an approved, recorded end-to-end objective only if corresponding evidence exists. Use a short title, one genuine action per shot, and captions for transitions. | 20–40 seconds, 1920 × 1080 H.264, with `athena-objective-walkthrough.webp` poster and `athena-objective-walkthrough.vtt`. Remove private identifiers, prompts, tool data and unapproved outputs. |
| `arjun-ven-portrait.webp` (optional update) | `portraits.about` or `osFounderPortrait` | A preferred current professional portrait, keeping the real subject and generous framing. | 960 × 1200 or larger, 4:5 portrait. Strip metadata and clear publication rights. |

### Flagship recording storyboard

| Time | Show |
| --- | --- |
| 0–5 sec | Objectives. Show the real brief, approved resources and limits. |
| 5–10 sec | Workflow plan. Show the actual dependencies and checkpoints. |
| 10–15 sec | Workforce. Show the assigned roles and responsibilities. |
| 15–21 sec | Engineering and supporting work. Show a genuine in-progress artifact and activity from permitted tools. |
| 21–27 sec | Validation and approvals. Show observed tests, review state and any release hold. |
| 27–33 sec | Deliverables. Show what was actually produced, remaining review, and any approved retained context. |

Exclude any step without recorded evidence from the production recording. Keep the conceptual sequence until there is enough genuine footage to replace it.

## Capture and release notes

No approved native screen recording or matched web/Android capture was available. The Android and test APKs built, but the software emulator failed before the app rendered. The phone therefore retains a labeled media slot. The website has separate configuration for a still or a captioned inline video. No production account or private app endpoint was used for media or playback.

The supported cross-device features and their deployment boundaries are listed in the [cross-device audit](athena-os-cross-device.md). A paired-device recording remains the evidence needed to show the same objective on both screens.

## Current presentation and missing captures

The hero uses the existing Command Center panorama and a genuine Objectives intake detail. The walkthrough stays a 30-second illustrative sequence, with the six steps visible as a static alternative. Memory Studio uses an edge-framed detail, and the larger AI Runtime Studio window opens its full capture. All of these assets are Athena OS captures from the existing repository.

| Priority | Needed media | Replacement target |
| --- | --- | --- |
| 1 | Sanitized Android Objectives screen or short recording of the paired workspace. Include an objective legible at phone scale. | `osAndroid.primary`. Use a portrait WebP or captioned MP4 with matching poster. |
| 2 | Web Objectives capture from that same approved demo workspace, showing the identical objective and its actual status. | `objectives` in `osMedia`. Include a focused crop for narrow screens. |
| 3 | Approved 20–40-second objective walkthrough with verified artifacts, review, and actual deliverables available for publication. | `flagship-recording` in `osMedia`. Supply MP4, WebP poster, and WebVTT captions. Use the storyboard above. |
| 4 | Distinct real screens for branding and marketing, and closer views of an approved memory entry and agent assignment. | Replace the corresponding capability media keys and existing `memory` or `agents` images. Use neutral demo data. |

The existing approved founder portrait is in use. The mobile device remains a labeled capture slot. Remove personal identifiers, credentials, private prompts, and unrelated account data from replacement media.

### Reference review

- Eden puts a large, legible product workspace directly after its benefit statement and two actions. Athena brings its own Command Center closer to those actions and keeps the Objectives detail subordinate. [Eden](https://eden.so/)
- Visileo anchors its example in a specific task and separates the illustration from its enquiry flow. Athena uses a single launch brief, visible review checkpoints, and a distinct access action. [Visileo](https://visileo.com/)
- Apple gives product presentation the most space while keeping supporting copy brief. Athena uses a wider desktop frame and a tighter mobile crop of the same interface. [Apple](https://www.apple.com/)
- Stripe gives product details different scales and keeps commercial paths distinct. Athena uses an edge-framed Memory Studio detail, a larger Runtime Studio window, and separate individual and business enquiries. [Stripe](https://stripe.com/)
