# Animation opportunities on the first composition

Inspected the first desktop composition, 375px mobile capture and source. Stack: Next.js static export, Tailwind, native CSS and WAAPI; no motion library needed. Existing tokens provide the custom ease-out, 160ms feedback, 220ms hover and 240ms image reveal.

| # | Location | Today | Purpose | Frequency | Suggested motion |
| --- | --- | --- | --- | --- | --- |
| 1 | `packages/config-tailwind/index.cjs`, hero-photo | Initial mobile capture hides the portrait during the opening fade | Preventing a jarring change | Rare, first visit | Keep the photograph at opacity 1 from first paint; retain the existing 12px → 0 rise over 500ms with cubic-bezier(.23,1,.32,1). Preserve reduced-motion final state. |

The recommendation passes the gate: a rare marketing entrance, immediate media visibility, no interaction delay, compositor-only transform, existing timing and no functional information in motion. Implemented with animate/choreograph; no new effect was added.

Rejected candidates:

- Rating/count animation: functional proof must remain readable and factual. No count-up.
- Continuous portrait floating or background parallax: no explanatory purpose; repeated motion would compete with the contact action.
- Automatic review carousel: source text should stay still for reading.
- FAQ staggering/animated keyboard toggles: native disclosure is immediate and interruptible.
- Per-service stagger under a moving parent: duplicates entrances and delays scanning.

The existing title/portrait/proof choreography, one-shot supporting photograph reveals and short pointer feedback provide sufficient motion. The highest-value change is exposing the real photograph immediately, not adding loops or 3D that the reference does not establish.
