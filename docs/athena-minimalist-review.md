# Athena minimalist staging review

Open `/products/athena/` in a build made with `ATHENA_MINIMALIST=true npm run build`. This flag selects one continuous landing page at the existing product route and sets its robots metadata to `noindex`. The unflagged build serves the current Athena OS landing page. The research and pricing reference routes remain available. No deploy settings need to change.

The visual direction uses quiet typography and whitespace around screenshot-led product windows. [Apple](https://www.apple.com/macbook-pro/), [Stripe](https://stripe.com/), and [Eden](https://eden.so/) informed the contrast between the page and the application imagery, the restrained depth, and the placement of product evidence near the explanation.

## Capability status

| Status | Evidence and scope |
| --- | --- |
| Real interface, disconnected capture | Command Center, Engineering, and Workflows are screenshots of the local Athena app build. Chromium loaded the actual frontend in an isolated browser with a test session. Its application services were disconnected, so empty states and built-in runtime labels are UI content. The captures demonstrate interface structure and controls. |
| Verified locally | One Athena Lab Discovery campaign compared two local rotation angles on a fixed circuit. The browser acceptance record documents five bibliography records, a compiler-checked candidate, explicit plan approval, four linked Aer trials across two matched pairs, a separate result-release decision, and the completed campaign reopening after a reload. The result applies to that circuit and protocol. |
| Experimental | Athena Lab Studio rendered an editable hybrid graph. The quantum workbench showed a Bell-state simulator fixture and an operation inspector. The classical–hybrid comparison shown in the Research section is a separate local fixture. Research is internal. |
| Planned or outside the verified scope | General-purpose objective execution across production environments, automated software delivery, cross-department business operations, wider persistent agent memory, private deployment guarantees, hardware-backed research, and commercial access limits. The featured role handoffs come from scoped Lab handlers. |

The walkthrough is read-only and reuses the saved evidence detailed in [the prior verification record](athena-breakthrough-review.md). Product-side sources include `docs/athena-lab/PHASE_11_VERIFICATION.md`, `docs/athena-lab/PHASE_11_EVIDENCE.json`, and `scripts/athena-lab-discovery-browser-smoke.mjs`.

## Assets and pending decisions

- The attachment referenced in the brief was unavailable in the workspace. The staging hero uses a fresh capture of the actual local Command Center. A release-approved session recording with cleared permissions and genuinely connected work would let the hero show more of the OS in use.
- Engineering and business need releasable end-to-end runs with reviewable output, actual integrations, and visible approval boundaries. The landing shows their existing local interfaces.
- Wider memory, governance, and deployment claims need production evidence. Physical quantum hardware and general research results need separate verification.
- Free and Pro pricing, quotas, agent limits, and self-serve availability remain open. Business Essentials uses the existing sales enquiry address. The terms of implementation and ongoing support depend on the deployment.

## Staging checks

- Default and minimalist Astro builds passed. Astro and TypeScript checks reported no errors or warnings. All four repository tests passed.
- Hosted Chromium checks passed from 320px to 1920px. All six replay stages, keyboard and touch-size controls, internal links, and the no-JavaScript fallback were exercised. Axe reported no WCAG A/AA violations at 390px and 1440px.
- A Lighthouse mobile lab run returned 95 for performance and 100 for accessibility, with 0.027 cumulative layout shift. These are staging measurements.
