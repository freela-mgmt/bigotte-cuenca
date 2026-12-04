# Motion review

Reviewed the actual static build in Chromium at 375, 768, 1024 and 1440px, plus code against review-animations/STANDARDS.md. Basic browser inspection is not an automated test suite.

| Before | After | Why |
| --- | --- | --- |
| Portrait starts at opacity 0 and is nearly absent in the first mobile capture | Portrait is visible from first paint; keeps the existing 12px settle | Preserves the photographic composition and avoids delaying media visibility |
| A single 220ms duration covers pointer and press feedback | Color/hover 220ms; press content transform 160ms and release 100ms | Honors the selected hover and catalogue press timings; release stays responsive |
| Press feedback can also affect keyboard activation | Focus-visible state removes content transforms/transitions | Keyboard actions remain immediate |
| Supporting image reveal embeds timing constants | WAAPI reads the shared theme duration, distance and curve tokens | One motion system, no parallel values |
| Mobile header repeats the large primary booking action | Header shows the real phone; hero and bottom sticky action retain booking | Reduces repetition while keeping contact within reach |

## Verdict

**Approve.** No scale-from-zero, loops, parallax, auto-advancing reviews, animated functional numbers or delayed FAQ interactions. Photo/text/proof form one first-visit composition; child content is not staggered under moving containers. Inputs/links remain usable during entrances. Native disclosure was opened by pointer and closed by Enter. No keyboard-triggered animation is introduced.

Reduced-motion inspection returned zero active animations and the headline group at final opacity 1. Hover transforms are gated by fine-pointer/hover media queries. Scroll image entrances run once and preserve visible fallback content. Only transform/opacity move; no layout properties animate. The 420/500/320ms hero timings are a rare marketing entrance, while interactive feedback stays below 300ms. Mobile layouts have no horizontal overflow.

Screenshots and direct browser observations are retained locally under research/bigotte-cuenca/sources. Visual checks establish observed behavior on emulated viewports, not physical-device or full WCAG certification. Build/export completed for web and docs. Tests, lint, coverage and Storybook remain disabled. Published mobile Lighthouse is recorded separately in the research handoff after deployment.

## Published audit follow-up

The initial published Lighthouse run exposed an unweighted accessible-name mismatch on the header wordmark. The label now includes the visible Bigotté and descriptor text before the return-to-top hint. The final published audit is retained in the research folder; no score is inferred from code alone.
