# Athena OS founder and copy refinement

The homepage keeps its existing typography, palette, genuine Athena OS images, four interactive explorers, and three pricing tiers. The founder section sits immediately before pricing. The hero’s credit links to the DisplayZen case study. The founder link targets the existing Arjun Ven homepage About section.

The published portfolio reports 10K+ paid Android app downloads and a historical 4.7/5 Google Play average across more than 300 reviews for DisplayZen. Those figures describe DisplayZen, separately from Athena usage or performance. The website About section and the DisplayZen case study both resolve. No approved portrait was present. The founder section shows the name, role and profile link, and draws from the existing portrait configuration when an image becomes available.

- Founder profile: [Arjun Ven](https://arjunven.com/#about)
- Product case study: [DisplayZen](https://arjunven.com/work/displayzen/)

The supporting Architecture page explains model routing, private inference, training and memory, approved execution, and information handling. The homepage retains the material boundaries for model training, covered routing paths, deployment-specific storage protections, and conditional availability. The supporting page appears in the Athena OS preview build.

## Copy comparison

Counts cover visible explanatory paragraphs, lists and definitions on the Athena OS landing page. They exclude headings, UI labels, links, screenshot captions and navigation. The default count reflects a desktop visit with the initial explorer panels and closed FAQs. The complete count includes every panel and all FAQ answers. The new founder body copy is included in both counts.

| Scope | Before | After | Change |
| --- | ---: | ---: | ---: |
| Default visible body copy | 1,008 | 582 | −42% |
| All panels and FAQ answers | 2,304 | 1,350 | −41% |
| Privacy | 363 | 182 | −50% |
| Adaptive intelligence, all stages | 229 | 114 | −50% |
| Objective execution, all stages | 380 | 256 | −33% |
| Specialists, all views | 213 | 115 | −46% |

Counting used the rendered homepage in Chromium. The supporting page is outside the homepage counts.

## Verification

- Default and staged builds, Astro and TypeScript checks, and all four repository tests passed.
- Hosted Chromium checks passed at eight widths from 320px to 1920px. The checks exercised all 20 explorer panels, the FAQ, founder and DisplayZen links, and the supporting architecture page. Axe reported no A/AA violations in the tested desktop and mobile states.
- The staging pages return `noindex`. The current production page was verified separately.
